import { IsEmail, IsEnum, IsNotEmpty, IsString, Matches, MinLength } from 'class-validator';
import { BloodGroup } from '../schemas/user.schema.js';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty({ message: 'Full name is required' })
  fullName!: string;

  @IsEmail({}, { message: 'Please provide a valid email address' })
  email!: string;

  @Matches(/^\+?[0-9]{7,15}$/, { message: 'Phone must be 7-15 digits' })
  phone!: string;

  @IsEnum(BloodGroup, { message: 'Blood group must be one of A+, A-, B+, B-, AB+, AB-, O+, O-' })
  bloodGroup!: BloodGroup;

  @IsString()
  @IsNotEmpty({ message: 'City is required' })
  city!: string;

  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters' })
  password!: string;
}