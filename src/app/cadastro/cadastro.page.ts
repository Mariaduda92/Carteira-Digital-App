import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth, createUserWithEmailAndPassword } from '@angular/fire/auth';
import { Firestore, doc, setDoc } from '@angular/fire/firestore';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss']
})
export class CadastroPage {
  nome = '';
  email = '';
  senha = '';
  errorMessage = '';

  constructor(private auth: Auth, private firestore: Firestore, private router: Router) {}

  async cadastro() {
    try {
      const userCredential = await createUserWithEmailAndPassword(this.auth, this.email, this.senha);
      await setDoc(doc(this.firestore, 'users', userCredential.user.uid), {
        nome: this.nome,
        email: this.email,
        saldo: 0
      });
      this.router.navigate(['/home']);
    } catch (error: any) {
      this.errorMessage = error.message;
    }
  }
}

