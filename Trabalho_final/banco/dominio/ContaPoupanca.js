import {Conta} from './Conta.js'

export class ContaPoupanca extends Conta{
    taxaRendimento = 0.0;
    constructor(saldoInicial, taxaRendimento){
        super(saldoInicial);
        this.taxaRendimento = taxaRendimento;
    }
}