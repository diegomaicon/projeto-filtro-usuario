import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'pStatus',
  standalone: false,
})
export class StatusPipe implements PipeTransform {
  transform(status: boolean): string {
    const INVALIDE_STATUS = status === null || status === undefined;

    if (INVALIDE_STATUS) {
      return 'Status inválido';
    }

    return status ? 'Ativo' : 'Inativo';
  }
}
