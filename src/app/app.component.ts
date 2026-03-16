import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'my-portfolio';
}


////////////////////////////////////////////////////////////////////////////////////////////////////

// Task 2: Angular Project Structure Answers

// 1. src/app/ folder holds the main app code (components, services, modules)
//    مجلد src/app يحتوي على كل كود التطبيق الرئيسي (المكونات، الخدمات، الوحدات)

// 2. app.component.ts contains the main component code and data
//    ملف app.component.ts يحتوي على كود المكون الرئيسي وبياناته في التطبيق

// 3. app.module.ts organizes the app and declares components
//    ملف app.module.ts ينظم التطبيق ويعرف المكونات المستخدمة

// 4. Global CSS styles go in src/styles.css
//    التنسيقات العامة (Global CSS) توضع في ملف src/styles.css

// 5. angular.json controls project settings like styles, scripts, and build options
//    ملف angular.json يتحكم في إعدادات المشروع مثل التنسيقات، السكربتات، وخيارات البناء

////////////////////////////////////////////////////////////////////////////////////////////////////


////////////////////////////////////////////////////////////////////////////////////////////////////

// Task 3
// CLI command
// ng generate component header --skip-tests

// header.component.html
// <h1>Welcome to My Portfolio</h1>

// app.component.html
// <app-header></app-header>

////////////////////////////////////////////////////////////////////////////////////////////////////


