// src/ratings/ratings.controller.ts
import { Controller, Get, Post, Put, Body, UseGuards, Request } from '@nestjs/common';
import { RatingsService } from './ratings.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';
import { IsString, IsInt, Min, Max } from 'class-validator';

class CreateRatingDto {
  @IsString()
  storeId: string;

  @IsInt()
  @Min(1)
  @Max(5)
  rating: number;
}

class UpdateRatingDto {
  @IsString()
  storeId: string;

  @IsInt()
  @Min(1)
  @Max(5)
  rating: number;
}

@Controller('ratings')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.USER)
export class RatingsController {
  constructor(private readonly ratingsService: RatingsService) {}

  @Post()
  create(@Request() req, @Body() createRatingDto: CreateRatingDto) {
    return this.ratingsService.create(req.user.userId, createRatingDto);
  }

  @Put()
  update(@Request() req, @Body() updateRatingDto: UpdateRatingDto) {
    return this.ratingsService.update(req.user.userId, updateRatingDto);
  }

  @Get('my-ratings')
  findMyRatings(@Request() req) {
    return this.ratingsService.findUserRatings(req.user.userId);
  }
}