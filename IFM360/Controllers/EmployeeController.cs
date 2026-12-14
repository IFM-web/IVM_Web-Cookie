using IFM360.AuthFilter;
using IFM360.Models;
using Microsoft.AspNetCore.Mvc;
using System.Data;
using System.Net.Mail;
using System.Net;
using ExcelDataReader;
using System.Data.SqlClient;
using NPOI.HSSF.UserModel;
using static System.Runtime.InteropServices.JavaScript.JSType;
using Microsoft.VisualStudio.Web.CodeGenerators.Mvc.Templates.BlazorIdentity.Pages.Manage;
using NPOI.SS.Formula.Functions;
using System.Text;


namespace IFM360.Controllers
{
    [ServiceFilter(typeof(AuthenticationEmployee))]
    public class EmployeeController : Controller
    {
        CommanClass comman = new CommanClass();

        db_Utility _db = new db_Utility();
       private readonly CookieHelper cookie;
      private readonly  IHttpContextAccessor _httpContext;
        private readonly IConfiguration _configuration;

        public EmployeeController(CookieHelper cookieHelper, IHttpContextAccessor _httpContext, IConfiguration configuration)
        {
            this.cookie = cookieHelper;
            this._httpContext = _httpContext;
            _configuration = configuration;

        }
        public async Task<IActionResult> Upcoming()
        {
            var request = _httpContext.HttpContext.Request;
            var dataTable = _db.Fill($"exec udp_GetNotificationsSA2 '{cookie.GetCookie(request, "EmpEmailId")}'");
            if (dataTable.Tables.Count > 0)
            {
                ViewBag.combinedMessage = string.Join("  ", dataTable.Tables[0].AsEnumerable()
                                        .Select(r => r["Notification"].ToString()));
            }
            else
            {
                ViewBag.combinedMessage = "";
            }



                return View();
        }
        public async Task<IActionResult> InviteVisitors()
        {
            var employees = new List<Employee>();
            string ApiEmployee = $"https://ifm360.in/ivmapi/api/FirstTimeVisitor/GetEmployeeList?LocationID={cookie.GetCookie(Request,"location_id")}";
            DataTable dt4 = await comman.Fill(ApiEmployee);
            foreach (DataRow r in dt4.Rows)
            {
                employees.Add(new Employee
                {
                    Id = r["Id"].ToString(),
                    EmpName = r["Name"].ToString(),
                    Designation = r["Designation"].ToString(),
                    Company = r["Company"].ToString()
                });
            }
            ;

            ViewBag.EmployeeList = employees;
            return View();
        }
        public async Task<IActionResult> PreInviteHistory()
        {
            return View();
        }
        public async Task<IActionResult> VisitorHistory() => View();
        
        public async Task<IActionResult> Logout()
        {
            return RedirectToAction("EmployeeLogin", "Admin");
        }

        public void SendMail(string Email, string Name, DateTime Date, string Time, string Location, string HostName, string InviteCode)
        {
            int tryCount = 3;
            bool failed = false;
            do
            {
                try
                {
                    failed = false;
                    string Body = $"<b>Dear {Name},</b><br/><br/>" +
       $"<b>{HostName} has invited you to meet him at {Location} on {Date:dd MMM yyyy} at {Time}.</b><br/><br/>" +
       $"<b>Your Pre Invite Code is - {InviteCode}</b><br/><br/>" +
       $"<b>Please do not respond to this email, replies will not be received.</b><br/><br/>" +
       $"<b>Regards,</b><br/><br/>" +
       $"<b>Team iVM360</b>";
                    //using (MailMessage mm = new MailMessage("v19softech@gmail.com", "mayank.mca1988@gmail.com"))
                    using (MailMessage mm = new MailMessage("IFM360 Tech <alert@clevsoftech.com>", Email))
                    //using (MailMessage mm = new MailMessage("bhawna.bsdinfotech@gmail.com", Email))
                    {
                        //mm.Subject = "iVM360 - Invitation for the Meeting";
                        mm.Subject = "iVM360 - Meeting Invitation. No-Reply !!";
                        mm.Body = Body;
                        mm.IsBodyHtml = true;
                        SmtpClient smtp = new SmtpClient();
                        smtp.Host = "smtp.gmail.com";
                        // smtp.Host = "smtp.office365.com";
                        smtp.EnableSsl = true;
                        //  NetworkCredential NetworkCred = new NetworkCredential("ivm360@V19tech.in", "Password@IVM*");
                        NetworkCredential NetworkCred = new NetworkCredential("v19softech@gmail.com", "hxezpeqrunircjhe");                        
                        smtp.UseDefaultCredentials = false;
                        smtp.Credentials = NetworkCred;
                        smtp.Port = 587;
                        smtp.Send(mm);
                    }
                }
                catch (Exception ex)
                {
                    failed = true;
                    tryCount = tryCount - 1;
                }
            }
            while (failed && tryCount > 0);

        }

        [HttpPost]
        public async Task<IActionResult> UploadExcel(IFormFile file)
        {
            try
            {
                if (file == null || file.Length == 0)
                    return Json("File not selected");

                string path = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot/upload", file.FileName);

                using (var stream = new FileStream(path, FileMode.Create))
                {
                    await file.CopyToAsync(stream);
                }

                DataTable dt = ReadExcel(path);
         
                string conString = _configuration.GetConnectionString("connect");

                using (SqlConnection con = new SqlConnection(conString))
                {
                    await con.OpenAsync();

                    foreach (DataRow dr in dt.Rows)
                    {
                        string Name = dr["Visitor Name"].ToString();
                        string Email = dr["Visitor Email"].ToString();
                        string Mobile = dr["Visitor Mobile"].ToString();
                        string Location = dr["Where to Meet"].ToString();
                        DateTime Date = Convert.ToDateTime(dr["Date (ex- 01-01-2001)"]);
                        //string Time = dr["Time (00:00 - 24 Hrs Format)"].ToString();
                        DateTime timeValue = Convert.ToDateTime(dr["Time (00:00 - 24 Hrs Format)"]);
                        string Time = timeValue.ToString("HH:mm");
                        string Purpose = dr["Visit Purpose"].ToString();
                        string Type = dr["Visitor Type"].ToString();

                        string InviteCode = "";
                        string HostName = "";


                        using (SqlCommand cmd = new SqlCommand("udp_SendPreInviteV2", con))
                        {
                            cmd.CommandType = CommandType.StoredProcedure;

                            cmd.Parameters.AddWithValue("@Email", cookie.GetCookie(Request, "EmpEmailId"));
                            cmd.Parameters.AddWithValue("@GName", Name);
                            cmd.Parameters.AddWithValue("@GEmail", Email);
                            cmd.Parameters.AddWithValue("@GMobile", Mobile);
                            cmd.Parameters.AddWithValue("@GLocation", Location);
                            cmd.Parameters.AddWithValue("@GDate", Date);
                            cmd.Parameters.AddWithValue("@GTime", Time);
                            cmd.Parameters.AddWithValue("@GCompany", "IFM");
                            cmd.Parameters.AddWithValue("@GPurpose", Purpose);
                            cmd.Parameters.AddWithValue("@GType", Type);

                            using (SqlDataReader reader = await cmd.ExecuteReaderAsync())
                            {
                                if (reader.Read())
                                {
                                    InviteCode = reader["inviteID"].ToString();
                                    HostName = reader["Name"].ToString();
                                }
                            }
                        }                   

                        // Mail send
                        SendMail(Email, Name, Date, Time, Location, HostName, InviteCode);
                    }
                }

                return Json("Bulk Invite Sent Successfully !!");
            }
            catch (Exception ex)
            {
                return Json("Data Upload Failed. Please check Excel format.");
            }
        }
        //public async Task<IActionResult> UploadExcel(IFormFile file)
        //{
        //    try
        //    {
        //        if (file == null || file.Length == 0)
        //            return Json("File not selected");

        //        string path = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot/upload", file.FileName);

        //        using (var stream = new FileStream(path, FileMode.Create))
        //        {
        //            await file.CopyToAsync(stream);
        //        }

        //        DataTable dt = ReadExcel(path);

        //        using (HttpClient client = new HttpClient())
        //        {
        //            foreach (DataRow dr in dt.Rows)
        //            {
        //                using (SqlCommand cmd = new SqlCommand("udp_SendPreInviteV2", con))
        //                {
        //                    cmd.CommandType = CommandType.StoredProcedure;

        //                    cmd.Parameters.AddWithValue("@Email", cookie.GetCookie(Request, "EmpEmailId"));
        //                    cmd.Parameters.AddWithValue("@GName", dr["Visitor Name"].ToString());
        //                    cmd.Parameters.AddWithValue("@GEmail", dr["Visitor Email"].ToString());
        //                    cmd.Parameters.AddWithValue("@GMobile", dr["Visitor Mobile"].ToString());
        //                    cmd.Parameters.AddWithValue("@GLocation", cookie.GetCookie(Request, "location_id"));
        //                    cmd.Parameters.AddWithValue("@GDate", dr["Date (ex- 01-01-2001)"].ToString());
        //                    cmd.Parameters.AddWithValue("@GTime", dr["Time (00:00 - 24 Hrs Format)"].ToString());
        //                    cmd.Parameters.AddWithValue("@GCompany", "IFM360");
        //                    cmd.Parameters.AddWithValue("@GPurpose", "Meeting");
        //                    cmd.Parameters.AddWithValue("@GType", "Interview");

        //                    cmd.ExecuteNonQuery();
        //                }
        //                //string Name = dr["Visitor Name"].ToString();
        //                //string Email = dr["Visitor Email"].ToString();
        //                //string mobile = dr["Visitor Mobile"].ToString();
        //                //string Date = dr["Date (ex- 01-01-2001)"].ToString();
        //                //string Time = dr["Time (00:00 - 24 Hrs Format)"].ToString();

        //                //string url = $"https://ifm360.in/ivmapi/api/EmployeeModule/SendPreInvitation?" +
        //                //             $"EmployeeEmailID={cookie.GetCookie(Request, "EmpEmailId")}" +
        //                //             $"&v_Name={Name}" +
        //                //             $"&v_Email={Email}" +
        //                //             $"&v_Mobile={mobile}" +
        //                //             $"&Location={cookie.GetCookie(Request, "location_id")}" +
        //                //             $"&Date={Date}" +
        //                //             $"&time={Time}" +
        //                //             $"&v_Company=IFM360" +
        //                //             $"&v_Purpose=Meeting" +
        //                //             $"&v_Type=Interview";

        //                //await client.GetAsync(url);

        //                // MAIL SEND
        //                SendMail(Email, Name, Date, Time, cookie.GetCookie(Request, "EmpEmailId"));
        //            }

        //        }

        //        return Json("Bulk Invite Sent Successfully !!");
        //    }
        //    catch (Exception ex)
        //    {
        //        return Json("Data Upload Failed. Please check Excel format.");
        //    }
        //}
        //public IActionResult UploadExcel(IFormFile file)
        //{
        //    try
        //    {
        //        if (file == null || file.Length == 0)
        //            return Json("File not selected");

        //        string path = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot/upload", file.FileName);

        //        using (var stream = new FileStream(path, FileMode.Create))
        //        {
        //            file.CopyTo(stream);
        //        }
        //        DataTable dt = ReadExcel(path);

        //        if (dt.Rows.Count > 0)
        //        {
        //            DataSet ds = new DataSet();

        //            string conString = _configuration.GetConnectionString("connect");

        //            using (SqlConnection con = new SqlConnection(conString))
        //            {
        //                using (SqlCommand cmd = new SqlCommand("udp_SendPreInviteV2", con))
        //                {
        //                    cmd.CommandType = CommandType.StoredProcedure;

        //                    cmd.Parameters.AddWithValue("@EmployeeData", dt);
        //                    cmd.Parameters.AddWithValue("@Email", cookie.GetCookie(Request, "EmpEmailId"));

        //                    SqlDataAdapter da = new SqlDataAdapter(cmd);

        //                    con.Open();
        //                    da.Fill(ds);
        //                    //con.Close();
        //                }
        //            }

        //            if (ds != null && ds.Tables.Count > 0 && ds.Tables[0].Rows.Count > 0)
        //            {
        //                foreach (DataRow dr in ds.Tables[0].Rows)
        //                {
        //                    var Name = dr["Name"].ToString();
        //                    var Email = dr["Email"].ToString();
        //                    var Mobile = dr["Mobile"].ToString();
        //                    //var Location = dr["Location"].ToString();
        //                    var Date = dr["Date"].ToString();
        //                    var Time = dr["Time"].ToString();
        //                    var HostName = dr["Hostname"].ToString();

        //                    SendMail(Email, Name, Date, Time, HostName);

        //                    //string ActiveSMS = _configuration["ActivateSms"];

        //                    //if (ActiveSMS == "1")
        //                    //{
        //                    //    string strUrl = "https://japi.instaalerts.zone/httpapi/QueryStringReceiver?ver=1.0&key=L5qBCsNBy9hDHX4lRO0Sgw==&encrpt=0&dest=91";

        //                    //    strUrl = strUrl + Mobile;

        //                    //    strUrl = strUrl + "+&send=ITiVMS&text=Hi " + HostName +
        //                    //             " has invited you to meet him at " + Location +
        //                    //             " on " + Date + "," + Time +
        //                    //             ". Thank You, Team iVM360.";

        //                    //    try
        //                    //    {
        //                    //        ServicePointManager.SecurityProtocol =
        //                    //        (SecurityProtocolType)768 | (SecurityProtocolType)3072;

        //                    //        WebRequest request = HttpWebRequest.Create(strUrl);
        //                    //        HttpWebResponse response = (HttpWebResponse)request.GetResponse();

        //                    //        Stream s = response.GetResponseStream();
        //                    //        StreamReader readStream = new StreamReader(s);
        //                    //        string dataString = readStream.ReadToEnd();

        //                    //        response.Close();
        //                    //        s.Close();
        //                    //        readStream.Close();
        //                    //    }
        //                    //    catch { }
        //                    //}
        //                }
        //            }
        //        }

        //        return Json("Invite Sent Successfully to All Visitors !!");
        //    }
        //    catch (Exception ex)
        //    {
        //        return Json("Data Upload Failed. Please check Excel format.");
        //    }
        //}


        public DataTable ReadExcel(string path)
        {
            System.Text.Encoding.RegisterProvider(System.Text.CodePagesEncodingProvider.Instance);

            using (var stream = System.IO.File.Open(path, FileMode.Open, FileAccess.Read))
            {
                using (var reader = ExcelDataReader.ExcelReaderFactory.CreateReader(stream))
                {
                    var config = new ExcelDataReader.ExcelDataSetConfiguration()
                    {
                        ConfigureDataTable = (_) => new ExcelDataReader.ExcelDataTableConfiguration()
                        {
                            UseHeaderRow = true
                        }
                    };

                    var result = reader.AsDataSet(config);
                    return result.Tables[0];
                }
            }
        }
    }
}
