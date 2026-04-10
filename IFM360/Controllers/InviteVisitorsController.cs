using Humanizer;
using IFM360.AuthFilter;
using IFM360.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

using Microsoft.VisualBasic;
using Newtonsoft.Json;
using NPOI.HSSF.UserModel;
using NPOI.SS.Formula.Functions;
using NPOI.SS.UserModel;
using NPOI.XSSF.UserModel;
using OfficeOpenXml;
using Org.BouncyCastle.Asn1.Ocsp;
using QuestPDF.Fluent;
using QuestPDF.Infrastructure;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Data.SqlClient;
using System.Drawing;
using System.Net;
using System.Net.Mail;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Text;
using System.Xml.Linq;
using static Org.BouncyCastle.Math.EC.ECCurve;

namespace IFM360.Controllers
{	
	public class InviteVisitorsController : Controller
	{
		db_Utility _db = new db_Utility();
		private readonly string Emailid;
		private readonly string Password;
		readonly CookieHelper cookie;
        private readonly IConfiguration _config;
        public  InviteVisitorsController(CookieHelper cookieHelper, IHttpContextAccessor httpContextAccessor, IConfiguration config)
		{
            _config = config;
            var request = httpContextAccessor.HttpContext.Request;
			Emailid = cookieHelper.GetCookie(request, "EmailId");
			Password = _db.GetMD5(cookieHelper.GetCookie(request, "Password"));
		}    

       
        public IActionResult BulkUpload()
		{
			return View();
		}

        [HttpPost]
        public async Task<IActionResult> UploadExcel(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return Json("Please select excel file");

            List<VisitorModel> visitors = new List<VisitorModel>();

            ExcelPackage.LicenseContext = OfficeOpenXml.LicenseContext.NonCommercial;

            using (var stream = new MemoryStream())
            {
                await file.CopyToAsync(stream);

                using (var package = new ExcelPackage(stream))
                {
                    var sheet = package.Workbook.Worksheets[0];
                    int rowCount = sheet.Dimension.Rows;

                    for (int row = 2; row <= rowCount; row++)
                    {
                        VisitorModel visitor = new VisitorModel();

                        visitor.Name = sheet.Cells[row, 1].Text;
                        visitor.Email = sheet.Cells[row, 2].Text;
                        visitor.Mobile = sheet.Cells[row, 3].Text;
                        visitor.Location = sheet.Cells[row, 4].Text;
                        visitor.Date = sheet.Cells[row, 5].Text;
                        visitor.Time = sheet.Cells[row, 6].Text;

                        visitors.Add(visitor);
                    }
                }
            }

            SaveVisitors(visitors);

            return Json("Bulk upload successful");
        }

        private void SaveVisitors(List<VisitorModel> visitors)
        {
            string conStr = _config.GetConnectionString("DefaultConnection");

            using (SqlConnection con = new SqlConnection(conStr))
            {
                con.Open();

                foreach (var v in visitors)
                {
                    SqlCommand cmd = new SqlCommand("udp_BulkInvite", con);
                    cmd.CommandType = CommandType.StoredProcedure;

                    cmd.Parameters.AddWithValue("@Name", v.Name);
                    cmd.Parameters.AddWithValue("@Email", v.Email);
                    cmd.Parameters.AddWithValue("@Mobile", v.Mobile);
                    cmd.Parameters.AddWithValue("@Location", v.Location);
                    cmd.Parameters.AddWithValue("@Date", v.Date);
                    cmd.Parameters.AddWithValue("@Time", v.Time);
                    cmd.Parameters.AddWithValue("@HostName", v.HostName);

                    cmd.ExecuteNonQuery();

                    SendMail(v.Email, v.Name, v.Location, v.Date, v.Time, v.HostName);
                }
            }
        }

        private static void SendMail(string Email, string Name, string Location, string Date, string Time, string HostName)
        {
            int tryCount = 3;
            bool failed = false;
            do
            {
                try
                {
                    failed = false;
                    string Body = "Hello " + Name + ",</br></br>" + HostName + " has invited you to meet him at " + Location + " on " + Date + " at " + Time + ".";
                    Body += "<br/><br/> Thank You, </br> Team iVM360";
                    //using (MailMessage mm = new MailMessage("v19softech@gmail.com", "mayank.mca1988@gmail.com"))
                    using (MailMessage mm = new MailMessage("v19softech@gmail.com", Email))
                    {
                        mm.Subject = "iVM360 - Invitation for the Meeting";
                        mm.Body = Body;
                        mm.IsBodyHtml = true;
                        SmtpClient smtp = new SmtpClient();
                        smtp.Host = "smtp.gmail.com";
                        // smtp.Host = "smtp.office365.com";
                        smtp.EnableSsl = true;
                        //  NetworkCredential NetworkCred = new NetworkCredential("ivm360@V19tech.in", "Password@IVM*");
                        NetworkCredential NetworkCred = new NetworkCredential("v19softech@gmail.com", "hxezpeqrunircjhe");
                        smtp.UseDefaultCredentials = true;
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
    }
}
