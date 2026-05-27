namespace TransferMoney.API.Models.Domain
{
    public class UserAccount
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public string UserName { get; set; }
        public decimal Balance { get; set; }
    }
}
