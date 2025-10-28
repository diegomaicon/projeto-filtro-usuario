import { Component, EventEmitter, Output } from '@angular/core';
import { IFilterOption } from '../../interfaces/filter-option.interface';

@Component({
  selector: 'app-user-filter',
  standalone: false,
  templateUrl: './user-filter.html',
  styleUrl: './user-filter.scss',
})
export class UserFilter {
  statusList = [
    {
      value: 'A',
      description: 'Ativo',
    },
    {
      value: 'I',
      description: 'Inativo',
    },
    {
      value: 'T',
      description: 'Todos',
    },
  ];

  filterOptions: IFilterOption = {
    name: '',
    startDate: undefined,
    endDate: undefined,
    status: 'T',
  };

  @Output('onFilter') onFilterEmitt = new EventEmitter<IFilterOption>();

  onFilter() {
    this.onFilterEmitt.emit(this.filterOptions);
  }
}
