import { Component } from '@angular/core';

@Component({
  selector: 'app-parent',
  templateUrl: './parent.component.html',
  styleUrls: ['./parent.component.css']
})
export class ParentComponent {

  message: string = 'Hello from Parent!';

  receivedData: string = '';       // يخزن البيانات اللي تطلع من child
  onReceive (value: any) {
     this. receivedData = value;        // تحدث البيانات مباشرة 
    }

}
