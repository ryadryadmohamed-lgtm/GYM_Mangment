export interface Membership {
  id?: number;
  membershipType: string;
  price: number;
  startDate: string; // yyyy-MM-dd
  endDate: string; // yyyy-MM-dd
  status: string;
  memberId: number;
}
