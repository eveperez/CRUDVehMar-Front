import { Routes } from '@angular/router';
import { ListarMarcas } from './Componentes/marcas/listar-marcas/listar-marcas';
import { GuardarMarca } from './Componentes/marcas/guardar-marca/guardar-marca';
import { EditarMarca } from './Componentes/marcas/editar-marca/editar-marca';
import { ListarVehiculos } from './Componentes/vehiculos/listar-vehiculos/listar-vehiculos';
import { GuardarVehiculo } from './Componentes/vehiculos/guardar-vehiculo/guardar-vehiculo';
import { EditarVehiculo } from './Componentes/vehiculos/editar-vehiculo/editar-vehiculo';


export const routes: Routes = [

    {
        path: 'listar-marcas',
        component: ListarMarcas,
    },
    {
        path: 'guardar-marca',
        component: GuardarMarca,

    },
    {
        path: 'editar-marca',
        component: EditarMarca,
    },
    {
        path: 'listar-vehiculos',
        component: ListarVehiculos,
    },
    {
        path: 'guardar-vehiculo',
        component: GuardarVehiculo,
    },
    {
        path: 'editar-vehiculo',
        component: EditarVehiculo,
    }
];
