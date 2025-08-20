import { Routes } from '@angular/router';
import { Answer1Component } from './answer1-component/answer1-component';
import { Answer2Component } from './answer2-component/answer2-component';
import { Answer3Component } from './answer3-component/answer3-component';
import { Answer4Component } from './answer4-component/answer4-component';
import { EmpListComponent } from './emp-list-component';
import { EmpAddComponent } from './emp-add-component';
import { ParentComponent } from './answer8/parent.component';
import { Answer7Component } from './answer7-component/answer7-component';

export const routes: Routes = [
  { path: '', redirectTo: 'answer1', pathMatch: 'full' },
  { path: 'aanswer1', component: Answer1Component },
  { path: 'answer2', component: Answer2Component },
  { path: 'answer3', component: Answer3Component },
  { path: 'answer4', component: Answer4Component },
  { path: 'answer5', component: EmpListComponent },
  { path: 'answer6', component: EmpAddComponent },
  { path: 'answer7', component: Answer7Component },
  { path: 'answer8', component: ParentComponent },
];