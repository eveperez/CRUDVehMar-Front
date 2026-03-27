import { Component, signal } from '@angular/core';
import { Route, Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('CRUDVehMar');

  constructor(private router: Router) {}

  listarMarcas() {
    this.router.navigate(['listar-marcas']);
  }
  guardarMarca() {
    this.router.navigate(['guardar-marca']);
  }

  listarVehiculos() {
    this.router.navigate(['listar-vehiculos']);
  }

  guardarVehiculo() {
    this.router.navigate(['guardar-vehiculo']);
  }

}
