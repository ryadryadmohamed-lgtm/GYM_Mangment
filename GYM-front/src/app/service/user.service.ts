import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../environments/environment";
import { User } from "../models/user.model";

@Injectable({
  providedIn: "root",
})
export class UserService {
  constructor(private http: HttpClient) {}
  apiUrl: string = `${environment.apiUrl}/users`;

  getUsers() {
    return this.http.get<User[]>(`${this.apiUrl}/get-all-users`);
  }

  createUser(user: User) {
    return this.http.post<User>(`${this.apiUrl}/create`, user);
  }

  updateUser(id: number, user: User) {
    return this.http.put<User>(`${this.apiUrl}/update-user-by-id/${id}`, user);
  }

  deleteUser(id: number) {
    return this.http.delete(`${this.apiUrl}/delete/${id}`);
  }
}
