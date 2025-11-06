using IFM360.AuthFilter;
using IFM360.Models;
using Microsoft.AspNetCore.Mvc;
using System.Data;

namespace IFM360.Controllers
{
    [ServiceFilter(typeof(AuthenticationEmployee))]
    public class EmployeeController : Controller
    {
        CommanClass comman = new CommanClass();
        db_Utility _db = new db_Utility();
       private readonly CookieHelper cookie;
      private readonly  IHttpContextAccessor _httpContext;
        public EmployeeController(CookieHelper cookieHelper, IHttpContextAccessor _httpContext)
        {
            this.cookie = cookieHelper;
            this._httpContext = _httpContext;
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
            string ApiEmployee = $"https://ifm360.in/ivmapi/api/FirstTimeVisitor/GetEmployeeList?LocationID={cookie.GetCookie(Request,"location_id")}"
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
        public async Task<IActionResult> PreInviteHistory()
        {
            return View();
        }
        public async Task<IActionResult> VisitorHistory() => View();
        
        public async Task<IActionResult> Logout()
        {
            return RedirectToAction("EmployeeLogin", "Admin");
         
        }
    }
}
