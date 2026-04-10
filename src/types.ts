export interface Student {
  id: string;
  name: string;
  age: number;
  course: string;
  email: string;
  createdAt: number;
}

export type StudentFormData = Omit<Student, 'id' | 'createdAt'>;
