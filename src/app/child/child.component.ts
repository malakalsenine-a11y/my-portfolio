import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.css']
})
export class ChildComponent {

  @Input() data! : string;         //استقبال البيانات من parent

  @Output() send = new EventEmitter<string>();   // ارسال البيانات الى parent

  sendDataToParent(event: any){
    this.send.emit(event.target.value);      //نرسل القيمة عند كل تغيير يصير 
    
  }
}
