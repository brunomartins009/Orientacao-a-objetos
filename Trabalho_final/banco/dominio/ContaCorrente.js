import {Conta} from './Conta.js'
import {ExcecaoChequeEspecial} from './excecoes/ExcecaoChequeEspecial.js';

export class ContaCorrente extends Conta{
    chequeEspecial = 0.0;
    constructor(saldoInicial, chequeEspecial){
        super(saldoInicial);
        this.chequeEspecial = chequeEspecial;
    }
    sacar(valor){
        // Saldo + valor cheque especial suficientes para cobrir o saque
        if (this.saldo + this.chequeEspecial >= valor){
            this.saldo -= valor;
        }
        else {
            let deficit = valor - this.saldo;
            if (this.chequeEspecial == 0){
                throw new ExcecaoChequeEspecial("Não há cheque especial", deficit);
            }
            else {
                throw new ExcecaoChequeEspecial("Saldo insuficiente no cheque especial", deficit);
            }
        }
    }
    getChequeEspecial(){
        return this.chequeEspecial;
    }
    setChequeEspecial(chequeEspecial){
        this.chequeEspecial = chequeEspecial;
    }
}