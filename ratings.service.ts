// src/ratings/ratings.service.ts
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rating } from './entities/rating.entity';
import { Store } from '../stores/entities/store.entity';

@Injectable()
export class RatingsService {
  constructor(
    @InjectRepository(Rating)
    private ratingsRepository: Repository<Rating>,
    @InjectRepository(Store)
    private storesRepository: Repository<Store>,
  ) {}

  async create(userId: string, createRatingDto: any) {
    const store = await this.storesRepository.findOne({ 
      where: { id: createRatingDto.storeId } 
    });
    
    if (!store) {
      throw new NotFoundException('Store not found');
    }

    if (createRatingDto.rating < 1 || createRatingDto.rating > 5) {
      throw new BadRequestException('Rating must be between 1 and 5');
    }

    // Check if user already rated this store
    const existingRating = await this.ratingsRepository.findOne({
      where: { userId, storeId: createRatingDto.storeId },
    });

    if (existingRating) {
      throw new BadRequestException('You have already rated this store. Use update to modify your rating.');
    }

    const rating = this.ratingsRepository.create({
      userId,
      storeId: createRatingDto.storeId,
      rating: createRatingDto.rating,
    });

    return this.ratingsRepository.save(rating);
  }

  async update(userId: string, updateRatingDto: any) {
    const rating = await this.ratingsRepository.findOne({
      where: { userId, storeId: updateRatingDto.storeId },
    });

    if (!rating) {
      throw new NotFoundException('Rating not found');
    }

    if (updateRatingDto.rating < 1 || updateRatingDto.rating > 5) {
      throw new BadRequestException('Rating must be between 1 and 5');
    }

    rating.rating = updateRatingDto.rating;
    return this.ratingsRepository.save(rating);
  }

  async findUserRatings(userId: string) {
    return this.ratingsRepository.find({
      where: { userId },
      relations: ['store'],
    });
  }
}