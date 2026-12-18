import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../environments/environment";
import { Member } from "../models/member.model";
import { Page } from "../models/page.model";

@Injectable({
  providedIn: "root",
})
export class MemberService {
  constructor(private http: HttpClient) {}
  apiUrl: string = `${environment.apiUrl}/members`;

  getMembers() {
    return this.http.get<Member[]>(`${this.apiUrl}/get-all-members`);
  }

  getTrainerMembers(trainerId: number, pageNumber: number, pageSize: number) {
    return this.http.get<Page<Member>>(
      `${this.apiUrl}/get-trainer-members/${trainerId}?pageNumber=${pageNumber}&pageSize=${pageSize}`
    );
  }

  createMember(member: Member) {
    return this.http.post<Member>(`${this.apiUrl}/create`, member);
  }

  updateMember(id: number, member: Member) {
    return this.http.put<Member>(`${this.apiUrl}/update/${id}`, member);
  }

  deleteMember(id: number) {
    return this.http.delete(`${this.apiUrl}/delete/${id}`);
  }
}
