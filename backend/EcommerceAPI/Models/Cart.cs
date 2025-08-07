using System.ComponentModel.DataAnnotations;

namespace EcommerceAPI.Models
{
    public class Cart
    {
        public int Id { get; set; }
        
        [Required]
        public int UserId { get; set; }
        
        [Required]
        public int ProductId { get; set; }
        
        [Required]
        public int Quantity { get; set; } = 1;
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        
        // Navigation properties
        public User User { get; set; }
        public Product Product { get; set; }
    }
} 