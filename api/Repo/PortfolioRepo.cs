using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using api.Data;
using api.Interfaces;
using api.Models;
using Microsoft.EntityFrameworkCore;

namespace api.Repo
{
   
        public class PortfolioRepo(ApplicationDBContext context) : IPortfolioRepo
    {
        private readonly ApplicationDBContext _context = context;

            public async Task<Portfolio> CreatePortforlio(Portfolio portfolio)
            {
                  await _context.Portfolios.AddAsync(portfolio);
                    await _context.SaveChangesAsync();
                    return portfolio;
            }


            public async Task<Portfolio> DeletePortfolio(string symbol, User user)
            {
                var portfolio = await _context.Portfolios.FirstOrDefaultAsync(x => x.UserId == user.Id && x.Stock.Symbol.ToLower() == symbol.ToLower());

                if (portfolio == null) return null;

                _context.Portfolios.Remove(portfolio);
                await _context.SaveChangesAsync();
                return portfolio;
            }

            public async Task<List<Portfolio>> GetUserPortfolio(User user)
        {
            return await _context.Portfolios.Where(u => u.UserId == user.Id)
            .Select(stock => new Portfolio
            {
                UserId = user.Id,
                StockId = stock.StockId
            }).ToListAsync();
        }
    }
    }
