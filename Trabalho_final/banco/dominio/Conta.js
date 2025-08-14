import {ExcecaoChequeEspecial} from './excecoes/ExcecaoChequeEspecial.js'

export class Conta{
    saldo = 0.0;
    constructor(saldoInicial){
        this.saldo = saldoInicial;
    }
    getSaldo(){
        return this.saldo;
    }
    depositar(valor){
        this.saldo = this.saldo + valor;
        return true;
    }
    sacar(valor){
        if ((this.saldo - valor) >= 0){
            this.saldo = this.saldo - valor;
        }
        else {
            let deficit = valor - this.saldo;
            throw new ExcecaoChequeEspecial("Saldo insuficiente", deficit);
        }
    }
}