import { Component } from '@angular/core';
import { StudentService } from 'src/app/services/student.service';

@Component({
  selector: 'app-add-student',
  templateUrl: './add-student.component.html',
  styleUrls: ['./add-student.component.css']
})
export class AddStudentComponent {
  constructor(private studentService: StudentService) { }

  student = {
    name: '',
    email: ''
  };

  addStudent() {
    this.studentService.addStudent(this.student).subscribe((res) => {
      if (res) {
        this.student.email='';
        this.student.name='';
        this.showToast('Student added successfully');
      } else {
        this.showToast('Failed to add student');
      }
    });

  }

  showToast(message: string, duration: number = 3000) {
    const toast = document.getElementById("toast") as HTMLDivElement;
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, duration);
  }

}
