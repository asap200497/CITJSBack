interface permissao {
    id: string,
    nome: string
}

interface rota {
    rota: string,
    permissao: string
}

const permissoes: permissao[] =[
        { id:"f4a4030a-45e4-46b9-9a96-d99ee8e50485", nome:"Cadastros"},
        { id:"0261038f-83fa-4a51-8408-0a5dc29056e1", nome:"Delecoes"},
        { id:"5aebf844-aa8b-406d-95fc-04dea10318fa", nome:"Impressoes"},
        { id:"4c1afa8e-8a02-481f-82fb-f405ae35d5c3", nome:"Baixar Arquivos" },
        { id:"feb79fde-5e4e-406e-90c9-955b067784ed", nome:"Emitir Faturas" },        
        { id:"bb072679-2a81-4bfa-9006-84ea610c5564", nome:"Funcao2" },
        { id:"bc2d8efb-cc0e-4c9d-ad0e-37a61015f828", nome:"Funcao3" },
        { id:"9656a851-71bc-4d90-859f-c3031a7594cc", nome:"Funcao4" },
        { id:"751cc491-261e-45a9-b636-1e659508bd87", nome:"Funcao5" },
        { id:"36f46b94-2680-4362-8e5e-b2197383bedc", nome:"Funcao6" },
];

const rotas: rota[] = [
    { rota: "GET/category" , permissao: permissoes.find(permissoes => permissao => permissao.nome == "Cadastros").id }
];


export function findPermissao (fperm: string) {
        return permissoes.find(permissao => permissao.nome == fperm);

}

export function findRota (frota: string) {
    return rotas.find(rota => rota.rota == frota);


}

export function listPermissoes() {
    return (permissoes);
}
