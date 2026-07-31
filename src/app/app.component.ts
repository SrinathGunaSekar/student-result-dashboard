import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  students = [
    { name: 'Rahul', marks: 95, attendance: 92 },
    { name: 'Priya', marks: 81, attendance: 88 },
    { name: 'Ajay', marks: 32, attendance: 75 },
    { name: 'Sneha', marks: 76, attendance: 90 },
    { name: 'Karan', marks: 58, attendance: 82 }
  ];

  displayedStudents = [...this.students];

  topper = this.students[0];

  constructor() {
    this.showTopper();
  }

  getGrade(mark: number): string {

    if (mark >= 90) return 'A+';
    if (mark >= 80) return 'A';
    if (mark >= 70) return 'B';
    if (mark >= 60) return 'C';
    if (mark >= 50) return 'D';

    return 'F';
  }

  getStatus(mark: number): string {
    return mark >= 50 ? 'PASS' : 'FAIL';
  }

  filterPassStudents() {
    this.displayedStudents =
      this.students.filter(student => student.marks >= 50);
  }

  sortByMarks() {

    this.displayedStudents =
      [...this.displayedStudents]
      .sort((a, b) => b.marks - a.marks);

  }

  hideFailedStudents() {

    this.displayedStudents =
      this.displayedStudents.filter(student => student.marks >= 50);

  }

  showAllStudents() {
    this.displayedStudents = [...this.students];
  }

  showTopper() {

    this.topper =
      this.students.reduce((top, student) =>
        student.marks > top.marks ? student : top
      );

  }

}
