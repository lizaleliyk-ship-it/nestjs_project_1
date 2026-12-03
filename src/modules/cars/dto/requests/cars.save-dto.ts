import { Matches, Length, Validate } from 'class-validator';
import {CarYearValidation} from '../../validation/car-year.validation.js'


export class CarsSaveDto {
  @Length(2,20)
  @Matches(/^[A-Za-z\-' ]+$/,{
    message:"Brand should contain at least one digit, one capital letter and one small letter"
  })
  brand: string;
  @Length(1,20)
  @Matches(/^[A-Za-z\-' ]+$/,{
    message:"Model should contain at least one digit, one capital letter and one small letter"
  })
  model: string;
  @Validate(CarYearValidation,{
    message: "Car year should be between 1990 and the current year"}
  )
  year: number;
  @Matches(/^[A-Z\d]{17}$/,{
    message: "VIN code length should be exactly 17 symbols and it should contain only capital letters and digits"
  })
  vin: string;
  @Length(3,20)
  @Matches(/^[A-Za-z\-' ]+$/,{
    message:"Color should contain at least one digit, one capital letter and one small letter"
  })
  color: string;
}