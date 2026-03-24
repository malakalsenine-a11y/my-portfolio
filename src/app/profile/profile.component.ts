import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {

  // Task 1:
   isLoggedIn = false;

   toggleLogin() {

    this.isLoggedIn = !this.isLoggedIn;
   }



  //   Task 2:

  skills: string[] = ["Angular","TypeScript", " HTML", "CSS" ]

  // Task 3:

  userRole = 'admin'
}
