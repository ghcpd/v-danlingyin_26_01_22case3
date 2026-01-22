export interface Lesson {
  id: string;
  title: string;
  completed: boolean;
}

export interface Course {
  id: string;
  title: string;
  totalLessons: number;
  lessons: Lesson[];
}
