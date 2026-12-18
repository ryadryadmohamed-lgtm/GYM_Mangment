import { Component, OnInit } from '@angular/core';
import { MembershipService } from '../service/membership.service';
import { Membership } from '../models/membership.model';

@Component({
  selector: 'app-membership',
  templateUrl: './membership.component.html',
})
export class MembershipComponent implements OnInit {

  listOfMemberships: Membership[] = [];
  allMemberships: Membership[] = [];
  memberIdFilter: number | null = null;
  searchText: string = '';
  form: Membership = this.emptyForm();
  editingId: number | null = null;
  errorMessage: string = '';

  constructor(private membershipService: MembershipService) {}

  ngOnInit(): void {
    this.getMembershipData();
  }

  get filteredListOfMemberships(): Membership[] {
    const text = this.searchText.toLowerCase();
    return this.listOfMemberships.filter((item) => Object.values(item).join(' ').toLowerCase().includes(text));
  }

  emptyForm(): Membership {
    return {
      membershipType: '',
      price: 0,
      startDate: '',
      endDate: '',
      status: 'ACTIVE',
      memberId: 0,
    };
  }

  getMembershipData() {
    this.membershipService.getMemberships().subscribe((data) => {
      this.allMemberships = data;
      this.listOfMemberships =
        this.memberIdFilter !== null
          ? data.filter((m) => Number(m.memberId) === Number(this.memberIdFilter))
          : data;
    });
  }

  filterByMemberId() {
    if (this.memberIdFilter === null) return;
    this.listOfMemberships = this.allMemberships.filter(
      (m) => Number(m.memberId) === Number(this.memberIdFilter)
    );
  }

  showAll() {
    this.memberIdFilter = null;
    this.listOfMemberships = [...this.allMemberships];
  }

  save() {
    this.errorMessage = '';
    const request = this.editingId !== null
      ? this.membershipService.updateMembership(this.editingId, this.form)
      : this.membershipService.createMembership(this.form);

    request.subscribe({
      next: () => {
        this.cancelEdit();
        this.getMembershipData();
      },
      error: () => (this.errorMessage = 'Could not save the membership'),
    });
  }

  startEdit(membership: Membership) {
    this.editingId = membership.id ?? null;
    this.form = { ...membership };
  }

  cancelEdit() {
    this.editingId = null;
    this.form = this.emptyForm();
  }

  deleteMembership(id: number) {
    if (!confirm('Are you sure you want to delete this membership?')) {
      return;
    }
    this.membershipService.deleteMembership(id).subscribe(() => {
      this.getMembershipData();
    });
  }
}