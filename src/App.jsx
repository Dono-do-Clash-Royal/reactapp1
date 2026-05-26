import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'



function App() {

  return (

    <div className="container mt-4">

        <p class="h1">Cálculo de Nota Final</p>
        <p class="h1">Dados do Aluno</p>

function Tabelas() {
    // Estado único "formData" guarda todos os campos do formulário num objeto
    const [formData, setFormData] = useState({
        nome_do_Aluno: '',
        nota_do_Teste: '',
        (%)testes: '',
        nota_dos_trabalhos: '',
        (%)trabalhos: '',
        nota_das_Atitudes: ''
        (%)trabalhos: ''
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
        setFormData({ nome_do_Aluno: '', nota_do_Teste: '', (%)testes: '', nota_dos_trabalhos: '', (%)trabalhos: '', nota_das_Atitudes: '' });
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
                        <p><strong>Nome do Aluno:</strong> {dadosSubmetidos.nome_do_Aluno}</p>
                        <p><strong>Nota do Teste:</strong> {dadosSubmetidos.nota_do_Teste}</p>
                        <p><strong>(%):</strong> {dadosSubmetidos.(%)testes}</p>
                        <p><strong>Nota dos Trabalhos:</strong> {dadosSubmetidos.nota_dos_trabalhos}</p>
                        <p><strong>(%):</strong> {dadosSubmetidos.(%)trabalhos}</p>
                        <p><strong>Nota das Atitudes:</strong> {dadosSubmetidos.nota_das_Atitudes}</p>
                    </div>
                </div>
            )}
        </div>
    );
}

    </div>
  );
}

export default App