using IFM360.AuthFilter;
using IFM360.Models;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;
using System.Data;
using System.Diagnostics;
using System.Text.RegularExpressions;
using System.Web;
using VMS_Web.Models;

namespace IFM360.Controllers
{
    public class HomeController : Controller
    {
        private readonly ILogger<HomeController> _logger;
        CommanClass comman = new CommanClass();
        db_Utility _Utility = new db_Utility();
        CookieHelper cookieHelper;
        public HomeController(ILogger<HomeController> logger, CookieHelper cookieHelper)
        {
            _logger = logger;
            this.cookieHelper = cookieHelper;
        }

        public IActionResult Login()
        {
        
            return View();
        }
        [HttpPost]
        public async Task<IActionResult> Login(login obj)
        {

            string apiUrl = $"https://ifm360.in/ivmapi/api/ReceptionLogin/Login?emailID={obj.EmailId}&password={obj.Password}";

            DataTable dt = await comman.Fill(apiUrl);
            if (dt.Rows.Count != 0)
            {
                string mes = dt.Rows[0][0].ToString();
                if (mes != "fail")

                {
                    //HttpContext.Session.SetString("EmailId", obj.EmailId);
                    //HttpContext.Session.SetString("Password", obj.Password);
                    //HttpContext.Session.SetString("CompanyName", dt.Rows[0]["company_name"].ToString());
                    //HttpContext.Session.SetString("Companylogo", dt.Rows[0]["company_logo_url"].ToString());
                    //HttpContext.Session.SetString("adminname", dt.Rows[0]["admin_name"].ToString());
                    //HttpContext.Session.SetString("companyid", dt.Rows[0]["company_id"].ToString());
                    //HttpContext.Session.SetString("locationid", dt.Rows[0]["location_id"].ToString());
                    //HttpContext.Session.SetString("SessionId", dt.Rows[0]["SessionID"].ToString());
                    //foreach (var cookie in Request.Cookies.Keys)
                    //{
                    //    Response.Cookies.Delete(cookie);
                    //}

                 
                 

                    cookieHelper.SetCookie(Response, "EmailId", obj.EmailId);
                    cookieHelper.SetCookie(Response, "Password", obj.Password);
                    cookieHelper.SetCookie(Response, "CompanyName", dt.Rows[0]["company_name"].ToString());
                   // cookieHelper.SetCookie(Response, "Companylogo", base64, false);
                    cookieHelper.SetCookie(Response, "adminname", dt.Rows[0]["admin_name"].ToString());
                    cookieHelper.SetCookie(Response, "companyid", dt.Rows[0]["company_id"].ToString());
                    cookieHelper.SetCookie(Response, "locationid", dt.Rows[0]["location_id"].ToString());
                    cookieHelper.SetCookie(Response, "SessionId", dt.Rows[0]["SessionID"].ToString());
                    cookieHelper.SetCookie(Response,"UserType", dt.Rows[0]["UserType"].ToString());
                    
                    if (dt.Rows[0]["UserType"].ToString() == "Admin")
                    {
                        return RedirectToAction("Home", "AdminArea");
                    }
                    else if (dt.Rows[0]["UserType"].ToString() == "SuperAdmin")
                    {
                        return RedirectToAction("Home", "SuperAdmin");
                    }
                    return RedirectToAction("Index","Admin");
                
                }
                else
                {
                    ViewBag.Massage = dt.Rows[0][1];
                }
            }
            else
            {
                ViewBag.Massage = "Invalid Email Id or Password !!";
            }
                return View();

        }

        public IActionResult AdminLogout()
        {
            foreach (var cookie in Request.Cookies.Keys)
            {
                Response.Cookies.Delete(cookie);
            }
            return RedirectToAction("Login", "Home");

        }

        public IActionResult SuperLogout()
        {
            foreach (var cookie in Request.Cookies.Keys)
            {
                Response.Cookies.Delete(cookie);
            }
            return RedirectToAction("Login", "Home");

        }

        public IActionResult TouchlessRegistration(string Id)
        {

            return View();
        }
        public async Task<IActionResult> EmployeeLogin()
        {
     
            return View();
        }
        [HttpPost]
        public async Task<IActionResult> EmployeeLogin(EmployeeLogin obj)
        {
          

            string apiUrl = $"https://ifm360.in/ivmapi/api/EmployeeModule/EmployeeLogin?EmployeeEmailID={obj.EmailId}&password={obj.PIN}";

            DataTable dt = await comman.Fill(apiUrl);
            string mes = dt.Rows[0][0].ToString();
            if (mes == "1")

            {
                //    HttpContext.Session.SetString("EmpEmailId", obj.EmailId);
                //    HttpContext.Session.SetString("Password", obj.PIN.ToString());
                //    HttpContext.Session.SetString("EmployeeName", dt.Rows[0]["Name"].ToString());
                //    HttpContext.Session.SetString("Mobile", dt.Rows[0]["Mobile"].ToString());
                //    HttpContext.Session.SetString("department_id", dt.Rows[0]["department_id"].ToString());
                //    HttpContext.Session.SetString("location_id", dt.Rows[0]["location_id"].ToString());
                //    HttpContext.Session.SetString("Company_id", dt.Rows[0]["Company_id"].ToString());

                cookieHelper.SetCookie(Response, "EmpEmailId", obj.EmailId);
                cookieHelper.SetCookie(Response, "Password", obj.PIN.ToString());
                cookieHelper.SetCookie(Response, "EmployeeName", dt.Rows[0]["Name"].ToString());
                cookieHelper.SetCookie(Response, "Mobile", dt.Rows[0]["Mobile"].ToString());
                cookieHelper.SetCookie(Response, "department_id", dt.Rows[0]["department_id"].ToString());
                cookieHelper.SetCookie(Response, "location_id", dt.Rows[0]["location_id"].ToString());
                cookieHelper.SetCookie(Response, "Company_id", dt.Rows[0]["Company_id"].ToString());

                return RedirectToAction("UpComing", "Employee");
            }
            else
            {
                ViewBag.Massage = dt.Rows[0][1];
            }

            return View();
        }

        public IActionResult Register() => View();



        public async Task<IActionResult> Logout()
        {
            foreach (var cookie in Request.Cookies.Keys)
            {
                Response.Cookies.Delete(cookie);
            }
            return RedirectToAction("Login", "Home");
        }

        public async Task<IActionResult> EmployeeLogout()
        {
            foreach (var cookie in Request.Cookies.Keys)
            {
                Response.Cookies.Delete(cookie);
            }

            return RedirectToAction("EmployeeLogin");
        }

        #region Register
     
        [HttpPost]
        public JsonResult SendRegisterOTP(string EmailId, string MobileNo)
        {

            int opt = new Random().Next(1000, 9999);
            var ds = _Utility.Fill($"udp_InsertRegistrationOTP @Email='{EmailId}',@Mobile='{MobileNo}',@OTP='{opt}'");


            return Json(JsonConvert.SerializeObject(ds.Tables[0]));
        }
        [HttpPost]
        public JsonResult ReSendRegisterOTP(string EmailId, string MobileNo)
        {

            int opt = new Random().Next(1000, 9999);
            var ds = _Utility.Fill($"udp_ResendRegistrationOTP @Email='{EmailId}',@Mobile='{MobileNo}',@OTP='{opt}'");


            return Json(JsonConvert.SerializeObject(ds.Tables[0]));
        }


        public JsonResult VerifyRegistrationOTP(string EmailId, string MobileNo, string otp)
        {
            var ds = _Utility.Fill($"udp_VerifyRegistrationOTP @Email='{EmailId}',@Mobile='{MobileNo}',@OTP='{otp}'");


            return Json(JsonConvert.SerializeObject(ds.Tables[0]));
        }
        [HttpPost]
        public JsonResult SaveRegister(string EmailId, string MobileNo, string AName, string APassword, string CName, string Cstate, string CLocatoin, string CAddress, string Clogo)
        {

            var otp = MobileNo[0] + MobileNo[1] + MobileNo[MobileNo.Length - 2] + MobileNo[MobileNo.Length - 1];

            var base64Data = Regex.Replace(Clogo, @"^data:image\/[a-zA-Z]+;base64,", "");
            var ds = _Utility.Fill($"udp_UserRegistration @AEmail='{EmailId}',@AMobile='{MobileNo}',@CName='{CName}',@CAddress='{CAddress}',@CLocation='{CLocatoin}',@CState='{Cstate}',@AName='{AName}',@APwd='{APassword}',@DefaultOTP='{otp}',@Logo='{base64Data}'");


            return Json(JsonConvert.SerializeObject(ds.Tables[0]));
        }


        #endregion

        public IActionResult CreatePin() => View();
        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
        }
    }
}
