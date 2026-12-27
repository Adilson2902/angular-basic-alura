
import { Component, Output, EventEmitter} from '@angular/core';
import { Router } from '@angular/router';
import { Transferencia } from '../models/transferencia.model';
import { TransferenciaService } from '../services/transferencia.service';


@Component({
    selector: 'app-nova-transferencia',
    templateUrl: './nova-transferencia.component.html',
    styleUrls: ['./nova-transferencia.component.scss']
})


export class NovaTransferenciaComponent{


  @Output() aoTransferir  = new EventEmitter<any>();

  valor: number;
  destino = '';
  enviando = false;
  erro = '';

  constructor(private service: TransferenciaService, private router: Router) {}

  tranferir(): void {
    if (this.enviando) return;
    if (!Number.isFinite(this.valor) || this.valor <= 0 || !this.destino.trim()) {
      this.erro = 'Confira o valor e a conta de destino.';
      return;
    }
    const registro: Transferencia = {valor: this.valor, destino: this.destino.trim()};
    this.erro = '';
    this.enviando = true;
    this.service.adicionar(registro).subscribe({
      next: result => {
        this.enviando = false;
        this.aoTransferir.emit(result);
        this.valor = 0;
        this.destino = '';
        this.router.navigateByUrl('/extrato');
      },
      error: () => {
        this.enviando = false;
        this.erro = 'O servidor não confirmou o registro. Confira o extrato antes de tentar novamente.';
      }
    });
  }
}
