
namespace TransferMoney.API.Models.Domain
{
    public class Transactions
    {
        public int Id { get; set; }
        public decimal Amount { get; set; }
        public string CategoryCode { get; set; }
        public string Merchant { get; set; }
        public string MerchantLogo { get; set; }
        public DateTimeOffset TransactionDate { get; set; }
        public string TransactionType { get; set; }
    }
}
