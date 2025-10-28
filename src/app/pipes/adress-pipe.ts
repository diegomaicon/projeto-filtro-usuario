import { Pipe, PipeTransform } from '@angular/core';
import { IAdress } from '../interfaces/user/adress.interface';

@Pipe({
  name: 'pAdress',
  standalone: false,
})
export class AdressPipe implements PipeTransform {
  transform(adress: IAdress): string {
    const INVALID_ADRESS =
      !adress ||
      !adress.rua ||
      !adress.cidade ||
      !adress.estado ||
      adress.numero === undefined ||
      adress.numero === null;

    if (INVALID_ADRESS) {
      return 'Endereço inválido';
    }

    return `${adress.rua}, ${adress.numero} - ${adress.cidade}/${adress.estado}`;
  }
}
