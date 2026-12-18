import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../environments/environment";
import { Trainer } from "../models/trainer.model";

@Injectable({
  providedIn: "root",
})
export class TrainerService {
  constructor(private http: HttpClient) {}
  apiUrl: string = `${environment.apiUrl}/trainers`;

  getTrainers() {
    return this.http.get<Trainer[]>(`${this.apiUrl}/get-all-trainers`);
  }

  createTrainer(trainer: Trainer) {
    return this.http.post<Trainer>(`${this.apiUrl}/create`, trainer);
  }

  updateTrainer(id: number, trainer: Trainer) {
    return this.http.put<Trainer>(`${this.apiUrl}/update/${id}`, trainer);
  }

  deleteTrainer(id: number) {
    return this.http.delete(`${this.apiUrl}/delete/${id}`);
  }
}
