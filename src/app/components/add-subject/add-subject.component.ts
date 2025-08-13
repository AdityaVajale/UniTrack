import { Component } from '@angular/core';
import { SubjectService } from 'src/app/services/subject.service';

@Component({
  selector: 'app-add-subject',
  templateUrl: './add-subject.component.html',
  styleUrls: ['./add-subject.component.css']
})
export class AddSubjectComponent {

  constructor(private subjectService: SubjectService) { }

  subject = {
    name: ''
  }

  addSubject() {
    this.subjectService.addSubject(this.subject).subscribe((res) => {
      if(res!=null){
        this.showToast("Subject Added Successfully !!");
        this.subject.name=''
      }else{
        this.showToast("Something Went Wrong");
      }
    })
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
