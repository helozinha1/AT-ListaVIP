import { useState } from 'react';

function GerenciadorConvidados() {
    // --- ESTADOS ---
    const [convidados, setConvidados] = useState([
        { id: 1, nome: 'João Silva', confirmado: false },
        { id: 2, nome: 'Maria Souza', confirmado: true },
    ]);

    const [novoNome, setNovoNome] = useState('');
    const [idEditando, setIdEditando] = useState(null);
    const [nomeEditado, setNomeEditado] = useState('');

    // --- LÓGICA DO DESAFIO BÔNUS ---
    const totalConvidados = convidados.length;
    const confirmados = convidados.filter((c) => c.confirmado).length;

    // --- FUNÇÕES ---
    const adicionarConvidado = (e) => {
        e.preventDefault();
        if (novoNome.trim() === '') return;

        const novoConvidado = {
            id: Date.now(),
            nome: novoNome,
            confirmado: false,
        };

        setConvidados([...convidados, novoConvidado]);
        setNovoNome('');
    };

    const removerConvidado = (id) => {
        setConvidados(convidados.filter((c) => c.id !== id));
    };

    const iniciarEdicao = (convidado) => {
        setIdEditando(convidado.id);
        setNomeEditado(convidado.nome);
    };

    const salvarEdicao = (id) => {
        setConvidados(convidados.map((c) => (c.id === id ? { ...c, nome: nomeEditado } : c)));
        setIdEditando(null);
    };

    const alternarConfirmacao = (id) => {
        setConvidados(
            convidados.map((c) => (c.id === id ? { ...c, confirmado: !c.confirmado } : c)),
        );
    };

    // --- ESTILOS INLINE (ROXO) ---
    const styles = {
        container: {
            maxWidth: '500px',
            margin: '40px auto',
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
            backgroundColor: '#f3f0f7',
            padding: '30px',
            borderRadius: '15px',
            boxShadow: '0 10px 25px rgba(155, 89, 182, 0.2)',
        },
        header: { color: '#4a148c', textAlign: 'center', marginBottom: '10px' },
        stats: { textAlign: 'center', color: '#7b1fa2', marginBottom: '25px', fontSize: '0.9rem' },
        form: { display: 'flex', gap: '10px', marginBottom: '30px' },
        input: {
            flex: 1,
            padding: '12px',
            borderRadius: '8px',
            border: '2px solid #d1c4e9',
            outline: 'none',
            transition: 'border-color 0.3s',
        },
        buttonAdd: {
            padding: '12px 20px',
            background: '#8e44ad',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: 'background 0.3s',
        },
        card: (confirmado) => ({
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '15px',
            marginBottom: '12px',
            backgroundColor: 'white',
            borderRadius: '10px',
            borderLeft: confirmado ? '6px solid #2ecc71' : '6px solid #8e44ad',
            boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
        }),
        btnAction: {
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1.1rem',
            padding: '5px',
        },
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.header}>✨ Party List</h1>
            <p style={styles.stats}>
                <strong>{confirmados}</strong> confirmados de <strong>{totalConvidados}</strong>{' '}
                convidados
            </p>

            <form onSubmit={adicionarConvidado} style={styles.form}>
                <input
                    type="text"
                    placeholder="Quem vamos convidar?"
                    value={novoNome}
                    onChange={(e) => setNovoNome(e.target.value)}
                    style={styles.input}
                />
                <button type="submit" style={styles.buttonAdd}>
                    Adicionar
                </button>
            </form>

            <ul style={{ listStyle: 'none', padding: 0 }}>
                {convidados.map((convidado) => (
                    <li key={convidado.id} style={styles.card(convidado.confirmado)}>
                        {idEditando === convidado.id ? (
                            <div style={{ display: 'flex', gap: '5px', flex: 1 }}>
                                <input
                                    type="text"
                                    value={nomeEditado}
                                    onChange={(e) => setNomeEditado(e.target.value)}
                                    style={{ ...styles.input, padding: '5px' }}
                                />
                                <button
                                    onClick={() => salvarEdicao(convidado.id)}
                                    style={{
                                        color: 'green',
                                        border: 'none',
                                        background: 'none',
                                        cursor: 'pointer',
                                    }}>
                                    💾
                                </button>
                                <button
                                    onClick={() => setIdEditando(null)}
                                    style={{
                                        color: 'gray',
                                        border: 'none',
                                        background: 'none',
                                        cursor: 'pointer',
                                    }}>
                                    ❌
                                </button>
                            </div>
                        ) : (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <input
                                    type="checkbox"
                                    checked={convidado.confirmado}
                                    onChange={() => alternarConfirmacao(convidado.id)}
                                    style={{
                                        cursor: 'pointer',
                                        width: '18px',
                                        height: '18px',
                                        accentColor: '#8e44ad',
                                    }}
                                />
                                <span
                                    style={{
                                        textDecoration: convidado.confirmado
                                            ? 'line-through'
                                            : 'none',
                                        color: convidado.confirmado ? '#95a5a6' : '#2c3e50',
                                        fontWeight: '500',
                                    }}>
                                    {convidado.nome}
                                </span>
                            </div>
                        )}

                        {idEditando !== convidado.id && (
                            <div>
                                <button
                                    onClick={() => iniciarEdicao(convidado)}
                                    title="Editar"
                                    style={styles.btnAction}>
                                    ✏️
                                </button>
                                <button
                                    onClick={() => removerConvidado(convidado.id)}
                                    title="Excluir"
                                    style={styles.btnAction}>
                                    🗑️
                                </button>
                            </div>
                        )}
                    </li>
                ))}
            </ul>

            {convidados.length === 0 && (
                <p style={{ textAlign: 'center', color: '#9b59b6', marginTop: '20px' }}>
                    A lista está vazia. Comece a convidar! 💜
                </p>
            )}
        </div>
    );
}

export default GerenciadorConvidados;
