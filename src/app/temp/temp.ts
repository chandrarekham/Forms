import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule,NgForm } from '@angular/forms';

@Component({
  selector: 'app-temp',
  imports: [CommonModule,FormsModule],
  templateUrl: './temp.html',
  styleUrl: './temp.css'
})
export class Temp {
  user={
    firstName:"",
    lastName:'',
    mobile:'',
    email:'',

  }
ngOnInit():void{

}
onSubmit(form:NgForm){
  console.log(form.value)
}
OnReset(form:NgForm){
  form.resetForm();
}
}
