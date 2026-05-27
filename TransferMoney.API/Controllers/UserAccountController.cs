using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System;
using TransferMoney.API.Data;
using TransferMoney.API.Models.Domain;
using TransferMoney.API.Models.DTO;

namespace TransferMoney.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserAccountController : ControllerBase
    {
        private readonly TransferMoneyDbContext _dbContext;

        public UserAccountController(TransferMoneyDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        [HttpGet("{userId}")]
        public IActionResult GetUserDetails(int userId)
        {
            try
            {
                var _userAccount = _dbContext.UserAccounts.Find(userId);

                if (_userAccount == null)
                {
                    return NotFound("User not found");
                }

                return Ok(_userAccount);
            }
            catch (Exception ex) { 
                return BadRequest(ex.Message);
            }
        }

        [HttpPatch("{userId}")]
        public IActionResult UpdateUserBalance(int userId, [FromBody] UpdateBalanceDTO updateBalanceDto)
        {
            try
            {
                var user = _dbContext.UserAccounts.Find(userId);

                if (user == null)
                {
                    return NotFound("User not found");
                }


                user.Balance = updateBalanceDto.newBalance;

                _dbContext.SaveChanges();

                // return Ok("User balance updated successfully");
                return Ok(user);
            }
            catch (Exception ex) {
                return BadRequest(ex.Message);
            }    
        }
    }
}
