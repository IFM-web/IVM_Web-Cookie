using Microsoft.AspNetCore.DataProtection;
using System.Text;


namespace IFM360.AuthFilter
{
    public class CookieHelper
    {
        private readonly IDataProtector _protector;

        public CookieHelper(IDataProtectionProvider dataProtectionProvider)
        {

            _protector = dataProtectionProvider.CreateProtector("IFM360.Cookie.Protection");
        }

  StringBuilder builder1 = new StringBuilder();
      
        public  void SetCookie(HttpResponse response, string key, string value, bool encrypt = true)
        {
            string cookieValue = encrypt ? _protector.Protect(value) : value;

            var options = new CookieOptions
            {
                Expires = DateTime.Now.AddDays(30),

                IsEssential = false,
                HttpOnly = true,
                Secure = true,
                SameSite = SameSiteMode.None


            };

            response.Cookies.Append(key, cookieValue.ToString(), options);
        }


        public string? GetCookie(HttpRequest request, string key, bool decrypt = true)
        {
            if (!request.Cookies.TryGetValue(key, out string? value))
                return null;
                       
            return decrypt ? _protector.Unprotect(value) : value;
            
         
        }


        public void RemoveCookie(HttpResponse response, string key)
        {
            response.Cookies.Delete(key);
        }

    
        public void ClearAllCookies(HttpRequest request, HttpResponse response)
        {
            foreach (var cookieKey in request.Cookies.Keys)
            {
                response.Cookies.Delete(cookieKey);
            }
        }
    }
}
