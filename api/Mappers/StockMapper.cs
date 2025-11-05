using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using api.Dtos.Stock;

namespace api.Mappers
{
    public static class StockMapper
    {
        public static StockDto StockDto(this Stock stock)
        {
           return new  StockDto
           {
            Id = stock.Id,
            Symbol = stock.Symbol,
            CompanyName = stock.CompanyName,
            Purchase = (decimal)stock.Purchase,
            Industry = stock.Industry,
            MarketCap = (long)stock.MarketCap,
            LastDiv = (decimal)stock.LastDiv,
            Comments = stock.Comments.Select(c  =>  c.CommentDto()).ToList()
           };
        }

          public static Stock CreateStockRequestFormat(this CreateStockRequestDto newStock)
        {
            return new  Stock
            {
                Symbol =  newStock.Symbol,
                Industry = newStock.Industry,
                Purchase = newStock.Purchase,
                LastDiv = newStock.LastDiv,
                MarketCap = newStock.MarketCap,
                CompanyName = newStock.CompanyName,
            };
        }

        public static Stock FormatFMPToStock(this FMPStockDto fmpStock)
        {
            return new Stock{
                Symbol =  fmpStock.Symbol,
                Industry = fmpStock.Industry,
                Purchase = (decimal)fmpStock.Price,
                LastDiv =  (decimal)fmpStock.LastDiv,
                MarketCap = fmpStock.MktCap,
                CompanyName = fmpStock.CompanyName,
            };
        }
    }
}