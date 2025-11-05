using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using api.Dtos.Stock;
using api.Helpers;

namespace api.Interfaces
{
    public interface IStockRepo
    {
        Task<List<Stock>> GetAllAsync(QueryObject query);
        Task<Stock?> GetByIdAsync(int id);
         Task<Stock?> GetBySymbolAsync(string symbol);
        Task<Stock> CreateStockAsync(Stock newStock);
        Task<Stock?> UpdateStockAsync(int id, UpdateStockRequestDto updateBody);
        Task<Stock?> DeleteAsync(int id);
        Task<bool> StockExists(string  symbol);
    }
}