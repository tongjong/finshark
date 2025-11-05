using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using api.Dtos.Comment;
using api.Helpers;
using api.Models;

namespace api.Interfaces
{
    public interface ICommentRepo
    {
        Task<List<Comment>> GetAllAsync(CommentQueryObject queryObject);
        Task<Comment?>  GetByIdAsync(int id);
        Task<Comment>  CreateCommentAsync(Comment comment);

        Task<Comment?> UpdateCommentAsync(int id,  Comment  comment);
        Task<Comment?>  DeleteAsync(int id);
    }
}