using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using api.Dtos.Stock;
using api.Models;

namespace api.Interfaces
{
    public interface IPortfolioRepo
    {
        Task<List<Portfolio>> GetUserPortfolio(User user);
        Task<Portfolio> CreatePortforlio(Portfolio portfolio);
        Task<Portfolio> DeletePortfolio(string Symbol, User user);
    }
}