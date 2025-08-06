using EcommerceAPI.Models;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;

namespace EcommerceAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CartController : ControllerBase
    {
        private static List<Product> CartItems = new();

        [HttpGet]
        public IActionResult Get()
        {
            return Ok(CartItems);
        }

        [HttpPost]
        public IActionResult Post([FromBody] Product product)
        {
            CartItems.Add(product);
            return Ok(CartItems);
        }

        [HttpDelete]
        public IActionResult Delete()
        {
            CartItems.Clear();
            return Ok();
        }
    }
}
