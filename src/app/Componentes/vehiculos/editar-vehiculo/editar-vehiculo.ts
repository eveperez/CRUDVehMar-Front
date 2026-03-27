import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Vehiculo } from '../../../Entidad/vehiculo';
import { Marca } from '../../../Entidad/marca';
import { Router } from '@angular/router';
import { Servidor } from '../../../Servidor/servidor';
import Swal from 'sweetalert2';
import { HttpResponse } from '@angular/common/http';

@Component({
  selector: 'app-editar-vehiculo',
  imports: [FormsModule, CommonModule],
  templateUrl: './editar-vehiculo.html',
  styleUrl: './editar-vehiculo.css',
})
export class EditarVehiculo implements OnInit{

  vehiculo: Vehiculo = new Vehiculo();
  marcas: Marca[] = [];

  constructor(private router: Router, private service: Servidor) {}

  ngOnInit(): void {
     // Carga el vehiculo del localStorage
    const vehiculoGuardado = localStorage.getItem('vehiculo_key');
    if (vehiculoGuardado) {
      this.vehiculo = JSON.parse(vehiculoGuardado);
    }

    // Carga las marcas para el selector
    this.service.listarMarcas().subscribe((data) => {
      this.marcas = data;
    });
  }

  editar() {
    this.service.editarVehiculo(this.vehiculo).subscribe({
      next: (response: HttpResponse<any>) => {
        Swal.fire({
          title: 'Editado!',
          text: 'El vehiculo se edito con exito',
          icon: 'success',
          showConfirmButton: false,
          timer: 2000
        });
        this.router.navigate(['listar-vehiculos']);
      },
      error: (error) => {
        Swal.fire({
          title: 'Error',
          text: 'No se pudo editar el vehiculo',
          icon: 'error',
          confirmButtonText: 'Aceptar'
        });
      },
      complete: () => {
        console.log('Peticion de editar completada');
      }
    });
  }

  cancelar() {
    Swal.fire({
      title: 'Cancelado',
      text: 'Se ha cancelado la edicion',
      icon: 'warning',
    });
    this.router.navigate(['listar-vehiculos']);
  }
  
  compararMarca(m1: Marca, m2: Marca): boolean {
    return m1 && m2 ? m1.idMarca === m2.idMarca : m1 === m2;
  }
}
