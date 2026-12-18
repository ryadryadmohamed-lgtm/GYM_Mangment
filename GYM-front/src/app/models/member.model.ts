export interface Member {
  id?: number;
  phone: string;
  address: string;
  dateOfBirth: string; // yyyy-MM-dd
  userId: number;
  trainerId: number | null;
}
