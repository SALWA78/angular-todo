import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; // Import FormsModule
import { Task } from './../../models/task.model'
import { Title } from '@angular/platform-browser';
import { NgClass, NgStyle } from '@angular/common';

import Swal from 'sweetalert2'

@Component({
  selector: 'app-todo-list',
  imports: [FormsModule,NgClass,NgStyle],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css'
})

export class TodoList {
  image='src/assets/images/image1.jpg'
  notify : boolean = false;
  notification={
    message:'',
    position:'',
    alertClass:'',
    duration:3000
  }
  img="";
  task :string = "";
  tasks : Task[] = [];
  taskObjet:Task={
   img:"",
   title:""
  }
  chowForm : boolean = false;
  Edit : boolean = false
  initTodo(){ 
    this.task='';
    this.chowForm=false;
    this.Edit=false
  }
  submit(){
    if(this.Edit){
      this.updateTask()
    }
    else{
      this.addTask()
    }
  }
  validateTodo(){
    if(!this.task){
     return false;
    }
     return true;
  }
  changeToggleBtn(){
   return this.chowForm? 'Hide' : 'Show';
  }
  toggleForm(){
   this.chowForm=!this.chowForm;
  }
  triggerNotify(customNotify:any){
    this.notification={
     ...customNotify,
    }
    this.notify=true;
    setTimeout(()=>{
     this.notify=false;
    },this.notification.duration)
  } 
  addTask(){
   if(!this.validateTodo()){
    this.triggerNotify({
      message:'please check your input, todo is required',
      position:'toast-bottom toast-end',
      alertClass:'toast-error',
      duration:3000
    })
    return;
  }
   this.taskObjet={
    img:this.img,
    title:this.task
   }
   this.tasks=[...this.tasks,this.taskObjet]
   //this.tasks.unshift(this.taskObjet)
   //this.tasks.push(this.taskObjet)
   this.task=''
   this.triggerNotify({
    message:'todo created successfuly',
    position:'toast-bottom toast-end',
    alertClass:'toast-warning',
    duration:3000
   });
  }
   /*taskObjet:{
      id:this.i;
      Title:this.task
    }*/
    //this.tasks[this.i].title.push(this.task)
  editTodo(task:Task, index:number){
   this.chowForm=true;
   this.taskObjet=task;
   this.task=this.taskObjet.title
   this.Edit=true
  }
  updateTask(){
    if(!this.validateTodo()){
      this.triggerNotify({
        message:'please check your input, todo is required',
        position:'toast-end',
        alertClass:'toast-error',
        duration: 3000
      });
      return;
    }
    this.taskObjet.title=this.task
    this.task=''
    this.triggerNotify({
     message:'todo updated successfuly',
     position:'toast-bottom toast-end',
     alertClass:'toast-warning',
     duration:3000
    });
    this.initTodo()  
  }
  deleteTodo(index:number){
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to delete a todo!",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        this.tasks=this.tasks.filter((item,i)=> i !== index);
        Swal.fire({
          title: "Deleted!",
          text: "Your todo has been deleted.",
          icon: "success"
        });
      }
    });
    /* this.tasks=this.tasks.filter((item,i)=> i !== index);
   // this.tasks.splice(index,1)
      this.triggerNotify({
       message:'todo deleted',
       position:'toast-bottom toast-end',
       alertClass:'toast-warning',
       duration:3000
      });*/
  }
  cancel(){
    this.initTodo();
    this.triggerNotify({
      message:'update cancled',
      position:'toast-end',
      alertClass:'toast-neutral',
      duration:2000
    });
  }
}
