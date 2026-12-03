import {Length, Matches} from 'class-validator'


export class CarsUpdateDto {
  @Length(3,20)
  @Matches(/^[A-Za-z\-' ]+$/,{
    message:"Color should contain at least one digit, one capital letter and one small letter"
  })
  newColor: string;
}