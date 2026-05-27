namespace TransferMoney.API.Models.DTO
{
    public class AddTransactionRequest
    {
        public string FromAccount { get; set; }
        public string ToAccount { get; set; }
        public decimal Amount { get; set; }
    }
}
