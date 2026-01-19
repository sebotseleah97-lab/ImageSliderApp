using Microsoft.AspNetCore.Mvc.RazorPages;
using System.Collections.Generic;

namespace ImageSliderApp.Pages
{
    public class IndexModel : PageModel
    {
        public List<string> Images { get; set; } = new List<string>();

        public void OnGet()
        {
            // Add your image filenames (must exist in wwwroot/images/)
            Images = new List<string> { "image1.jpg", "image2.jpg", "image3.jpg" };
        }
    }
}
