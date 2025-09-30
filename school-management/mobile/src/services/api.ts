import { Teacher, Student, TeacherWithStudents } from '../../../shared/types';

const API_BASE_URL = 'http://localhost:3001';

export const apiService = {
  async getTeachers(): Promise<Teacher[]> {
    const response = await fetch(`${API_BASE_URL}/teachers`);
    return response.json();
  },

  async getStudents(): Promise<Student[]> {
    const response = await fetch(`${API_BASE_URL}/students`);
    return response.json();
  },

  async getTeachersWithStudents(): Promise<TeacherWithStudents[]> {
    const [teachers, students] = await Promise.all([
      this.getTeachers(),
      this.getStudents()
    ]);

    return teachers.map(teacher => ({
      ...teacher,
      students: students.filter(student => student.teacherId === teacher.id)
    }));
  },

  async getStudentsByTeacher(teacherId: number): Promise<Student[]> {
    const students = await this.getStudents();
    return students.filter(student => student.teacherId === teacherId);
  }
};