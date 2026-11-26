import {
  Body,
  Controller,
  Get,
  Post,
  Put,
  Delete,
  HttpCode,
  HttpStatus,
  Param,
  ParseEnumPipe,
  ParseIntPipe,
} from '@nestjs/common';
import CarsService from './cars.service.js';
import { CarsSaveDto } from './dto/requests/cars.save-dto.js';
import { CarsDto } from './dto/responses/cars.dto.js';
import { CarsUpdateDto } from './dto/requests/cars.update-dto.js';

//https://localhost:3000/cars
@Controller('cars') 
class CarsController {
    constructor (private readonly service: CarsService) {}
    //создание
    @Post()
    @HttpCode(HttpStatus.CREATED)
    async createCarRequest(@Body() saveCarDto: CarsSaveDto): Promise<CarsDto> {
        return await this.service.createCar(saveCarDto)
    }

    //получение всех активных
    @Get()
      async getAllActiveCarsRequest(): Promise<CarsDto[]> {
        return await this.service.getAllActiveCars();
      }

      //получение по id
      @Get(':id')
      @HttpCode(HttpStatus.OK)
      async getActiveCarByIdRequest(
        @Param('id', ParseIntPipe) id: number): Promise<CarsDto | null> {
        return await this.service.getActiveCarById(id);
      }
    
      // Обновление существующей car
      @Put(':id')
      @HttpCode(HttpStatus.NO_CONTENT)
      // localhost:3000/users/12345
      async updateCarByIdRequest(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateCarDto: CarsUpdateDto,
      ): Promise<void> {
        await this.service.updateCar(id, updateCarDto);
      }
    
      // Удалить car по id
      @Delete(':id')
      @HttpCode(HttpStatus.NO_CONTENT)
      async deleteCarByIdRequest(
        @Param('id', ParseIntPipe) id: number,
      ): Promise<void> {
        await this.service.deleteById(id);
      }
      
     // Восстановить car по id
     @Put(':id/restore')
     @HttpCode(HttpStatus.NO_CONTENT)
     async restoreCarByIdRequest(
     @Param('id', ParseIntPipe) id: number,
     ): Promise<void> {
     await this.service.restoreById(id);
     }

     //Добавить owner для active car
     @Put(':carId/set-owner/:userId')
       @HttpCode(HttpStatus.NO_CONTENT)
       async setOwnerToActiveCarRequest(
         @Param('carId', ParseIntPipe) carId: number,
         @Param('userId', ParseIntPipe) userId: number,
       ): Promise<void> {
         await this.service.setActiveOwnerToActiveCar(carId, userId);
       }
      
    
}

export default CarsController;