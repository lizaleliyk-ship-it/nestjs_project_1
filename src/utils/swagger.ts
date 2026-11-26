import {DocumentBuilder, SwaggerModule} from '@nestjs/swagger';
import {INestApplication} from '@nestjs/common';

const swaggerConfig = new DocumentBuilder()
.setTitle('Insurance API')
.setDescription('Backend API from insurance project')
.setVersion('1.0')
.build();

export const createSwaggerDocument = (app: any) => 
    SwaggerModule.createDocument(app, swaggerConfig);