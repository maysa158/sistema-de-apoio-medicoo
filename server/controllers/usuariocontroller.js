const usuarioService = require("../services/usuarioService");

function listar(req, res){

    const usuarios = usuarioService.listarUsuarios();

    res.json(usuarios);

}

function cadastrar(req, res){

    const usuario = usuarioService.cadastrarUsuario(req.body);

    res.status(201).json(usuario);

}

module.exports = {
    listar,
    cadastrar
};