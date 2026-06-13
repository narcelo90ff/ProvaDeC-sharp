import { useEffect, useState } from "react";
import api from "../services/api";
import "./Clientes.css"; // reutilizando o mesmo estilo

function Produtos() {

    const [produtos, setProdutos] = useState([]);
    const [nome, setNome] = useState("");
    const [descricao, setDescricao] = useState("");
    const [preco, setPreco] = useState("");
    const [editando, setEditando] = useState(null);

    useEffect(() => {
        listarProdutos();
    }, []);

    function getHeaders() {
        const token = localStorage.getItem("token");
        return {
            headers: {
                Authorization: `Bearer ${token}`
            }
        };
    }

    async function listarProdutos() {
        const response = await api.get("/produto", getHeaders());
        setProdutos(response.data);
    }

    function limparFormulario() {
        setNome("");
        setDescricao("");
        setPreco("");
        setEditando(null);
    }

    async function salvarProduto() {
        const produto = {
            nome,
            descricao,
            preco: parseFloat(preco)
        };

        if (editando) {
            await api.put(`/produto/${editando}`, produto, getHeaders());
        } else {
            await api.post("/produto", produto, getHeaders());
        }

        limparFormulario();
        listarProdutos();
    }

    function editarProduto(produto) {
        setNome(produto.nome);
        setDescricao(produto.descricao);
        setPreco(produto.preco);
        setEditando(produto.codigo);
    }

    async function excluirProduto(codigo) {
        await api.delete(`/produto/${codigo}`, getHeaders());
        listarProdutos();
    }

    return (
        <div className="container">
            <h1>Produtos</h1>

            <div className="formulario">
                <input
                    placeholder="Nome"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                />

                <input
                    placeholder="Descrição"
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                />

                <input
                    placeholder="Preço"
                    type="number"
                    value={preco}
                    onChange={(e) => setPreco(e.target.value)}
                />

                <button onClick={salvarProduto}>
                    {editando ? "Atualizar" : "Salvar"}
                </button>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>Descrição</th>
                        <th>Preço</th>
                        <th>Ações</th>
                    </tr>
                </thead>

                <tbody>
                    {produtos.map((produto) => (
                        <tr key={produto.codigo}>
                            <td>{produto.nome}</td>
                            <td>{produto.descricao}</td>
                            <td>{produto.preco}</td>
                            <td>
                                <button onClick={() => editarProduto(produto)}>
                                    Editar
                                </button>
                                <button onClick={() => excluirProduto(produto.codigo)}>
                                    Excluir
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Produtos;