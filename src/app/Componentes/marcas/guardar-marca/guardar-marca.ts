import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Marca } from '../../../Entidad/marca';
import { Router } from '@angular/router';
import { Servidor } from '../../../Servidor/servidor';
import { HttpResponse } from '@angular/common/http';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-guardar-marca',
  imports: [FormsModule],
  templateUrl: './guardar-marca.html',
  styleUrl: './guardar-marca.css',
})
export class GuardarMarca {

  constructor(private router: Router, private service: Servidor) {}

  marca: Marca = new Marca();

  guardar() {
    this.service.guardarMarca(this.marca).subscribe({
      next: (response: HttpResponse<any>) => {
        Swal.fire({
          title: 'Guardado!',
          text: 'La marca se guardo con exito!',
          icon: 'success',
          showConfirmButton: false,
          timer: 2000
        });
        this.router.navigate(['listar-marcas']);
      },

      error: (error) => {
        if (error.status === 409) {
          Swal.fire({
            title: 'Error',
            text: JSON.stringify(error.error),
            icon: 'error',
            showConfirmButton: false,
            timer: 3000
          });
        }
      },
      complete: () => {
        console.log('La peticion de guardado completada');
      }
    })
  }

  cancelar() {
    Swal.fire({
      title: 'cancelado',
      text: 'Se ha cancelado el registro...',
      icon: 'warning',
    });
    this.router.navigate(['listar-marcas']);
  }

}
