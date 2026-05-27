using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Transactions;
using TransferMoney.API.Data;
using TransferMoney.API.Models.Domain;
using TransferMoney.API.Models.DTO;
using static Microsoft.EntityFrameworkCore.DbLoggerCategory.Database;

namespace TransferMoney.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TransactionController : ControllerBase
    {
        private readonly TransferMoneyDbContext _db;

        public TransactionController(TransferMoneyDbContext db)
        {
            _db = db;
        }

        // GET All Transactions list
        // GET: https://localhost:7065/api/Transaction
        [HttpGet]
        public IActionResult GetTransactionsList()
        {  
            try
            {
                var transactions = _db.Transactions.OrderByDescending(d => d.TransactionDate).ToList();
                return Ok(transactions);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
           
        }

        // POST Create New Transation
        //POST: https://localhost:7065/api/Transaction
        [HttpPost]
        public IActionResult TransferMoney([FromBody] AddTransactionRequest request)
        {
            try
            {
                var transaction = new Transactions();

                var _transactions = _db.Transactions.ToList();

                //Validate inputs
                if (request == null || string.IsNullOrWhiteSpace(request.FromAccount) || string.IsNullOrWhiteSpace(request.FromAccount) || string.IsNullOrWhiteSpace(request.ToAccount))
                {
                    return BadRequest("Invalid request");
                }

                var existingUser = _transactions.FirstOrDefault(x => x.Merchant == request.ToAccount);

                if(existingUser != null)
                {
                    transaction.CategoryCode = existingUser.CategoryCode;
                    transaction.MerchantLogo = existingUser.MerchantLogo;
                    transaction.TransactionType = existingUser.TransactionType;
                }
                else
                {
                    //get deatils to set CategoryCode, MerchantLogo and TransactionType as default for new user
                    var defaultTransactionDeatils = _transactions.Find(x => x.Id == 2);

                    transaction.CategoryCode = defaultTransactionDeatils.CategoryCode;
                    transaction.MerchantLogo = defaultTransactionDeatils.MerchantLogo;
                    transaction.TransactionType = defaultTransactionDeatils.TransactionType;
                }

                transaction.Amount = request.Amount;
                transaction.Merchant = request.ToAccount;
                transaction.TransactionDate = DateTime.Now;


                _db.Transactions.Add(transaction);
                 _db.SaveChanges();
                 return Ok(transaction);
            }
            catch (Exception ex) {
                return BadRequest(ex.Message);
            }    
        }

    }
}
