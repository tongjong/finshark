using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace api.Dtos.Stock
{
    public class FMPStockDto
    {
        public string Symbol { get; set; }= string.Empty;
        public decimal? Price { get; set; } =  null;
        public double? Beta { get; set; } = null;
        public int? VolAvg { get; set; }= null;
        public long? MktCap { get; set; }= null;
        public decimal? LastDiv { get; set; }= null;
        public string Range { get; set; }= string.Empty;
        public double? Changes { get; set; }= null;
        public string CompanyName { get; set; }= string.Empty;
        public string Currency { get; set; }= string.Empty;
        public string Cik { get; set; }= string.Empty;
        public string Isin { get; set; }= string.Empty;
        public string Cusip { get; set; }= string.Empty;
        public string Exchange { get; set; }= string.Empty;
        public string ExchangeShortName { get; set; }= string.Empty;
        public string Industry { get; set; }= string.Empty;
        public string Website { get; set; }= string.Empty;
        public string Description { get; set; }= string.Empty;
        public string Ceo { get; set; }= string.Empty;
        public string Sector { get; set; }= string.Empty;
        public string Country { get; set; }= string.Empty;
        public string FullTimeEmployees { get; set; }= string.Empty;
        public string Phone { get; set; }= string.Empty;
        public string Address { get; set; }= string.Empty;
        public string City { get; set; }= string.Empty;
        public string State { get; set; }= string.Empty;
        public string Zip { get; set; }= string.Empty;
        public double? DcfDiff { get; set; }= null;
        public double? Dcf { get; set; }= null;
        public string Image { get; set; }= string.Empty;
        public string IpoDate { get; set; } = string.Empty;
        public bool DefaultImage { get; set; }
        public bool IsEtf { get; set; }
        public bool IsActivelyTrading { get; set; }
        public bool IsAdr { get; set; }
        public bool IsFund { get; set; }
    }
}