
using IFM360.Models;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;
using System.Data;
using VMS_Web.Models;
using IFM360.AuthFilter;
using Microsoft.AspNetCore.Server.Kestrel.Core.Internal.Http;
namespace IVM_WEV.Controllers
{
    [ServiceFilter(typeof(AuthenticationFilter))]
    public class AdminController : Controller
    {
        IConfiguration _config;
        CookieHelper cookieHelper;
        CommanClass comman = new CommanClass();
        IHttpContextAccessor httpContext;

        public AdminController(IConfiguration configuration, CookieHelper cookieHelper, IHttpContextAccessor Context)
        {
            _config = configuration;
            this.cookieHelper = cookieHelper;
            httpContext = Context;
        }
        public async Task<IActionResult> Index()
        {
        
            string apiUrl = $"https://ifm360.in/ivmapi/api/ReceptionLogin/Login?emailID={cookieHelper.GetCookie(httpContext.HttpContext.Request, "EmailId")}&password={ cookieHelper.GetCookie(httpContext.HttpContext.Request, "Password")}";

            string base64string = "";
            DataTable dt = await comman.Fill(apiUrl);
            if (dt.Rows.Count != 0)
            {
                string mes = dt.Rows[0][0].ToString();
                if (mes != "fail")

                {
                    base64string = dt.Rows[0]["company_logo_url"].ToString();

                }
            }
            ViewBag.base64string = base64string;

            ViewBag.otp_verification_flag = cookieHelper.GetCookie(Request, "otp_verification_flag");

            return View();
        }

        public IActionResult VarifyOTP() => View();      
    
        public IActionResult SendOTP()
        {
            if (cookieHelper.GetCookie(Request,"mobile_no_flag") == "0")
            {
                return RedirectToAction("VisitorCheckin");
            }

            ViewBag.Emailid = cookieHelper.GetCookie(Request, "EmailId");
            ViewBag.Password = cookieHelper.GetCookie(Request, "Password");
            ViewBag.otp_verification_flag = cookieHelper.GetCookie(Request, "otp_verification_flag");
            ViewBag.Masking_Flag = cookieHelper.GetCookie(Request, "Masking_Flag");
         
            return View();
        }
            
        public IActionResult ReceptionIn() => View();       
    
        public async Task<IActionResult> VisitorCheckin()    
        {

            ViewBag.SessionID = cookieHelper.GetCookie(Request, "SessionID");
            ViewBag.visitor_photo_flag = cookieHelper.GetCookie(Request, "visitor_photo_flag");
            ViewBag.visitor_id_flag = cookieHelper.GetCookie(Request, "visitor_id_flag");
            ViewBag.additional_details_flag = cookieHelper.GetCookie(Request, "additional_details_flag");
            ViewBag.card_number_flag = cookieHelper.GetCookie(Request, "card_number_flag");
            ViewBag.company_name_flag = cookieHelper.GetCookie(Request, "company_name_flag");
            ViewBag.disclaimer_flag = cookieHelper.GetCookie(Request, "disclaimer_flag");
            ViewBag.purpose_flag = cookieHelper.GetCookie(Request, "purpose_flag");
            ViewBag.whom_to_meet_flag = cookieHelper.GetCookie(Request, "whom_to_meet_flag");
            ViewBag.name_flag = cookieHelper.GetCookie(Request, "name_flag");
            ViewBag.mobile_no_flag = cookieHelper.GetCookie(Request, "mobile_no_flag");
            ViewBag.otp_verification_flag = cookieHelper.GetCookie(Request, "otp_verification_flag");
            ViewBag.type_of_visitor_flag = cookieHelper.GetCookie(Request, "type_of_visitor_flag");
            ViewBag.temperature_flag = cookieHelper.GetCookie(Request, "temperature_flag");
            ViewBag.vehicle_flag = cookieHelper.GetCookie(Request, "vehicle_flag");
            ViewBag.laptop_flag = cookieHelper.GetCookie(Request, "laptop_flag");
            ViewBag.Masking_Flag = cookieHelper.GetCookie(Request, "Masking_Flag");

            var employees = new List<Employee>();
            string ApiEmployee = $"https://ifm360.in/ivmapi/api/FirstTimeVisitor/GetEmployeeList?LocationID={cookieHelper.GetCookie(Request, "locationid")}"
                          ;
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
            };
            
            ViewBag.EmployeeList= employees;
            return View();
        }

        public async Task<IActionResult> Sentotp(string mobileno)
        {
            string email = cookieHelper.GetCookie(Request, "EmailId");
            string password = cookieHelper.GetCookie(Request, "Password");

            string apiurl = @$"https://ifm360.in/ivmapi/api/firsttimevisitor/sendotp?emailid={email}&password={password}&mobileno={mobileno}";
            using (var httpclient = new HttpClient())
                    {
                HttpResponseMessage response = await httpclient.GetAsync(apiurl);

                if (response.IsSuccessStatusCode)
                {
                    string apiresponse = await response.Content.ReadAsStringAsync();

                    if(apiresponse != "OTP Send Sucessfully !!")
                    {
                        HttpContext.Session.SetString("Mob", mobileno);
                        return RedirectToAction("VarifyOTP");
                    }

                    return Json(JsonConvert.SerializeObject(apiresponse));

                }

            }
            return Json(JsonConvert.SerializeObject("failed to send otp!"));

        }

        public async Task<JsonResult> AddNewVistor(AddNewVisitor obj)
        {
            string email = cookieHelper.GetCookie(Request, "EmailId");
            string password = cookieHelper.GetCookie(Request, "Password");
            string apiurl = @$"https://ifm360.in/ivmapi/api/FirstTimeVisitor/AddNewVisitor";
            var dt = await comman.PostFill(apiurl,obj);
            return Json(JsonConvert.SerializeObject(dt));
        }
    
        public IActionResult CheckOut() => View();      
    
        public async Task<IActionResult> VisitorDashboard() => View();

    
        public async Task<IActionResult> PrintPass() => View();
       



       
    
        public async Task<IActionResult> RepeatedSendOTP(){
                            
            if (cookieHelper.GetCookie(Request, "mobile_no_flag").ToString() != "1")
            {
                TempData["Message"] = "This  Feature is Disabled";
                return RedirectToAction("Index");
            }
            ViewBag.Masking_Flag = cookieHelper.GetCookie(Request, "Masking_Flag");
            return View();
        }

    
        public async Task<IActionResult> RepeatVisitor()
        {
            var employees = new List<Employee>();
            string ApiEmployee = $"https://ifm360.in/ivmapi/api/FirstTimeVisitor/GetEmployeeList?LocationID={cookieHelper.GetCookie(Request, "locationid")}"
                          ;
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

            string EmailId = cookieHelper.GetCookie(Request, "EmailId");
            string Password = cookieHelper.GetCookie(Request, "Password");
            ViewBag.SessionID = cookieHelper.GetCookie(Request, "SessionID");
            ViewBag.visitor_photo_flag = cookieHelper.GetCookie(Request, "visitor_photo_flag");
            ViewBag.visitor_id_flag = cookieHelper.GetCookie(Request, "visitor_id_flag");
            ViewBag.additional_details_flag = cookieHelper.GetCookie(Request, "additional_details_flag");
            ViewBag.card_number_flag = cookieHelper.GetCookie(Request, "card_number_flag");
            ViewBag.company_name_flag = cookieHelper.GetCookie(Request, "company_name_flag");
            ViewBag.disclaimer_flag = cookieHelper.GetCookie(Request, "disclaimer_flag");
            ViewBag.purpose_flag = cookieHelper.GetCookie(Request, "purpose_flag");
            ViewBag.whom_to_meet_flag = cookieHelper.GetCookie(Request, "whom_to_meet_flag");
            ViewBag.name_flag = cookieHelper.GetCookie(Request, "name_flag");
            ViewBag.mobile_no_flag = cookieHelper.GetCookie(Request, "mobile_no_flag");
            ViewBag.otp_verification_flag = cookieHelper.GetCookie(Request, "otp_verification_flag");
            ViewBag.type_of_visitor_flag = cookieHelper.GetCookie(Request, "type_of_visitor_flag");
            ViewBag.temperature_flag = cookieHelper.GetCookie(Request, "temperature_flag");
            ViewBag.vehicle_flag = cookieHelper.GetCookie(Request, "vehicle_flag");
            ViewBag.laptop_flag = cookieHelper.GetCookie(Request, "laptop_flag");
            ViewBag.Masking_Flag = cookieHelper.GetCookie(Request, "Masking_Flag");
            ViewBag.EmailId = EmailId;
            ViewBag.Password = Password;



            return View();
        }
    
        public async Task<IActionResult> SearchInviteCode()
        {
            string EmailId = cookieHelper.GetCookie(Request, "EmailId");
            string Password = cookieHelper.GetCookie(Request, "Password");
            ViewBag.EmailId = EmailId;
            ViewBag.Password = Password;
            return  View();
        }
    
        public async Task<IActionResult> InvitedVisitor()
        {
            string email = cookieHelper.GetCookie(Request, "EmailId");
            string password = cookieHelper.GetCookie(Request, "Password");
            if (email == null)
            {
                return RedirectToAction("Login");
            }
                    

            ViewBag.SessionID = cookieHelper.GetCookie(Request, "SessionID");
            ViewBag.visitor_photo_flag = cookieHelper.GetCookie(Request, "visitor_photo_flag");
            ViewBag.visitor_id_flag = cookieHelper.GetCookie(Request, "visitor_id_flag");
            ViewBag.additional_details_flag = cookieHelper.GetCookie(Request, "additional_details_flag");
            ViewBag.card_number_flag = cookieHelper.GetCookie(Request, "card_number_flag");
            ViewBag.company_name_flag = cookieHelper.GetCookie(Request, "company_name_flag");
            ViewBag.disclaimer_flag = cookieHelper.GetCookie(Request, "disclaimer_flag");
            ViewBag.purpose_flag = cookieHelper.GetCookie(Request, "purpose_flag");
            ViewBag.whom_to_meet_flag = cookieHelper.GetCookie(Request, "whom_to_meet_flag");
            ViewBag.name_flag = cookieHelper.GetCookie(Request, "name_flag");
            ViewBag.mobile_no_flag = cookieHelper.GetCookie(Request, "mobile_no_flag");
            ViewBag.otp_verification_flag = cookieHelper.GetCookie(Request, "otp_verification_flag");
            ViewBag.type_of_visitor_flag = cookieHelper.GetCookie(Request, "type_of_visitor_flag");
            ViewBag.temperature_flag = cookieHelper.GetCookie(Request, "temperature_flag");
            ViewBag.vehicle_flag = cookieHelper.GetCookie(Request, "vehicle_flag");
            ViewBag.laptop_flag = cookieHelper.GetCookie(Request, "laptop_flag");
            

            var employees = new List<Employee>();
            string ApiEmployee = $"https://ifm360.in/ivmapi/api/FirstTimeVisitor/GetEmployeeList?LocationID={cookieHelper.GetCookie(Request, "locationid")}"
                          ;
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

        public IActionResult PreInvitedDashboard()
        {
            ViewBag.Masking_Flag = cookieHelper.GetCookie(Request, "Masking_Flag");
            return View();
        }
       


    }
}
