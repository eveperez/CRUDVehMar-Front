import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Marca } from '../../../Entidad/marca';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { Servidor } from '../../../Servidor/servidor';

@Component({
  selector: 'app-listar-marcas',
  imports: [FormsModule, CommonModule],
  templateUrl: './listar-marcas.html',
  styleUrl: './listar-marcas.css',
})
export class ListarMarcas implements OnInit{

  marca: Marca = new Marca();
  marcas: Marca[] = [];
  nombre: string = '';

  constructor(private router: Router, private service: Servidor) {}

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.service.listarMarcas().subscribe({
      next: (data) => {
        this.marcas = data;
      },
      error: (error) => {
        console.error(error);
        Swal.fire({
          title: 'Opps..',
          text: 'No se pudieron cargar las marcas',
          icon: 'error',
          confirmButtonText: 'Aceptar',
        });
      },
      complete: () => {
        console.log('La peticion de listar ha finalizado');
      }
    });
  }


  editar(marca: Marca) {
    Swal.fire({
      title: 'Datos cargados',
      text: 'Los datos de la marca se han cargado correctamente',
      icon: 'success',
      showConfirmButton: false,
      timer: 2000,
    }).then(() => {
      localStorage.setItem('marca_key', JSON.stringify(marca));
      this.router.navigate(['editar-marca']);
    });
  }

  eliminar(marca: Marca) {
    Swal.fire({
      title: '¿Estas seguro?',
      text: 'No podras revertir esta eliminacion',
      icon: 'warning',
      showCancelButton: true,
      cancelButtonColor: '#d33',
      confirmButtonColor: '#2e8741',
      confirmButtonText: 'Si, eliminar',
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.eliminarMarca(marca.idMarca).subscribe({
          next: () => {
            Swal.fire({
              title: '¡Eliminado!',
              text: 'La marca ha sido eliminada correctamente',
              icon: 'success',
              showConfirmButton: false,
              timer: 2000
            });
            this.listar();
          },
          error: () => {
            Swal.fire('Error', 'No se pudo eliminar la marca', 'error');
          }
        });
      }
    });
  }

  marcaBuscada: Marca = new Marca();

  buscarMarcaPorNombre(nombre: string) {
    if (nombre.trim() === '') {
      this.marcaBuscada.idMarca = 0;
    } else {
      this.service.buscarMarcaPorNombre(nombre).subscribe((data) => {
        this.marcaBuscada = data;
      });
    }
  }
}