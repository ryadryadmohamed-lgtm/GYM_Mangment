import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../environments/environment";
import { Membership } from "../models/membership.model";

@Injectable({
  providedIn: "root",
})
export class MembershipService {
  constructor(private http: HttpClient) {}
  apiUrl: string = `${environment.apiUrl}/memberships`;

  getMemberships() {
    return this.http.get<Membership[]>(`${this.apiUrl}/get-all-memberships`);
  }

  createMembership(membership: Membership) {
    return this.http.post<Membership>(this.apiUrl, membership);
  }

  updateMembership(id: number, membership: Membership) {
    return this.http.put<Membership>(`${this.apiUrl}/update/${id}`, membership);
  }

  deleteMembership(id: number) {
    return this.http.delete(`${this.apiUrl}/delete/${id}`);
  }
}
