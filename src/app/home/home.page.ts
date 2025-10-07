import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Firestore, doc, getDoc } from '@angular/fire/firestore';
import { Auth } from '@angular/fire/auth';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss']
})
export class HomePage implements OnInit {
  nome = '';
  saldo = 0;

  constructor(private firestore: Firestore, private auth: Auth) {}

  async ngOnInit() {
    const user = this.auth.currentUser;
    if (user) {
      const docRef = doc(this.firestore, 'users', user.uid);
      const userSnap = await getDoc(docRef);
      if (userSnap.exists()) {
        const data: any = userSnap.data();
        this.nome = data.nome;
        this.saldo = data.saldo;
      }
    }
  }
}
