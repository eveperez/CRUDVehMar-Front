import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Marca } from '../Entidad/marca';
import { Observable } from 'rxjs';
import { Vehiculo } from '../Entidad/vehiculo';

@Injectable({
  providedIn: 'root',
})
export class Servidor {
  
  constructor(private http: HttpClient) { }

  urlMarcas = 'http://localhost:8005/Marcas/';
  urlVehiculos = 'http://localhost:8005/Vehiculos/';

  // MARCAS

  listarMarcas() {
    return this.http.get<Marca[]>(this.urlMarcas + 'listar');
  }

  guardarMarca(marca: Marca): Observable<HttpResponse<any>> {
    return this.http.post<any>(this.urlMarcas + 'guardar', marca, {
      observe: 'response',
      responseType: 'text' as 'json',
    });
  }

  editarMarca(marca: Marca): Observable<HttpResponse<any>> {
    return this.http.put<any>(this.urlMarcas + 'editar', marca, {
      observe: 'response',
      responseType: 'text' as 'json',
    });
  }

  eliminarMarca(id: number): Observable<HttpResponse<String>> {
    return this.http.delete<String>(this.urlMarcas + 'eliminar/' + id, {
      observe: 'response',
      responseType: 'text' as 'json',
    });
  }

  buscarMarcaPorNombre(nombre: string) {
    return this.http.get<Marca>(this.urlMarcas + 'buscar-nombre/' + nombre);
  }

  // VEHICULOS

  listarVehiculos() {
    return this.http.get<Vehiculo[]>(this.urlVehiculos + 'listar');
  }

  guardarVehiculo(vehiculo: Vehiculo): Observable<HttpResponse<any>> {
    return this.http.post<any>(this.urlVehiculos + 'guardar', vehiculo, {
      observe: 'response',
      responseType: 'text' as 'json',
    });
  }

  editarVehiculo(vehiculo: Vehiculo): Observable<HttpResponse<any>> {
    return this.http.put<any>(this.urlVehiculos + 'editar', vehiculo, {
      observe: 'response',
      responseType: 'text' as 'json',
    });
  }

  eliminarVehiculo(id: number): Observable<HttpResponse<String>> {
    return this.http.delete<String>(this.urlVehiculos + 'eliminar/' + id, {
      observe: 'response',
      responseType: 'text' as 'json',
    });
  }

  buscarVehiculoPorColor(color: string) {
    return this.http.get<Vehiculo[]>(this.urlVehiculos + 'buscar-color/' + color);
  }
  
}