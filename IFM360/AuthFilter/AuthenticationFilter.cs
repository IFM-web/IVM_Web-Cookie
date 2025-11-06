using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using System.Data;
using IFM360.Models;

namespace IFM360.AuthFilter
{
    public class AuthenticationFilter : ActionFilterAttribute
    {
        private readonly CommanClass _comman = new CommanClass();
        private readonly CookieHelper _cookieHelper;

        public AuthenticationFilter(CookieHelper cookiehelper)
        {
            _cookieHelper = cookiehelper;
        }

        public override void OnActionExecuting(ActionExecutingContext context)
        {
            try
            {
                var request = context.HttpContext.Request;
                var response = context.HttpContext.Response;

                // Read EmailId and Password from cookies
                string? emailId = _cookieHelper.GetCookie(request, "EmailId");
                string? password = _cookieHelper.GetCookie(request, "Password");

                if (string.IsNullOrEmpty(emailId) || string.IsNullOrEmpty(password))
                {
                    context.Result = new RedirectToActionResult("Login", "Home", null);
                    return;
                }

                string apiUrl = $"https://ifm360.in/ivmapi/api/FirstTimeVisitor/AppSetupflags" +
                                $"?emailID={Uri.EscapeDataString(emailId)}&password={Uri.EscapeDataString(password)}";

                DataTable dt = _comman.Filldb(apiUrl);

                if (dt.Rows.Count > 0)
                {
                    var row = dt.Rows[0];

                    _cookieHelper.SetCookie(response, "SessionID", row["SessionID"].ToString(), encrypt: true); 
_cookieHelper.SetCookie(response, "visitor_photo_flag", row["visitor_photo_flag"].ToString(), encrypt: true); 
_cookieHelper.SetCookie(response, "visitor_id_flag", row["visitor_id_flag"].ToString() ?? ""); 
_cookieHelper.SetCookie(response, "additional_details_flag", row["additional_details_flag"].ToString() ?? ""); 
                    _cookieHelper.SetCookie(response, "card_number_flag", row["card_number_flag"].ToString() ?? ""); 
                    _cookieHelper.SetCookie(response, "company_name_flag", row["company_name_flag"].ToString() ?? ""); 
                    _cookieHelper.SetCookie(response, "disclaimer_flag", row["disclaimer_flag"].ToString() ?? ""); 
_cookieHelper.SetCookie(response, "purpose_flag", row["purpose_flag"].ToString() ?? "");
                    _cookieHelper.SetCookie(response, "whom_to_meet_flag", row["whom_to_meet_flag"].ToString() ?? ""); 
                    _cookieHelper.SetCookie(response, "name_flag", row["name_flag"].ToString()); _cookieHelper.SetCookie(response, "mobile_no_flag", row["mobile_no_flag"].ToString() ?? "");
                    _cookieHelper.SetCookie(response, "otp_verification_flag", row["otp_verification_flag"].ToString());
                    _cookieHelper.SetCookie(response, "type_of_visitor_flag", row["type_of_visitor_flag"].ToString() ?? "");
                    _cookieHelper.SetCookie(response, "temperature_flag", row["temperature_flag"].ToString() ?? ""); _cookieHelper.SetCookie(response, "vehicle_flag", row["vehicle_flag"].ToString() ?? ""); _cookieHelper.SetCookie(response, "laptop_flag", row["laptop_flag"].ToString() ?? "");
                    _cookieHelper.SetCookie(response, "Masking_Flag", row["Masking_Flag"].ToString());
                }
            }
              
            catch (Exception)
            {
                // Redirect to login on error
                context.Result = new RedirectToActionResult("Login", "Home", new { Message = "Server Side Issue" });
            }
        }
    }
}
