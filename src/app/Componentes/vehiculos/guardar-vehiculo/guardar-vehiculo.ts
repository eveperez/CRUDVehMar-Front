import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Vehiculo } from '../../../Entidad/vehiculo';
import { Marca } from '../../../Entidad/marca';
import { Router } from '@angular/router';
import { Servidor } from '../../../Servidor/servidor';
import { HttpResponse } from '@angular/common/http';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-guardar-vehiculo',
  imports: [FormsModule, CommonModule],
  templateUrl: './guardar-vehiculo.html',
  styleUrl: './guardar-vehiculo.css',
})
export class GuardarVehiculo implements OnInit{

  vehiculo: Vehiculo = new Vehiculo();
  marcas: Marca[] = [];

  constructor(private router: Router, private service: Servidor){}

  ngOnInit(): void {
    this.service.listarMarcas().subscribe((data) => {
      this.marcas = data;
    })
  }

  guardar(){
    this.service.guardarVehiculo(this.vehiculo).subscribe({
      next: (response: HttpResponse<any>) =>{
        Swal.fire({
          title: 'Guardado!',
          text: 'El vehiculo se guardo con exito!',
          icon: 'success',
          showConfirmButton: false,
          timer: 2000
        });
        this.router.navigate(['listar-vehiculos']);
      },
      error: (error) => {
        Swal.fire({
          title: 'Error',
          text: error.error,
          icon: 'error',
          confirmButtonText: 'Aceptar'
        });
      },
      complete: () => {
        console.log('Petición de guardar completada');
      }
    });
  }

  cancelar() {
    Swal.fire({
      title: 'Cancelado',
      text: 'Se ha cancelado el registro',
      icon: 'warning',
    });
    this.router.navigate(['listar-vehiculos']);
  }

}
