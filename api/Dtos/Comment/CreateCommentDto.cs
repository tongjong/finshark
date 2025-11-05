using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Threading.Tasks;

namespace api.Dtos.Comment
{
    public class CreateCommentDto
    { 
        [Required]
        [MinLength(5, ErrorMessage ="Title must be minimum 5 charaters")]
        [MaxLength(255, ErrorMessage ="Title cannot be over 255 charaters")]
        public string Title { get; set; } = string.Empty;

        [Required]
        [MinLength(5, ErrorMessage ="Content must be minimum 5 charaters")]
        [MaxLength(255, ErrorMessage ="Content cannot be over 255 charaters")]
        public string Content { get; set; } = string.Empty;
    
    }
}