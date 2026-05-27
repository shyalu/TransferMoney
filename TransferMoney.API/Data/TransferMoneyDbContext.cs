using Microsoft.EntityFrameworkCore;
using TransferMoney.API.Models.Domain;

namespace TransferMoney.API.Data
{
    public class TransferMoneyDbContext: DbContext
    {
        public TransferMoneyDbContext(DbContextOptions<TransferMoneyDbContext> dbContextOptions): base(dbContextOptions) { 
            
        }

        public DbSet<Transactions> Transactions { get; set; }
        public DbSet<UserAccount> UserAccounts { get; set; }
    }
}
