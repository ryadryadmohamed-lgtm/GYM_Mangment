import { Component, OnInit } from '@angular/core';
import { TrainerService } from '../service/trainer.service';
import { AuthService } from '../service/auth.service';
import { Trainer } from '../models/trainer.model';

@Component({
  selector: 'app-trainer',
  templateUrl: './trainer.component.html',
})
export class TrainerComponent implements OnInit {

  listOfTrainers: Trainer[] = [];
  searchText: string = '';
  form: Trainer = this.emptyForm();
  editingId: number | null = null;
  errorMessage: string = '';

  // backend: GET /trainers/** is open to every role, everything else is ADMIN only
  canEdit: boolean = false;

  constructor(
    private trainerService: TrainerService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.canEdit = this.authService.hasRole('ADMIN');
    this.getTrainerData();
  }

  // list shown in the table (filtered by the search box)
  get filteredListOfTrainers(): Trainer[] {
    const text = this.searchText.toLowerCase();
    return this.listOfTrainers.filter((item) => Object.values(item).join(' ').toLowerCase().includes(text));
  }

  emptyForm(): Trainer {
    return { specialization: '', phone: '', userId: 0 };
  }

  getTrainerData() {
    this.trainerService.getTrainers().subscribe((data) => {
      this.listOfTrainers = data;
    });
  }

  save() {
    this.errorMessage = '';
    const request = this.editingId !== null
      ? this.trainerService.updateTrainer(this.editingId, this.form)
      : this.trainerService.createTrainer(this.form);

    request.subscribe({
      next: () => {
        this.cancelEdit();
        this.getTrainerData();
      },
      error: () => (this.errorMessage = 'Could not save the trainer'),
    });
  }

  startEdit(trainer: Trainer) {
    this.editingId = trainer.id ?? null;
    this.form = { ...trainer };
  }

  cancelEdit() {
    this.editingId = null;
    this.form = this.emptyForm();
  }

  deleteTrainer(id: number) {
    if (!confirm('Are you sure you want to delete this trainer?')) {
      return;
    }
    this.trainerService.deleteTrainer(id).subscribe(() => {
      this.getTrainerData();
    });
  }
}
