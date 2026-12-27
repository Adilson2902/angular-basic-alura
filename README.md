# Transferências e extrato

**Angular · TypeScript · RxJS**

Exercício da Alura com telas de nova transferência e extrato. Um serviço com HttpClient compartilha o acesso à coleção de transferências.

## Por onde começar

- [src/app/nova-transferencia/nova-transferencia.component.ts](./src/app/nova-transferencia/nova-transferencia.component.ts)
- [src/app/extrato/extrato.component.ts](./src/app/extrato/extrato.component.ts)
- [src/app/services/transferencia.service.ts](./src/app/services/transferencia.service.ts)
- [src/dados/db.json](./src/dados/db.json)

## Execução local

```bash
npm install
npx json-server@0.17.4 --watch src/dados/db.json --port 3000
# Em outro terminal
npm start
```

## Como conferir

A API local usa `/transferencias`. Registre um valor de teste e confira a atualização do extrato. O JSON Server grava as alterações no arquivo de dados. Use uma cópia se quiser preservar o exemplo original.
