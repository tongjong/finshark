using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using api.Data;
using api.Dtos.Stock;
using api.Helpers;
using api.Interfaces;
using api.Mappers;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace api.Repo
{
    public class StockRepo(ApplicationDBContext context) : IStockRepo
    {   
        private readonly ApplicationDBContext _context = context;

        public async Task<Stock> CreateStockAsync(Stock newStock)
        {
            await _context.Stocks.AddAsync(newStock);
            await _context.SaveChangesAsync();
            return newStock;
        }

        public async Task<Stock?> DeleteAsync(int id)
        {
           var stock = await _context.Stocks.FirstOrDefaultAsync(s => s.Id == id);
           if(stock ==  null)
                return null;
            _context.Stocks.Remove(stock);
            await _context.SaveChangesAsync();
           return stock;
        }

        public async Task<List<Stock>> GetAllAsync(QueryObject query)
        {  
           var stocks = _context.Stocks.Include(c=>c.Comments).ThenInclude(c=>c.User).AsQueryable();

           if(!string.IsNullOrWhiteSpace(query.Symbol))
                stocks = stocks.Where(s => s.Symbol.Contains(query.Symbol));

            
           if(!string.IsNullOrWhiteSpace(query.CompanyName))

                stocks = stocks.Where(s => s.CompanyName.Contains(query.CompanyName));

            if(!string.IsNullOrWhiteSpace(query.SortBy))
            {
              if(query.SortBy.Equals("Symbol", StringComparison.OrdinalIgnoreCase))
              stocks = query.IsDecsending? stocks.OrderByDescending(s=>s.Symbol) :  stocks.OrderBy(s=>s.Symbol);

              if(query.SortBy.Equals("CompanyName", StringComparison.OrdinalIgnoreCase))
              stocks = query.IsDecsending? stocks.OrderByDescending(s=>s.CompanyName) :  stocks.OrderBy(s=>s.CompanyName);
            }

            var skipNum = (query.PageNumber - 1) * query.PageSize;
            
            return await stocks.Skip(skipNum).Take(query.PageSize).ToListAsync();
        }

        public async Task<Stock?> GetByIdAsync(int id)
        {
           var stock =await _context.Stocks.Include(c=>  c.Comments).ThenInclude(c=>c.User).FirstOrDefaultAsync(c =>  c.Id ==id);
           if(stock ==  null)
                return null;
            return stock;

        }

        public async Task<Stock?> GetBySymbolAsync(string symbol)
        {
            return await _context.Stocks.Include(c=>  c.Comments).ThenInclude(c=>c.User).FirstOrDefaultAsync(s => s.Symbol == symbol);
        }

        public async Task<bool> StockExists(string symbol)
        {
           return  await _context.Stocks.AnyAsync(s=> s.Symbol ==  symbol);
        }

        public async Task<Stock?> UpdateStockAsync(int id, UpdateStockRequestDto updateBody)
        {
            var stock = await _context.Stocks.FirstOrDefaultAsync(s => s.Id == id);
           if(stock ==  null)
                return null;
            stock.Symbol = updateBody.Symbol;
            stock.Industry = updateBody.Industry;
            stock.MarketCap = updateBody.MarketCap;
            stock.LastDiv = updateBody.LastDiv;
            stock.CompanyName = updateBody.CompanyName;
            stock.Purchase = updateBody.Purchase;
            await _context.SaveChangesAsync();

            return stock;
        }
    }
}