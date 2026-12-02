let oficinas = [
  {
    id: 1,
    nome: "Introdução à impressão 3D",
    categoria: "Tecnologia",
    vagas: 12,
    data: "2026-12-08",
    turno: "Manhã",
    cargaHoraria: 4,
    descricao: "Prepare um modelo simples para impressão.",
  },
  {
    id: 2,
    nome: "Prototipagem de interfaces",
    categoria: "Design",
    vagas: 18,
    data: "2026-12-10",
    turno: "Noite",
    cargaHoraria: 3,
    descricao: "Esboce as telas de um aplicativo.",
  },
];


let idEditando = null;

let nome = document.getElementById("nome");
let categoria = document.getElementById("categoria");
let vagas = document.getElementById("vagas");
let data = document.getElementById("data");
let turno = document.getElementById("turno");
let cargaHoraria = document.getElementById("carga-horaria");
let descricao = document.getElementById("descriçao");

let botaoCadastrar = document.getElementById(" botao - Cadastrar");
let botaoCancelar = document.getElementById ("botao Deletar");

let mensagem = document.getElementById("mensagem");
let listaOficinas = document.getElementById("listas-oficinas");
let modeloOficinas;("modelo-oficinas");


function mostrarMensagens() {
  mensagem.textContent = texto;
}

function limparFortumaliro(){
  nome.value = "",
  categoria.value = "",
  vagas.value = "",
  data.value = "",
  turno.value = "";
  cargaHoraria.value = "",
  descricao.value = "",

  idEditando = null;

  botaoCadastrar.textContent = "cadastrar oficina";
  botaoCancelar.hidden = true;
}

function validarF () {
  if(
    nome.value.trim() === "" ||
  categoria.value === "" ||
  vagas.value === "" ||
  data.value === "" ||
  turno.value === "" ||
  cargaHoraria.value === "" || 
  descricao.value === ""
  ) {
    mostrarMensagens("Preencha tudo")
    return false;
  }

  if (
    Number.isInteger(Number(vagas.value)) ||
    Number(vagas.validarF) <= 0
  ) {
    mostrarMensagens(" o numero tem q ser um inteiro q zero");
    return false;
  }

  if (
    Number.isInteger(Number(cargaHoraria.value)) ||
    Number(cargaHoraria.value) <= 0
  ) {
    mostrarMensagens("a carga horaria maior q 0");
    return false;
  }
  return true;
}



function cadastrarOficina () {
  if (!validarF()) {
    return;
  }

  if(idEditando === null) {
    let novaOficina = {
      id: data.now(),
      nome: nome.value.trim(),
      categoria: categoria.value,
      vagas: Number( vagas.value),
      data: data.value,
      turno: turno.value,
      cargaHoraria: Number(cargaHoraria.value),
      descricao: descricao.value.trim()
    };
    oficinas.push(novaOficina)
    mostrarMensagens("oficina cadastrada");
  }else{
    let oficina = oficinas.find(function(item) {
      return item.id === idEditando;
    });

    oficina.nome = nome.value.trim(),
    oficina.categoria = categoria.value
    oficina.vagas = Number(vagas.value),
    oficina.data = data.value,
    oficina.turno = turno.value,
    oficina.cargaHoraria = Number(cargaHoraria.value),
    oficina.descricao = descricao.value.trim(),

    mostrarMensagens("oficina atualizada");
  }
  limparFortumaliro();
  listaOficinas();
}

function listarOficinas() {
  listaOficinas.innerHTML = "";
  oficinas.forEach(function(oficina){
    modeloOficinas.content.cloneNode(true);

    card.querySelector(".categorias").textContent = oficina.content.cloneNode(true);

    card.querySelector(".nome").textContent = oficina.categoria;

    let dataFormatada = oficina.data.split("-").reverse().join("/");

    card.querySelector(".detalhes").textContent = dataFormatada + "." + oficinas.turno + "." + oficinas.cargaHoraria + "horas";

    card.querySelector(".capacidade").textContent = oficina.vagas + "vagas";

    card.querySelector(".descriçao").textContent = oficina.descricao + 
  })
}

