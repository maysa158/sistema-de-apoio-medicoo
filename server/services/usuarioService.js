const usuarios = require("../database/database");
const Usuario = require("../models/usuarioModel");

function listarUsuarios() {
    return usuarios;
}

function cadastrarUsuario(dados) {

    const novoUsuario = new Usuario(
        usuarios.length + 1,
        dados.nome,
        dados.email,
        dados.senha,
        dados.pais,
        dados.especialidade
    );

    usuarios.push(novoUsuario);

    return novoUsuario;
}

module.exports = {
    listarUsuarios,
    cadastrarUsuario
};