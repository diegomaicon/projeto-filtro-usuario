import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { IUser } from '../../interfaces/user/user.interface';
import { MatSort } from '@angular/material/sort';

@Component({
  selector: 'app-user-list',
  standalone: false,
  templateUrl: './user-list.html',
  styleUrl: './user-list.scss',
})
export class UserList implements AfterViewInit {
  @Input({ required: true }) usersList: IUser[] = [];

  displayedColumns: string[] = ['name', 'date', 'status'];
  dataSource = new MatTableDataSource<IUser>(this.usersList);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['usersList'] && this.usersList) {
      this.dataSource.data = this.usersList;
    }
  }

  @Output('userSelected')
  onUserSelectedEmitt = new EventEmitter<IUser>();

  onUsersSelected(user: IUser) {
    this.onUserSelectedEmitt.emit(user);
  }
}
