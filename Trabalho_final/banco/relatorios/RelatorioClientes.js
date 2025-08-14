import {Banco} from '../dominio/Banco.js'

export class RelatorioClientes{
    geraRelatorio(){
        var banco = Banco.getBanco();
        var cliente = null;

        // NumberFormat formatadorMonetario = NumberFormat.getCurrencyInstance(new Locale("pt", "BR"));
        console.log("\n\t\t\tRELATÓRIO DE CLIENTES");
        console.log("\t\t\t========================");
        var isContaCorrente = false;
        for (let indiceCliente = 0; indiceCliente < banco.getNumeroDeClientes(); indiceCliente++){
            cliente = banco.getCliente(indiceCliente);
            console.log();
            console.log("Cliente: " + cliente.getNome() + ", " + cliente.getSobrenome());
            for (let indiceConta = 0; indiceConta < cliente.getNumeroDeContas(); indiceConta++){
                var conta = cliente.getConta(indiceConta);
                var tipoConta = "";
                // Determina o tipo de conta
                if (conta instanceof ContaPoupanca){
                    tipoConta = "Conta Poupanca";
                    isContaCorrente = false;
                }
                else if (conta instanceof ContaCorrente){
                    tipoConta = "Conta Corrente";
                    isContaCorrente = true;
                }
                else {
                    tipoConta = "Tipo desconhecido de conta";
                }
                // Exibe os saldos da conta
                console.log("    " + tipoConta + ": Saldo atual de " + conta.getSaldo() + ". ");
                if (isContaCorrente){
                    var contaCorrente = (ContaCorrente);
                    console.log("\tCheque especial de " + (contaCorrente.getChequeEspecial()));
                }
            }
        }
    }
}