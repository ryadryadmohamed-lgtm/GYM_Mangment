import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, tap } from "rxjs";
import { environment } from "../../environments/environment";
import { CurrentUser } from "../models/current-user.model";

@Injectable({
  providedIn: "root",
})
export class AuthService {
  private credentials: string | null = null;
  private currentUser: CurrentUser | null = null;

  constructor(private http: HttpClient) {}

  
  login(username: string, password: string): Observable<CurrentUser> {
    const encoded = btoa(`${username}:${password}`);
    const headers = new HttpHeaders({ Authorization: "Basic " + encoded });

    return this.http
      .get<CurrentUser>(`${environment.apiUrl}/auth/me`, { headers })
      .pipe(
        tap((user) => {
          this.credentials = encoded;
          this.currentUser = user;
        })
      );
  }

  getCredentials(): string | null {
    return this.credentials;
  }

  getUser(): CurrentUser | null {
    return this.currentUser;
  }

  isLoggedIn(): boolean {
    return this.credentials !== null;
  }

  getRole(): string {
    return this.currentUser ? this.currentUser.role : "";
  }

  hasRole(...roles: string[]): boolean {
    return roles.includes(this.getRole());
  }

  homePath(): string {
    switch (this.getRole()) {
      case "ADMIN":
        return "/users";
      case "TRAINER":
        return "/members";
      case "MEMBER":
        return "/memberships";
      default:
        return "/login";
    }
  }

  logout(): void {
    this.credentials = null;
    this.currentUser = null;
  }
}
