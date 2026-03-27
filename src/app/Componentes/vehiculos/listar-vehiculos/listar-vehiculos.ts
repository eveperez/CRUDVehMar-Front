import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Vehiculo } from '../../../Entidad/vehiculo';
import { Router } from '@angular/router';
import { Servidor } from '../../../Servidor/servidor';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-listar-vehiculos',
  imports: [FormsModule, CommonModule],
  templateUrl: './listar-vehiculos.html',
  styleUrl: './listar-vehiculos.css',
})
export class ListarVehiculos implements OnInit {

  vehiculo: Vehiculo = new Vehiculo();
  vehiculos: Vehiculo[] = [];
  color: string = '';

  constructor(private router: Router, private service: Servidor) {}

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.service.listarVehiculos().subscribe({
      next: (data) => {
        this.vehiculos = data;
      },
      error: (error) => {
        console.error(error);
        Swal.fire({
          title: 'Opps..',
          text: 'No se pudieron cargar los vehiculos',
          icon: 'error',
          confirmButtonText: 'Aceptar',
        });
      }
    });
  }

  editar(vehiculo_x: Vehiculo) {
    Swal.fire({
      title: 'Datos cargados',
      text: 'Los datos del vehiculo se han cargado correctamente',
      icon: 'success',
      showConfirmButton: false,
      timer: 2000,
    }).then(() => {
      localStorage.setItem('vehiculo_key', JSON.stringify(vehiculo_x));
      this.router.navigate(['editar-vehiculo']);
    });
  }

  eliminar(vehiculo: Vehiculo) {
    Swal.fire({
      title: '¿Estas seguro?',
      text: 'No podras revertir la eliminacion!',
      icon: 'warning',
      showCancelButton: true,
      cancelButtonColor: '#d33',
      confirmButtonColor: '#329a2f',
      confirmButtonText: 'Si, eliminar!',
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.eliminarVehiculo(vehiculo.id).subscribe({
          next: () => {
            Swal.fire({
              title: 'Eliminado!',
              text: 'El vehiculo se ha eliminado con exito!',
              icon: 'success',
              showConfirmButton: false,
              timer: 2000,
            });
            this.listar();
          },
          error: () => {
            Swal.fire('Error', 'No se pudo eliminar el registro', 'error');
          }
        });
      }
    });
  }

  
  buscarVehiculoPorColor(color: string) {
    if (color.trim() === '') {
        this.listar();
    } else {
        this.service.buscarVehiculoPorColor(color).subscribe({
            next: (data) => {
                this.vehiculos = data;
            },
            error: (error) => {
                if (error.status === 404) {
                    // Si no encuentra vehiculos de ese color limpia la tabla
                    this.vehiculos = [];
                }
            }
        });
    }
  }


}
