using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using api.Data;
using api.Dtos.Stock;
using api.Helpers;
using api.Interfaces;
using api.Mappers;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;


namespace Api.Controllers
{
    [ApiController]
    [Route("api/stock")]
    public class StockController( IStockRepo stockRepo) : ControllerBase
    {
        private readonly IStockRepo _stockRepo = stockRepo;

        [HttpGet]
        [Authorize]
        public async Task<IActionResult> GetAll([FromQuery] QueryObject query) 
        {
           var stocks = await _stockRepo.GetAllAsync(query);

           return  Ok(stocks.Select(s => s.StockDto()));
        }


        [HttpGet("{id:int}")]
        [Authorize]
        public async Task<IActionResult> GetById([ FromRoute] int id) {
           var stock =  await _stockRepo.GetByIdAsync(id);
            if(stock == null)  
                return NotFound();
           return  Ok(stock.StockDto());
        }

        [HttpPost]
        public async Task<IActionResult> CreateStock([FromBody] CreateStockRequestDto newStock)
        {  
            if(!ModelState.IsValid)
                return BadRequest(ModelState);

            var  stock   =  newStock.CreateStockRequestFormat();
            await _stockRepo.CreateStockAsync(stock);
            
            return  CreatedAtAction(nameof(GetById), new {id  = stock.Id}, stock.StockDto());
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> UpdateStock([FromRoute] int id, [FromBody] UpdateStockRequestDto updateBody)
        { 
                if(!ModelState.IsValid)
                    return BadRequest(ModelState);

                var stock = await _stockRepo.UpdateStockAsync(id, updateBody);
                if(stock == null)
                    return NotFound();
                
                return Ok(stock.StockDto());
        }

        [HttpDelete("{id:int}")]

        public async Task<IActionResult> Delete([FromRoute]  int id)
        {   
          var stock = await _stockRepo.DeleteAsync(id);

            if(stock  ==  null)
                return NotFound();

            return  NoContent();
        }
    }
}