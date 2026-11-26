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
import PoliciesService from './policies.service.js';
import { PoliciesSaveDto } from './dto/requests/policies.save-dto.js';
import { PoliciesDto } from './dto/responses/policies.dto.js';


//https://localhost:3000/policies
@Controller('policies') 
class PoliciesController {
    constructor (private readonly service: PoliciesService) {}
    //создание
    @Post()
    @HttpCode(HttpStatus.CREATED)
    async createPoliciesRequest(@Body() savePoliciesDto: PoliciesSaveDto): Promise<PoliciesDto> {
        return await this.service.createPolicy(savePoliciesDto)
    }

    //получение всех активных
    @Get()
      async getAllActivePoliciesRequest(): Promise<PoliciesDto[]> {
        return await this.service.getAllActivePolicies();
      }

      //получение по id
      @Get(':id')
      @HttpCode(HttpStatus.OK)
      async getActivePoliciesByIdRequest(
        @Param('id', ParseIntPipe) id: number): Promise<PoliciesDto | null> {
        return await this.service.getActivePolicyById(id);
      }
    
      // Удалить по id
      @Delete(':id')
      @HttpCode(HttpStatus.NO_CONTENT)
      async deletePolicyByIdRequest(
        @Param('id', ParseIntPipe) id: number,
      ): Promise<void> {
        await this.service.deleteById(id);
      }
      
     // Восстановить по id
     @Put(':id/restore')
     @HttpCode(HttpStatus.NO_CONTENT)
     async restorePolicyByIdRequest(
     @Param('id', ParseIntPipe) id: number,
     ): Promise<void> {
     await this.service.restoreById(id);
     }

     //Добавить car для active  policy 
     @Put(':policyId/set-owner/:carId')
       @HttpCode(HttpStatus.NO_CONTENT)
       async setOwnerToActiveCarRequest(
         @Param('policyId', ParseIntPipe) policyId: number,
         @Param('carId', ParseIntPipe) carId: number,
       ): Promise<void> {
         await this.service.addActiveCarToActivePolicy(policyId, carId);
       }
      
    
}

export default PoliciesController;