import { Component, Input } from '@angular/core';
import { IUser } from '../../interfaces/user/user.interface';

@Component({
  selector: 'app-user-details',
  standalone: false,
  templateUrl: './user-details.html',
  styleUrl: './user-details.scss',
})
export class UserDetails {
  @Input({ required: true }) user: IUser = {} as IUser;

  onSelectPerson(user: IUser) {
    this.user = user;
  }
}
