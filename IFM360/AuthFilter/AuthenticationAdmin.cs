using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using System.Data;
using IFM360.Models;
namespace IFM360.AuthFilter
{

    public class AuthenticationAdmin : ActionFilterAttribute
    {

        db_Utility _db = new db_Utility();
        private readonly CookieHelper _cookieHelper;

        public AuthenticationAdmin(CookieHelper cookieHelper)
        {
            _cookieHelper = cookieHelper;
        }
        public override void OnActionExecuting(ActionExecutingContext context)
        {
            try {
                base.OnActionExecuting(context);

                var request = context.HttpContext.Request;
                var response = context.HttpContext.Response;

                string? Emailid = _cookieHelper.GetCookie(request, "EmailId");
                string? Password = _db.GetMD5(_cookieHelper.GetCookie(request, "Password"));

              

                if (string.IsNullOrEmpty(Emailid))
                {
                    var controller = (Controller)context.Controller;
                    context.Result = new RedirectToActionResult("Login", "Home", null);

                }
                else
                {
                    var ds = _db.Fill($"udp_GetAppSettingAdmin '{Emailid}','{Password}'");

                   
                    var res = ds.Tables[0].Rows[0] != null ? ds.Tables[0].Rows[0].ToString() : "";
                    if (res != "fail")
                    {
                        var dt1 = ds.Tables[0];


                        _cookieHelper.SetCookie(response, "isCardAllowed", dt1.Rows[0]["isCardAllowed"].ToString());
                        _cookieHelper.SetCookie(response, "isCompanyAllowed", dt1.Rows[0]["isCompanyAllowed"].ToString());
                        _cookieHelper.SetCookie(response, "purpose_flag", dt1.Rows[0]["purpose_flag"].ToString());
                        _cookieHelper.SetCookie(response, "whom_to_meet_flag", dt1.Rows[0]["whom_to_meet_flag"].ToString());
                        _cookieHelper.SetCookie(response, "name_flag", dt1.Rows[0]["name_flag"].ToString());
                        _cookieHelper.SetCookie(response, "mobile_no_flag", dt1.Rows[0]["mobile_no_flag"].ToString());
                        _cookieHelper.SetCookie(response, "Type_Of_Visitor_Flag", dt1.Rows[0]["Type_Of_Visitor_Flag"].ToString());
                        _cookieHelper.SetCookie(response, "Temperature", dt1.Rows[0]["Temperature"].ToString());
                        _cookieHelper.SetCookie(response, "laptop_Flag", dt1.Rows[0]["laptop_Flag"].ToString());
                        _cookieHelper.SetCookie(response, "Vehicle_Flag", dt1.Rows[0]["Vehicle_Flag"].ToString());
                        _cookieHelper.SetCookie(response, "company_id", dt1.Rows[0]["company_id"].ToString());
                        _cookieHelper.SetCookie(response, "Masking_Flag", dt1.Rows[0]["Masking_Flag"].ToString());
                    }
                }



                }
            catch (Exception ex)
            {
                context.Result = new RedirectToActionResult(
                    "Login",
                    "Home",
                    new { Message = "Server Side Issue" });
            }
        }
    }
    
}

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               