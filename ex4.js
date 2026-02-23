const alunos = ["João", "Maria", "Pedro"];

const alunosObjetos = alunos.map(nome => ({ nome, ativo: true }));
console.log(alunosObjetos);