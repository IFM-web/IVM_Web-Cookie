using System.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace IFM360.Controllers
{
    // Is controller par login filter NAHI lagana
    [AllowAnonymous]
    public class VisitorImageController : Controller
    {
        db_Utility _db = new db_Utility();

        [HttpGet]
        public IActionResult OpenVisitorImage(string token)
        {
            const string invalid = "Link is invalid or expired. Please download the PDF again.";
            if (string.IsNullOrEmpty(token) || token.Length != 64) return Content(invalid);

            var ds = _db.Fill($"exec udp_GetVisitorImageByToken @TokenHash='{AdminAreaController.HashToken(token)}'");
            if (ds.Tables[0].Rows.Count == 0) return Content(invalid);

            object value = ds.Tables[0].Rows[0]["ImageData"];
            if (value == DBNull.Value || value.ToString() == "") return Content("Image not available.");

            byte[] bytes = value as byte[] ?? Convert.FromBase64String(value.ToString());
            string mime = bytes.Length > 1 && bytes[0] == 0xFF && bytes[1] == 0xD8 ? "image/jpeg" : "image/png";

            Response.Headers["Cache-Control"] = "no-store";
            return File(bytes, mime);
        }
    }
}