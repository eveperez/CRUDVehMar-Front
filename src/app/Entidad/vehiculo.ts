import { Marca } from "./marca";

export class Vehiculo {
    id!: number;
    modelo!: string;
    anio!: number;
    precio!: number;
    color!: string;
    marca!: Marca;

}
