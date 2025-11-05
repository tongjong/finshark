using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using api.Data;
using api.Dtos.Comment;
using api.Extensions;
using api.Helpers;
using api.Interfaces;
using api.Mappers;
using api.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore.Metadata.Internal;


namespace api.Controllers
{
    [ApiController]
    [Route("api/comment")]
    public class CommentController(ICommentRepo commentRepo, IStockRepo stockRepo,  UserManager<User>  userManager, IFMPService fmpService) : ControllerBase
    {
        private readonly ICommentRepo _commentRepo = commentRepo;
        private readonly IStockRepo _stockRepo = stockRepo;
        private readonly  UserManager<User> _userManager  =  userManager;
        private readonly IFMPService _fmpService = fmpService;

        [HttpGet]
        [Authorize]
        public async Task<IActionResult> GetAll( [FromQuery] CommentQueryObject queryObject )
        {
            if(!ModelState.IsValid) return BadRequest(ModelState);

            var comments = await _commentRepo.GetAllAsync(queryObject);

            return Ok(comments.Select(c => c.CommentDto()));
        }

        [HttpGet("{id:int}")]
        [Authorize]
        public async Task<IActionResult>  GetById([FromRoute] int id)
        {
           var comment =  await _commentRepo.GetByIdAsync(id);
           if(comment == null)
                return NotFound();
                
            return Ok(comment.CommentDto());
        }

        [HttpPost("{symbol:alpha}")]
        public async Task<IActionResult>  CreateComment([FromRoute] string symbol,[FromBody] CreateCommentDto newComment)
        {   
            if(!ModelState.IsValid)
                return BadRequest(ModelState);

            var stock =  await _stockRepo.GetBySymbolAsync(symbol);

            if(stock== null)
            {
                stock = await _fmpService.FindStockBySymbolAsync(symbol);
                if(stock == null)
                    return BadRequest("Stock does not exist");
                await _stockRepo.CreateStockAsync(stock);
            }

            var user = await _userManager.FindByNameAsync(User.GetUserName());

            var comment = newComment.CreateCommentFormat(stock.Id);
            comment.UserId = user!.Id;
            
            await _commentRepo.CreateCommentAsync(comment);
          
            return CreatedAtAction(nameof(GetById), new {id = comment.Id}, comment.CommentDto());
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult>  UpdateComment([FromRoute] int id, [FromBody]  UpdateCommentDto updateDetail)
        {  
            if(!ModelState.IsValid)
                return BadRequest(ModelState);
                
           var  comment =  await _commentRepo.UpdateCommentAsync(id, updateDetail.UpdateCommentFormat());
           if(comment == null)
                return NotFound("Comment not found");

           return Ok(comment.CommentDto());
        }

         [HttpDelete("{id:int}")]
        public async Task<IActionResult>  DeleteComment([FromRoute] int id)
        {
           var  comment =  await _commentRepo.DeleteAsync(id);
           if(comment == null)
                return NotFound();

           return NoContent();
        }
    }
}