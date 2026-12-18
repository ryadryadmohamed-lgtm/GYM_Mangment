import { Component, OnInit } from '@angular/core';
import { MemberService } from '../service/member.service';
import { Member } from '../models/member.model';

@Component({
  selector: 'app-member',
  templateUrl: './member.component.html',
})
export class MemberComponent implements OnInit {

  listOfMembers: Member[] = [];
  searchText: string = '';
  form: Member = this.emptyForm();
  editingId: number | null = null;
  errorMessage: string = '';

  // optional filter: show only the members of one trainer (paged endpoint)
  trainerFilter: number | null = null;
  pageNumber: number = 0;
  pageSize: number = 6;
  totalPages: number = 0;

  constructor(private memberService: MemberService) {}

  ngOnInit(): void {
    this.getMemberData();
  }

  // list shown in the table (filtered by the search box)
  get filteredListOfMembers(): Member[] {
    const text = this.searchText.toLowerCase();
    return this.listOfMembers.filter((item) => Object.values(item).join(' ').toLowerCase().includes(text));
  }

  emptyForm(): Member {
    return { phone: '', address: '', dateOfBirth: '', userId: 0, trainerId: null };
  }

  getMemberData() {
    if (this.trainerFilter !== null) {
      this.memberService
        .getTrainerMembers(this.trainerFilter, this.pageNumber, this.pageSize)
        .subscribe((page) => {
          this.listOfMembers = page.content;
          this.totalPages = page.totalPages;
        });
    } else {
      this.memberService.getMembers().subscribe((data) => {
        this.listOfMembers = data;
        this.totalPages = 0;
      });
    }
  }

  applyFilter() {
    this.pageNumber = 0;
    this.getMemberData();
  }

  clearFilter() {
    this.trainerFilter = null;
    this.pageNumber = 0;
    this.getMemberData();
  }

  previousPage() {
    if (this.pageNumber > 0) {
      this.pageNumber--;
      this.getMemberData();
    }
  }

  nextPage() {
    if (this.pageNumber + 1 < this.totalPages) {
      this.pageNumber++;
      this.getMemberData();
    }
  }

  save() {
    this.errorMessage = '';
    const request = this.editingId !== null
      ? this.memberService.updateMember(this.editingId, this.form)
      : this.memberService.createMember(this.form);

    request.subscribe({
      next: () => {
        this.cancelEdit();
        this.getMemberData();
      },
      error: () => (this.errorMessage = 'Could not save the member'),
    });
  }

  startEdit(member: Member) {
    this.editingId = member.id ?? null;
    this.form = { ...member };
  }

  cancelEdit() {
    this.editingId = null;
    this.form = this.emptyForm();
  }

  deleteMember(id: number) {
    if (!confirm('Are you sure you want to delete this member?')) {
      return;
    }
    this.memberService.deleteMember(id).subscribe(() => {
      this.getMemberData();
    });
  }
}