using System.Text.RegularExpressions;

namespace IFM360.AuthFilter
{
    public class CompanyLogoHelper
    {
        public static string CacheKey(string companyId) => "CompanyLogo_" + companyId;

        // DB/API se aaya base64 string -> image bytes (invalid ho to null)
        public static byte[]? ToBytes(string? base64)
        {
            if (string.IsNullOrWhiteSpace(base64)) return null;
            try
            {
                var clean = Regex.Replace(base64.Trim(), @"^data:image\/[a-zA-Z+.-]+;base64,", "");
                return Convert.FromBase64String(clean);
            }
            catch (FormatException)
            {
                return null;
            }
        }

        // Image ke pehle bytes dekh kar content-type pata karo (JPEG / PNG / GIF / WEBP)
        public static string MimeType(byte[] b)
        {
            if (b.Length > 3 && b[0] == 0xFF && b[1] == 0xD8 && b[2] == 0xFF) return "image/jpeg";
            if (b.Length > 4 && b[0] == 0x89 && b[1] == 0x50 && b[2] == 0x4E && b[3] == 0x47) return "image/png";
            if (b.Length > 3 && b[0] == 0x47 && b[1] == 0x49 && b[2] == 0x46) return "image/gif";
            if (b.Length > 11 && b[0] == 0x52 && b[1] == 0x49 && b[2] == 0x46 && b[3] == 0x46 && b[8] == 0x57 && b[9] == 0x45) return "image/webp";
            return "image/png";
        }
    }
}
