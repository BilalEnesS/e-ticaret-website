using EcommerceAPI.Data;
using EcommerceAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EcommerceAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CartController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public CartController(ApplicationDbContext context)
        {
            _context = context;
        }

        // Kullanıcının sepetini getir
        [HttpGet("{userId}")]
        public async Task<IActionResult> GetUserCart(int userId)
        {
            var cartItems = await _context.Carts
                .Include(c => c.Product)
                .Where(c => c.UserId == userId)
                .ToListAsync();

            var cartWithDetails = cartItems.Select(item => new
            {
                id = item.Id,
                productId = item.ProductId,
                quantity = item.Quantity,
                product = new
                {
                    id = item.Product.Id,
                    name = item.Product.Name,
                    price = item.Product.Price,
                    description = item.Product.Description,
                    imageUrl = item.Product.ImageUrl
                },
                createdAt = item.CreatedAt
            });

            return Ok(cartWithDetails);
        }

        // Sepete ürün ekle
        [HttpPost]
        public async Task<IActionResult> AddToCart([FromBody] AddToCartRequest request)
        {
            // Kullanıcının bu ürünü sepette olup olmadığını kontrol et
            var existingCartItem = await _context.Carts
                .FirstOrDefaultAsync(c => c.UserId == request.UserId && c.ProductId == request.ProductId);

            if (existingCartItem != null)
            {
                // Ürün zaten sepette varsa miktarını artır
                existingCartItem.Quantity += request.Quantity;
                await _context.SaveChangesAsync();
                
                return Ok(new { message = "Ürün miktarı güncellendi." });
            }

            // Yeni ürün ekle
            var cartItem = new Cart
            {
                UserId = request.UserId,
                ProductId = request.ProductId,
                Quantity = request.Quantity
            };

            _context.Carts.Add(cartItem);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Ürün sepete eklendi." });
        }

        // Sepetten ürün çıkar
        [HttpDelete("{userId}/{productId}")]
        public async Task<IActionResult> RemoveFromCart(int userId, int productId)
        {
            var cartItem = await _context.Carts
                .FirstOrDefaultAsync(c => c.UserId == userId && c.ProductId == productId);

            if (cartItem == null)
            {
                return NotFound(new { message = "Ürün sepette bulunamadı." });
            }

            _context.Carts.Remove(cartItem);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Ürün sepetten çıkarıldı." });
        }

        // Sepet miktarını güncelle
        [HttpPut("{userId}/{productId}")]
        public async Task<IActionResult> UpdateCartQuantity(int userId, int productId, [FromBody] UpdateQuantityRequest request)
        {
            var cartItem = await _context.Carts
                .FirstOrDefaultAsync(c => c.UserId == userId && c.ProductId == productId);

            if (cartItem == null)
            {
                return NotFound(new { message = "Ürün sepette bulunamadı." });
            }

            if (request.Quantity <= 0)
            {
                // Miktar 0 veya daha azsa ürünü sepetten çıkar
                _context.Carts.Remove(cartItem);
            }
            else
            {
                cartItem.Quantity = request.Quantity;
            }

            await _context.SaveChangesAsync();

            return Ok(new { message = "Sepet güncellendi." });
        }

        // Kullanıcının sepetini temizle
        [HttpDelete("{userId}")]
        public async Task<IActionResult> ClearUserCart(int userId)
        {
            var cartItems = await _context.Carts
                .Where(c => c.UserId == userId)
                .ToListAsync();

            _context.Carts.RemoveRange(cartItems);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Sepet temizlendi." });
        }

        // Sepet özeti (toplam fiyat, ürün sayısı)
        [HttpGet("{userId}/summary")]
        public async Task<IActionResult> GetCartSummary(int userId)
        {
            var cartItems = await _context.Carts
                .Include(c => c.Product)
                .Where(c => c.UserId == userId)
                .ToListAsync();

            var totalPrice = cartItems.Sum(item => item.Product.Price * item.Quantity);
            var totalItems = cartItems.Sum(item => item.Quantity);
            var uniqueProducts = cartItems.Count;

            return Ok(new
            {
                totalPrice = totalPrice,
                totalItems = totalItems,
                uniqueProducts = uniqueProducts,
                items = cartItems.Select(item => new
                {
                    productId = item.ProductId,
                    productName = item.Product.Name,
                    price = item.Product.Price,
                    quantity = item.Quantity,
                    subtotal = item.Product.Price * item.Quantity
                })
            });
        }
    }

    // Request Models
    public class AddToCartRequest
    {
        public int UserId { get; set; }
        public int ProductId { get; set; }
        public int Quantity { get; set; } = 1;
    }

    public class UpdateQuantityRequest
    {
        public int Quantity { get; set; }
    }
}
