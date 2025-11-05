using System.Net;
using api.Dtos.Stock;
using api.Interfaces;
using api.Mappers;
using Newtonsoft.Json;

namespace api.Service
{
    public class FMPService(HttpClient httpClient, IConfiguration config) : IFMPService
    {
        private  readonly HttpClient  _httpClient = httpClient;
        private readonly  IConfiguration  _config =  config;
        public async Task<Stock> FindStockBySymbolAsync(string symbol)
        {
             
          try
            { 
                var res  =  await  _httpClient.GetAsync($"https://financialmodelingprep.com/api/v3/profile/{symbol}?apikey={_config["FMPKey"]}");
            
                if(res.StatusCode == HttpStatusCode.OK)
                {
                        var content = await res.Content.ReadAsStringAsync();

                        var stocks =  JsonConvert.DeserializeObject<FMPStockDto[]>(content, new JsonSerializerSettings {NullValueHandling = NullValueHandling.Ignore})!;      
                        return stocks[0].FormatFMPToStock();          
                }
                return null;
            } 
            catch (Exception e)
            {
                Console.WriteLine(e);
                return null;
            }
        }
    }
}