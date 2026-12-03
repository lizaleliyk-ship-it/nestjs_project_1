import { INSURANCE_TYPES } from '../../enums/insurance.enum.js';
import {Min, Validate} from 'class-validator'
import {CoverageValidation} from '../../validation/coverage.validation.js'
import {DatesValidator} from '../../validation/dates.validation.js'
import { Type } from 'class-transformer';

// Создание страховки в DB
export class PoliciesSaveDto {
  type: INSURANCE_TYPES;
  @Min(1)
  holderId: number;
  @Min(1)
  agentId: number;
  @Validate(CoverageValidation,{
  message: "Coverage should be equal or greater than 1000 for Liability insurance and greater than 1500 for Casco"
  })
  coverage: number;
  @Validate(DatesValidator,{
    message:"Issue date should not be later than the current date. Max insurance period is 5 years. Expiration date should not be earlier than the issue date "
  })
  @Type((): DateConstructor => Date)
  issuedAt: Date;
  @Type((): DateConstructor => Date)
  expiresAt: Date;
}

