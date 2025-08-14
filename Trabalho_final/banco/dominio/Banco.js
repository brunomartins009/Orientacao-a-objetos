export class Banco {

    clientes = null;
    static banco = new Banco();
    clientes = new Array();

    adicionarCliente(cliente) {
        (this.clientes.push(cliente) > 0);
    }
    getCliente(indice) {
        return this.clientes[indice];
    }
    getNumeroDeClientes() {
        return this.clientes.length;
    }
    getCliente(nome, sobrenome) {
        let result = new Array();
        for ( const cliente of this.clientes) {
            if (cliente.getNome() == nome && cliente.getSobrenome() == sobrenome) {
                (result.push(cliente) > 0);
            }
        }
        return result;
    }
    static getBanco() {
        return Banco.banco;
    }
}