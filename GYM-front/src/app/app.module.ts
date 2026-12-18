import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { HTTP_INTERCEPTORS, HttpClientModule } from "@angular/common/http";
import { AuthInterceptor } from "./interceptors/auth.interceptor";
import { FormsModule } from "@angular/forms";
import { LoginComponent } from "./login/login.component";
import { UserComponent } from "./users/user.component";
import { TrainerComponent } from "./trainers/trainer.component";
import { MemberComponent } from "./members/member.component";
import { MembershipComponent } from "./memberships/membership.component";

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    UserComponent,
    TrainerComponent,
    MemberComponent,
    MembershipComponent,
  ],
  imports: [BrowserModule, FormsModule, AppRoutingModule, HttpClientModule],
  providers: [
    {
      useClass: AuthInterceptor,
      provide: HTTP_INTERCEPTORS,
      multi: true
    }
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
