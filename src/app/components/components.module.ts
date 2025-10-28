import { NgModule } from '@angular/core';
import { AngularMaterialModule } from '../angular-material/angular-material.module';
import { UserDetails } from './user-details/user-details';
import { UserFilter } from './user-filter/user-filter';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserList } from './user-list/user-list';
import { PipesModule } from '../pipes/pipes.module';

@NgModule({
  declarations: [UserDetails, UserFilter, UserList],
  imports: [FormsModule, CommonModule, AngularMaterialModule, PipesModule],
  exports: [UserDetails, UserFilter, UserList],
})
export class ComponentsModule {}
