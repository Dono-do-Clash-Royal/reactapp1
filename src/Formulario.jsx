import React, { useState } from 'react';

function Formulario() {
    // Estado único "formData" guarda todos os campos do formulário num objeto
    const [formData, setFormData] = useState({
        nome: '',
        email: '',
        telefone: '',
        morada: '',
        codigoPostal: '',
        mensagem: ''
    });
    // Guarda os dados submetidos (para mostrar depois do envio)
    const [dadosSubmetidos, setDadosSubmetidos] = useState(null);
    // Esta função é chamada quando o formulário é submetido
    function handleSubmit(e) {
        e.preventDefault(); // impede o recarregamento da página
        setDadosSubmetidos(formData); // guarda os dados preenchidos
    }
    // Limpa o formulário e os dados apresentados
    function limparFormulario() {
        setFormData({ nome: '', email: '', telefone: '', morada: '', codigoPostal: '', mensagem: '' });
        setDadosSubmetidos(null);
    }
    return (
        <div className="mt-4">
            W
            {/* Mostra os dados submetidos se existirem */}
            {dadosSubmetidos && (
                <div className="card mt-4">
                    <div className="card-body">
                        <h5 className="card-title">Dados Recebidos</h5>
                        <p><strong>Nome:</strong> {dadosSubmetidos.nome}</p>
                        <p><strong>Email:</strong> {dadosSubmetidos.email}</p>
                        <p><strong>Telefone:</strong> {dadosSubmetidos.telefone}</p>
                        <p><strong>Morada:</strong> {dadosSubmetidos.morada}</p>
                        <p><strong>Código Postal:</strong> {dadosSubmetidos.codigoPostal}</p>
                        <p><strong>Mensagem:</strong> {dadosSubmetidos.mensagem}</p>
                    </div>
                </div>
            )}
        </div>
    );
}
export default Formulario;