import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { UserComponent } from './users/user.component';
import { TrainerComponent } from './trainers/trainer.component';
import { MemberComponent } from './members/member.component';
import { MembershipComponent } from './memberships/membership.component';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'users', component: UserComponent, canActivate: [AuthGuard], data: { roles: ['ADMIN'] } },
  { path: 'trainers', component: TrainerComponent, canActivate: [AuthGuard], data: { roles: ['ADMIN', 'TRAINER', 'MEMBER'] } },
  { path: 'members', component: MemberComponent, canActivate: [AuthGuard], data: { roles: ['ADMIN', 'TRAINER'] } },
  { path: 'memberships', component: MembershipComponent, canActivate: [AuthGuard], data: { roles: ['ADMIN', 'TRAINER', 'MEMBER'] } },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {

}
