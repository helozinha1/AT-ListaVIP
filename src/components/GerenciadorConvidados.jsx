import { useState } from 'react';

function GerenciadorConvidados() {
    // Estados necessários para o funcionamento do componente
    const [convidados, setConvidados] = useState([]);
    const [novoNome, setNovoNome] = useState('');
    const [idEditando, setIdEditando] = useState(null);
    const [nomeEditado, setNomeEditado] = useState('');

    // CREATE: Adicionar convidado
    const adicionarConvidado = (e) => {
        e.preventDefault();
        if (!novoNome.trim()) return;

        const novoConvidado = {
            id: Date.now(),
            nome: novoNome,
            confirmado: false,
        };

        setConvidados([...convidados, novoConvidado]);
        setNovoNome('');
    };

    // DELETE: Remover convidado
    const removerConvidado = (id) => {
        setConvidados(convidados.filter((convidado) => convidado.id !== id));
    };

    // UPDATE: Iniciar a edição
    const iniciarEdicao = (convidado) => {
        setIdEditando(convidado.id);
        setNomeEditado(convidado.nome);
    };

    // UPDATE: Salvar o nome corrigido
    const salvarEdicao = (id) => {
        const listaAtualizada = convidados.map((convidado) => {
            if (convidado.id === id) {
                return { ...convidado, nome: nomeEditado };
            }
            return convidado;
        });

        setConvidados(listaAtualizada);
        setIdEditando(null);
    };

    // UPDATE: Alternar confirmação de presença
    const alternarConfirmacao = (id) => {
        const listaAtualizada = convidados.map((convidado) => {
            if (convidado.id === id) {
                return { ...convidado, confirmado: !convidado.confirmado };
            }
            return convidado;
        });
        setConvidados(listaAtualizada);
    };

    // --- LÓGICA DOS FILTROS (Calculada a cada renderização) ---
    const convidadoConfirmado = convidados.filter((convidado) => convidado.confirmado === true);
    const convidadoTotal = convidados.length;

    // --- RENDERIZAÇÃO ---
    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', fontFamily: 'sans-serif' }}>
            {/* BOTÃO SUPERIOR COM ESTATÍSTICAS (Movido para dentro do return) */}
            <button
                className="botao-vip"
                style={{
                    width: '100%',
                    padding: '15px',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    backgroundColor: '#2c3e50',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    marginBottom: '20px',
                    cursor: 'pointer',
                }}>
                🎉 Lista de Convidados VIP ({convidadoConfirmado.length} confirmados de{' '}
                {convidadoTotal})
            </button>

            {/* Formulário de Adição */}
            <form onSubmit={adicionarConvidado} style={{ marginBottom: '20px' }}>
                <input
                    type="text"
                    placeholder="Nome do convidado..."
                    value={novoNome}
                    onChange={(e) => setNovoNome(e.target.value)}
                    style={{ padding: '10px', width: '70%' }}
                />
                <button
                    type="submit"
                    style={{
                        padding: '10px 15px',
                        marginLeft: '10px',
                        background: '#9b59b6',
                        color: 'white',
                        border: 'none',
                        cursor: 'pointer',
                    }}>
                    Adicionar
                </button>
            </form>

            {/* Lista */}
            <ul style={{ listStyle: 'none', padding: 0 }}>
                {convidados.map((convidado) => (
                    <li
                        key={convidado.id}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '15px',
                            marginBottom: '10px',
                            border: '1px solid #ddd',
                            borderRadius: '8px',
                            borderLeft: convidado.confirmado
                                ? '5px solid #2ecc71'
                                : '5px solid #e74c3c',
                            backgroundColor: convidado.confirmado ? '#f9fff9' : '#fff',
                        }}>
                        {/* Modo Edição vs Modo Visualização */}
                        {idEditando === convidado.id ? (
                            <div style={{ display: 'flex', gap: '5px' }}>
                                <input
                                    type="text"
                                    value={nomeEditado}
                                    onChange={(e) => setNomeEditado(e.target.value)}
                                    style={{ padding: '5px' }}
                                />
                                <button onClick={() => salvarEdicao(convidado.id)}>Salvar</button>
                                <button onClick={() => setIdEditando(null)}>Cancelar</button>
                            </div>
                        ) : (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <input
                                    type="checkbox"
                                    checked={convidado.confirmado}
                                    onChange={() => alternarConfirmacao(convidado.id)}
                                    title="Marcar presença"
                                />
                                <span
                                    style={{
                                        fontWeight: convidado.confirmado ? 'bold' : 'normal',
                                    }}>
                                    {convidado.nome}
                                </span>
                                {convidado.confirmado && (
                                    <span style={{ fontSize: '12px', color: '#2ecc71' }}>
                                        {' '}
                                        (Confirmado)
                                    </span>
                                )}
                            </div>
                        )}

                        {/* Botões de Ação */}
                        {idEditando !== convidado.id && (
                            <div>
                                <button
                                    onClick={() => iniciarEdicao(convidado)}
                                    style={{ marginRight: '10px', cursor: 'pointer' }}>
                                    ✏️ Editar
                                </button>
                                <button
                                    onClick={() => removerConvidado(convidado.id)}
                                    style={{ color: 'red', cursor: 'pointer' }}>
                                    ❌ Remover
                                </button>
                            </div>
                        )}
                    </li>
                ))}
            </ul>

            {convidados.length === 0 && (
                <p style={{ textAlign: 'center', color: '#7f8c8d' }}>
                    A lista está vazia. Adicione alguém para a festa! 🎈
                </p>
            )}
        </div>
    );
}

export default GerenciadorConvidados;
