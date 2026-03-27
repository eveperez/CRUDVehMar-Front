import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Marca } from '../../../Entidad/marca';
import { Router } from '@angular/router';
import { Servidor } from '../../../Servidor/servidor';
import { HttpResponse } from '@angular/common/http';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editar-marca',
  imports: [FormsModule],
  templateUrl: './editar-marca.html',
  styleUrl: './editar-marca.css',
})
export class EditarMarca implements OnInit{

  constructor(private router: Router, private service: Servidor) {}
  
  marca: Marca = new Marca();

  ngOnInit(): void {
    const marcaModificada = localStorage.getItem('marca_key');
    if (marcaModificada) {
      this.marca = JSON.parse(marcaModificada);
    }
  }

  editar() {
    this.service.editarMarca(this.marca).subscribe({
      next: (response: HttpResponse<any>) => {
        if (response.status === 200) {
          Swal.fire({
            title: 'Editado!',
            text: 'La marca se edito con exito!',
            icon: 'success',
            showConfirmButton: false,
            timer: 3000
          });
          this.router.navigate(['listar-marcas']);
        }else {
          Swal.fire({
            title: 'Error',
            text: 'No se pudo editar la marca',
            icon: 'error',
          });
        }
      },
    });
  }

  cancelar() {
    Swal.fire({
      title: 'cancelado',
      text: 'Se ha cancelado la edicion...',
      icon: 'warning',
    });
  }

}
