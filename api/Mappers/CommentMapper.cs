using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using api.Dtos.Comment;
using api.Models;

namespace api.Mappers
{
    public static class CommentMapper
    {
        public static CommentDto CommentDto(this Comment comment)
        {
            return new CommentDto
            {
                Id = comment.Id,
                Title = comment.Title,
                Content = comment.Content,
                CreatedOn = comment.CreatedOn,
                CreatedBy = comment.User.UserName,
                StockId = comment.StockId,
            };
        }

          public static Comment CreateCommentFormat(this CreateCommentDto newComment, int stockId)
        {
            return new Comment
            {
                Title = newComment.Title,
                Content = newComment.Content,
                StockId  = stockId
            };
        }

        public static Comment UpdateCommentFormat(this UpdateCommentDto updateComment)
        {
            return new Comment
            {
                Title = updateComment.Title,
                Content = updateComment.Content,
            };
        }
    }
}