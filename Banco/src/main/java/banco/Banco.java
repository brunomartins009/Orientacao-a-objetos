package banco;

public class Banco {

    Cliente [] clientes = new Cliente[];
    private int numeroDeClientes;

    public Clientes(Cliente clientes[]) {
        this.clientes = clientes;
    }

    public void adicionarCliente(String nome, String sobrenome){
        clientes[] = nome;
        numeroDeClientes++;
    }

    public int getNumeroDeClientes() {
        return numeroDeClientes;
    }

    public Cliente[] getClientes() {
        return clientes;
    }
}
