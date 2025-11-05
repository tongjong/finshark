using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using api.Data;
using api.Dtos.Comment;
using api.Helpers;
using api.Interfaces;
using api.Models;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace api.Repo
{
    public class CommentRepo(ApplicationDBContext context) : ICommentRepo
    {
        private readonly ApplicationDBContext _context = context;

        public async Task<Comment> CreateCommentAsync(Comment newComment)
        {
            await _context.Comments.AddAsync(newComment);
            await _context.SaveChangesAsync();

            return newComment;
        }

        public  async Task<Comment?> DeleteAsync(int id)
        {
            var comment  = await  _context.Comments.FirstOrDefaultAsync(c  =>  c.Id ==  id);
            if(comment == null) 
                return null;
            _context.Comments.Remove(comment);
            await  _context.SaveChangesAsync();

            return  comment;

        }

        public async Task<List<Comment>> GetAllAsync(CommentQueryObject queryObject)
        {
           var comments = _context.Comments.Include(c => c.User).AsQueryable();
           if(!string.IsNullOrWhiteSpace(queryObject.Symbol))
           {
                comments = comments.Where(s => s.Stock!.Symbol == queryObject.Symbol);
           }
           if(queryObject.IsDecsending == true)
           {
            comments = comments.OrderByDescending(c  =>  c.CreatedOn);
           }

           return await comments.ToListAsync();

        }

        public async Task<Comment?> GetByIdAsync(int id)
        {
            var comment = await  _context.Comments.Include(c=>c.User).FirstOrDefaultAsync(c=> c.Id == id);
            if(comment ==  null)
                return null;
            return  comment;
        }

        public async Task<Comment?> UpdateCommentAsync(int id, Comment comment)
        {   
           var existingComment = await  _context.Comments.FirstOrDefaultAsync(c=>c.Id  ==  id);
           if(existingComment == null)
                return null;

           existingComment.Title = comment.Title;
           existingComment.Content  = comment.Content;

           await _context.SaveChangesAsync();

           return existingComment;
        }
    }
}