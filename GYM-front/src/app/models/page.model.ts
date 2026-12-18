// Shape of Spring's Page<T> response (only the fields we use)
export interface Page<T> {
  content: T[];
  number: number;
  totalPages: number;
  totalElements: number;
}
