import { Routes } from '@angular/router';
import { ConferenceList } from './conference-list/conference-list';
import { ConfDetails } from './conf-details/conf-details';

export const confRoutes: Routes = [
  {path: 'list', loadChildren:()=> import('./conference-list/conference-list').then(m=>m.ConferenceList)},
  {path:':id', loadChildren:()=> import('./conf-details/conf-details').then(m=>m.ConfDetails)},

]
