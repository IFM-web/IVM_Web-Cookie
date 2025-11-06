using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;

namespace IFM360.Controllers
{
    public class InwardRegisterController : Controller
    {
        db_Utility _db = new db_Utility();
        public IActionResult RegisterForm(string? Id)
        {
            ViewBag.Id = Id;
            return View();
        }
        public IActionResult RegisterFormList()
        {
            return View();
        }

        public JsonResult InsertPostCourier(
            string Inward_no,
            DateTime Inward_date,
            string Sender_name,
            string Sender_address,
            string Contents_short,
            string Remarks,
            string Handover_to,
            string Sign_of_concern_person)
        {
            var ds = _db.Fill(
                $"EXEC sp_Reg_Insert_Register " +
                $"@Inward_no='{Inward_no}', " +
                $"@Inward_date='{Inward_date:yyyy-MM-dd}', " +
                $"@Sender_name='{Sender_name}', " +
                $"@Sender_address='{Sender_address}', " +
                $"@Contents_short='{Contents_short}', " +
                $"@Remarks='{Remarks}', " +
                $"@Handover_to='{Handover_to}', " +
                $"@Sign_of_concern_person='{Sign_of_concern_person}'"
            );

            return new JsonResult(JsonConvert.SerializeObject(ds.Tables[0]));
        }

        public JsonResult UpdatePostCourier(
            int Id,
            string Inward_no,
            DateTime Inward_date,
            string Sender_name,
            string Sender_address,
            string Contents_short,
            string Remarks,
            string Handover_to,
            string Sign_of_concern_person)
        {
            var ds = _db.Fill(
                $"EXEC sp_Reg_Update_Register " +
                $"@Id='{Id}', " +
                $"@Inward_no='{Inward_no}', " +
                $"@Inward_date='{Inward_date:yyyy-MM-dd}', " +
                $"@Sender_name='{Sender_name}', " +
                $"@Sender_address='{Sender_address}', " +
                $"@Contents_short='{Contents_short}', " +
                $"@Remarks='{Remarks}', " +
                $"@Handover_to='{Handover_to}', " +
                $"@Sign_of_concern_person='{Sign_of_concern_person}'"
            );

            return new JsonResult(JsonConvert.SerializeObject(ds.Tables[0]));
        }

        public JsonResult DeletePostCourier(int Id)
        {
            var ds = _db.Fill($"EXEC sp_Reg_Delete_Registerr @Id='{Id}'");
            return new JsonResult(JsonConvert.SerializeObject(ds.Tables[0]));
        }

        public JsonResult SelectPostCourier(int? Id = null)
        {
            var ds = _db.Fill($"EXEC sp_Reg_Select_Register");
            return new JsonResult(JsonConvert.SerializeObject(ds.Tables[0]));
        }
    }
}
