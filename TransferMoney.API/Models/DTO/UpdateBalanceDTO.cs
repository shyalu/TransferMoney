using Microsoft.AspNetCore.Mvc;

namespace TransferMoney.API.Models.DTO
{
    public class UpdateBalanceDTO
    {
        public decimal newBalance { get; set; }
    }
}
