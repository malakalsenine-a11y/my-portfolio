import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {

  // Part A- Interpolation
  studentName:string = "Malak";

    // Part B – Property Binding
    profileImage:string = "assets/nizwa-mosque.jpg"
    isDisabled:boolean = true;

    // Part C – Event Binding

    message: string = "";

    onButtonClick(){
      this.message = " Button was clicked! "
    }



}
