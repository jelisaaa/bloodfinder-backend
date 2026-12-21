import { Body, Controller, HttpCode,HttpStatus, Post } from "@nestjs/common";
import { UsersService } from "./users.service.js";
import { CreateUserDto } from "./dto/create-user.dto.js";

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  async register(@Body() dto: CreateUserDto){
    const user = await this.usersService.register(dto);
    return {message: 'Registration successful', data:user};
  }
}