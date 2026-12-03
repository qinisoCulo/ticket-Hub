import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports:[IonicModule]
})
export class LoginPage implements OnInit {

  constructor(private route:Router) { }
login()
{
  this.route.navigate(['/tabs'])
}
 loginWithFacebook() {
    console.log('Facebook login clicked');
    // Add Facebook SDK auth here
  }

  loginWithInstagram() {
    console.log('Instagram login clicked');
    // Instagram login typically uses OAuth — needs redirect or in-app browser
  }
  ngOnInit() {
  }

}
