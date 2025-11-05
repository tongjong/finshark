using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using api.Extensions;
using api.Interfaces;
using api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace api.Controllers
{
    [ApiController]
    [Route("api/portfolio")]
    public class PortfolioController(IStockRepo stockRepo, UserManager<User> userManager, IPortfolioRepo portfolioRepo,IFMPService fmpService) :  ControllerBase
    {
        private readonly IStockRepo _stockRepo = stockRepo;
        private readonly UserManager<User> _userManager = userManager;

        private readonly IPortfolioRepo _portfolioRepo = portfolioRepo;
        private readonly IFMPService _fmpService = fmpService;

        [HttpGet]
        [Authorize]
        public async Task<IActionResult>  GetAll()
        {
            var userName = User.GetUserName();
            var user = await _userManager.FindByNameAsync(userName);
            var userPortfolio = await _portfolioRepo.GetUserPortfolio(user!);
            return Ok(userPortfolio);
        }

        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreatePortfolio([FromQuery] string symbol)
        {
            var user = await _userManager.FindByNameAsync(User.GetUserName());
            var stock = await _stockRepo.GetBySymbolAsync(symbol);

            if (stock == null)
            {
                stock = await _fmpService.FindStockBySymbolAsync(symbol);
               
                if (stock == null)
                    return BadRequest("Stock does not exist");
                await _stockRepo.CreateStockAsync(stock);
                
            }

           var portfolio = await _portfolioRepo.GetUserPortfolio(user!);

           if(portfolio  == null) return BadRequest("Failed to retrieve user portfolios");

           if(portfolio.Any(p => p.Stock.Symbol == symbol)) return BadRequest("Stock has already been added");

            var newPortfolio = new Portfolio
            {
                UserId  = user!.Id,
                StockId = stock.Id
            };

            await _portfolioRepo.CreatePortforlio(newPortfolio);

            if(portfolio == null) return StatusCode(500, "Failed to create a portforlio");

            return Created();
        }
    
        [HttpDelete]
        [Authorize]
        public async  Task<IActionResult>  DeletePortfolio(string  symbol)
        {
            var user = await _userManager.FindByNameAsync(User.GetUserName());

            var userPortfolio = await _portfolioRepo.GetUserPortfolio(user);
            var filteredResult = userPortfolio.Where(s => s.Stock.Symbol.ToLower() == symbol.ToLower()).ToList();

            if(filteredResult.Count == 1) 
                await  _portfolioRepo.DeletePortfolio(symbol, user); 
            else 
                return BadRequest("Stock not found in your portfolio"); 

            return Ok();
        }
    }
}