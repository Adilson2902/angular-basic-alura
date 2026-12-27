import { Component, Input, OnInit } from '@angular/core';
import { Transferencia } from '../models/transferencia.model';
import { TransferenciaService } from '../services/transferencia.service';

@Component({
  selector: 'app-extrato',
  templateUrl: './extrato.component.html',
  styleUrls: ['./extrato.component.scss']
})
export class ExtratoComponent implements OnInit {

  @Input() transferencias: Transferencia[] = [];
  carregando = true;
  erro = '';

  constructor(private service: TransferenciaService) {}

  ngOnInit(): void { this.carregar(); }

  carregar(): void {
    this.carregando = true;
    this.erro = '';
    this.service.todas().subscribe({
      next: dados => {
        this.transferencias = dados;
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Não foi possível carregar o extrato.';
        this.carregando = false;
      }
    });
  }
}
