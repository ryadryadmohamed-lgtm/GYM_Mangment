import { Component, OnInit } from '@angular/core';
import { UserService } from '../service/user.service';
import { User } from '../models/user.model';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
})
export class UserComponent implements OnInit {

  listOfUsers: User[] = [];
  searchText: string = '';
  form: User = this.emptyForm();
  editingId: number | null = null;
  errorMessage: string = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.getUserData();
  }

  get filteredListOfUsers(): User[] {
    const text = this.searchText.toLowerCase();
    return this.listOfUsers.filter((item) => [item.firstName, item.lastName, item.email, item.role].join(' ').toLowerCase().includes(text));
  }

  emptyForm(): User {
    return { firstName: '', lastName: '', email: '', password: '', role: '' };
  }

  getUserData() {
    this.userService.getUsers().subscribe((data) => {
      this.listOfUsers = data;
    });
  }

  save() {
    this.errorMessage = '';
    const request = this.editingId !== null
      ? this.userService.updateUser(this.editingId, this.form)
      : this.userService.createUser(this.form);

    request.subscribe({
      next: () => {
        this.cancelEdit();
        this.getUserData();
      },
      error: () => (this.errorMessage = 'Could not save the user'),
    });
  }

  startEdit(user: User) {
    this.editingId = user.id ?? null;
    this.form = { ...user };
  }

  cancelEdit() {
    this.editingId = null;
    this.form = this.emptyForm();
  }

  deleteUser(id: number) {
    if (!confirm('Are you sure you want to delete this user?')) {
      return;
    }
    this.userService.deleteUser(id).subscribe(() => {
      this.getUserData();
    });
  }
}
