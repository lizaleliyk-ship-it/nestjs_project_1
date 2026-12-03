import {HttpException} from '@nestjs/common'

export class EntitySaveExeption extends HttpException {
    constructor(entityTitle: string, fieldTitle: string) {
        super(`${entityTitle} save error: ${fieldTitle} already exists`, 400)
    }
}
