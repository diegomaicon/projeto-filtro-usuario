import { Component, NgZone, OnInit, signal } from '@angular/core';
import { UserListMoke } from './data/user-list';
import { IUser } from './interfaces/user/user.interface';
import { IFilterOption } from './interfaces/filter-option.interface';
import { isWithinInterval, startOfDay, endOfDay } from 'date-fns';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss',
})
export class App implements OnInit {
  usersList: IUser[] = [];
  usersListFiltered: IUser[] = [];
  userSelected: IUser = {} as IUser;
  showDetatil: boolean = false;

  ngOnInit() {
    setTimeout(() => {
      this.usersList = UserListMoke;
      this.usersListFiltered = this.usersList;
    }, 1000);
  }
  onUserSelected(user: IUser) {
    this.userSelected = user;
    this.showDetatil = true;
  }

  onFilter(filterOptions: IFilterOption) {
    this.usersListFiltered = this.filterUsersList(filterOptions, this.usersList);
  }

  filterUsersList(filterOptions: IFilterOption, usersList: IUser[]): IUser[] {
    let filteredList: IUser[] = [];

    filteredList = this.filterUsersListByName(filterOptions.name, usersList);

    filteredList = this.filterUsersListByStatus(filterOptions.status, filteredList);

    filteredList = this.filterUsersListbyDataCadastro(
      filterOptions.startDate,
      filterOptions.endDate,
      filteredList
    );

    return filteredList;
  }

  filterUsersListByName(name: string, usersList: IUser[]): IUser[] {
    const NAME_NOT_FOUND = name === '' || name === null || name === undefined;
    if (NAME_NOT_FOUND) {
      return usersList;
    }
    const filteredList = usersList.filter((user) =>
      user.nome.toLowerCase().includes(name.toLowerCase())
    );

    return filteredList;
  }

  filterUsersListByStatus(status: string, userList: IUser[]): IUser[] {
    const STATUS_ALL = status === 'T' || status === undefined;

    if (STATUS_ALL) {
      return userList;
    }
    const filteredList = userList.filter((user) => {
      const IS_ACTIVE = status === 'A';
      return user.ativo === IS_ACTIVE;
    });

    return filteredList;
  }

  filterUsersListbyDataCadastro(
    startDate: Date | undefined,
    endDate: Date | undefined,
    userList: IUser[]
  ): IUser[] {
    const DATE_NOT_SELECTED = startDate === undefined || endDate === undefined;

    if (DATE_NOT_SELECTED) {
      return userList;
    }

    const checkDataInInterval = (user: IUser) => {
      return isWithinInterval(new Date(user.dataCadastro), {
        start: startOfDay(startDate as Date),
        end: endOfDay(endDate as Date),
      });
    };

    const filteredList = userList.filter(checkDataInInterval);

    return filteredList;
  }
}
