import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule,FormBuilder,FormGroup,FormControl,Validator,Validators } from '@angular/forms';

@Component({
  selector: 'app-react',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './react.html',
  styleUrl: './react.css'
})
export class React {
  userForm:FormGroup
  constructor(private fb:FormBuilder){
    this.userForm=this.fb.group({
      name:new FormControl("",[Validators.required,Validators.minLength(4)]),
      fname:new FormControl("",[Validators.required,Validators.minLength(4)]),
       mobile:new FormControl("",[Validators.required,Validators.minLength(4),Validators.maxLength(10)]),
      email:new FormControl("",[Validators.required,Validators.email])
    })
  }
  onSubmit(){
    if(this.userForm.valid){
      alert(JSON.stringify(this.userForm.value))
    }
    else{
      alert("invalid Form")
    }

  }
resetForm(){
  this.userForm.reset();
}
}
