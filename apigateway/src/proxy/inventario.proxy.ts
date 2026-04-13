import { Injectable, HttpException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class InventarioProxy {
  private readonly baseUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.baseUrl = this.configService.get<string>('services.inventarioUrl')!;
  }

  async findAll(): Promise<any> {
    try {
      const { data } = await firstValueFrom(
        this.httpService.get(`${this.baseUrl}/inventario`),
      );
      return data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async findOne(id: number): Promise<any> {
    try {
      const { data } = await firstValueFrom(
        this.httpService.get(`${this.baseUrl}/inventario/${id}`),
      );
      return data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async findByProducto(productoId: number): Promise<any> {
    try {
      const { data } = await firstValueFrom(
        this.httpService.get(`${this.baseUrl}/inventario/producto/${productoId}`),
      );
      return data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async getResumenStock(productoId: number): Promise<any> {
    try {
      const { data } = await firstValueFrom(
        this.httpService.get(
          `${this.baseUrl}/inventario/producto/${productoId}/resumen`,
        ),
      );
      return data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async registrarMovimiento(dto: any): Promise<any> {
    try {
      const { data } = await firstValueFrom(
        this.httpService.post(`${this.baseUrl}/inventario`, dto),
      );
      return data;
    } catch (error) {
      this.handleError(error);
    }
  }

  private handleError(error: any) {
    throw new HttpException(
      error.response?.data?.message || 'Error en servicio de inventario',
      error.response?.status || 500,
    );
  }
}
