export class ExcecaoChequeEspecial{
    deficit = 0.0;
    mensagem = null;
    constructor(mensagem, deficit){
        this.mensagem = mensagem;
        this.deficit = deficit;
    }
    getMessage(mensagem){
        return this.mensagem;
    }
    getDeficit(deficit){
        return this.deficit;
    }
}