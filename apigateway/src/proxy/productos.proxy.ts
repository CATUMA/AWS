import { Injectable, HttpException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ProductosProxy {
  private readonly baseUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.baseUrl = this.configService.get<string>('services.productosUrl')!;
  }

  async findAll(): Promise<any> {
    try {
      const { data } = await firstValueFrom(
        this.httpService.get(`${this.baseUrl}/productos`),
      );
      return data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async findOne(id: number): Promise<any> {
    try {
      const { data } = await firstValueFrom(
        this.httpService.get(`${this.baseUrl}/productos/${id}`),
      );
      return data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async create(dto: any): Promise<any> {
    try {
      const { data } = await firstValueFrom(
        this.httpService.post(`${this.baseUrl}/productos`, dto),
      );
      return data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async update(id: number, dto: any): Promise<any> {
    try {
      const { data } = await firstValueFrom(
        this.httpService.patch(`${this.baseUrl}/productos/${id}`, dto),
      );
      return data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async remove(id: number): Promise<any> {
    try {
      const { data } = await firstValueFrom(
        this.httpService.delete(`${this.baseUrl}/productos/${id}`),
      );
      return data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async updateStock(id: number, cantidad: number): Promise<any> {
    try {
      const { data } = await firstValueFrom(
        this.httpService.patch(`${this.baseUrl}/productos/${id}/stock`, {
          cantidad,
        }),
      );
      return data;
    } catch (error) {
      this.handleError(error);
    }
  }

  private handleError(error: any) {
    throw new HttpException(
      error.response?.data?.message || 'Error en servicio de productos',
      error.response?.status || 500,
    );
  }
}
