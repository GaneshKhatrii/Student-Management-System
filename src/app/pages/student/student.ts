import { Component } from '@angular/core';

@Component({
  selector: 'app-student',
  imports: [],
  templateUrl: './student.html',
  styleUrl: './student.scss',
})
export class Student {
  studentName: string = 'Ganesh';
  studentAge: number = 29;
  studentCourse: string = 'Javascript';
  firstName: string = 'Suresh';
  lastName: string = 'Kumar';
}
