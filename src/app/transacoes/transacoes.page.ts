import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, addDoc, doc, updateDoc, getDoc } from '@angular/fire/firestore';
import { Auth } from '@angular/fire/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-transacoes',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  templateUrl: './transacoes.page.html',
  styleUrls: ['./transacoes.page.scss']
})
export class TransacoesPage {
  descricao = '';
  valor = 0;

  constructor(private firestore: Firestore, private auth: Auth, private router: Router) {}

  async adicionarTransacao() {
    const user = this.auth.currentUser;
    if (user) {
      const userRef = doc(this.firestore, 'users', user.uid);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
        const saldoAtual = userSnap.data().saldo || 0;
        const novoSaldo = saldoAtual + this.valor;
        await addDoc(collection(this.firestore, 'users', user.uid, 'transacoes'), {
          descricao: this.descricao,
          valor: this.valor,
          data: new Date()
        });
        await updateDoc(userRef, { saldo: novoSaldo });
        this.router.navigate(['/home']);
      }
    }
  }
}
