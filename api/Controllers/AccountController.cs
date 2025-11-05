using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using api.Dtos;
using api.Dtos.Account;
using api.Interfaces;
using api.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace api.Controllers
{
    [ApiController]
    [Route("api/account")]
    public class AccountController(UserManager<User>  userManager, ITokenService tokenService,SignInManager<User> signInManager) : ControllerBase
    {   
         private  readonly  UserManager<User> _userManager = userManager;
          private  readonly  ITokenService _tokenService = tokenService;
           private  readonly  SignInManager<User> _signInManager = signInManager;


        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDto loginDto)
        {
            if(!ModelState.IsValid)
                return BadRequest(ModelState);

            var user = await _userManager.Users.FirstOrDefaultAsync(u => u.UserName == loginDto.UserName.ToLower());

            if(user == null) return Unauthorized("Invalid username");

            var  signedIn = await _signInManager.CheckPasswordSignInAsync(user, loginDto.Password, false);

            if(!signedIn.Succeeded ) return Unauthorized("Invalid username or password");
            
            return Ok(
                new NewUserDto
                {
                    UserName = user.UserName!,
                    Email = user.Email!,
                    Token  = _tokenService.CreateToken(user)
                }
            );
            
            
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterDto registerDto)
        {
            try
            {
                if(!ModelState.IsValid)
                    return BadRequest(ModelState);
                
                var user = new User
                {
                    UserName = registerDto.UserName,
                    Email = registerDto.Email
                };
                
                var newUser = await _userManager.CreateAsync(user, registerDto.Password);

                if(newUser.Succeeded)
                {
                    var roleResult = await _userManager.AddToRoleAsync(user, "User");
                    if(roleResult.Succeeded)
                        return Ok(
                            new NewUserDto
                            {
                            UserName = user.UserName,
                            Email = user.Email,
                            Token = _tokenService.CreateToken(user)
                            });
                    else 
                        return StatusCode(500, roleResult.Errors);
                } 
                else 
                    return StatusCode(500, newUser.Errors);
            } catch(Exception ex)
            {
                return StatusCode(500, ex);
            }

        }
    }
}