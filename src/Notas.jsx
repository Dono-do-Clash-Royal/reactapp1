import React, { useState } from 'react';

function Notas() {
    const [formData, setFormData] = useState({
        nome_do_Aluno: '',
        disciplina: '',
        nota_do_Teste: '',
        percent: '',
        testes: '',
        nota_dos_trabalhos: '',
        trabalhos: '',
        nota_das_Atitudes: ''
    });

    const [resultado, setresultado] = useState('por favor preencha os campos e clique em calcular para obter a nota final');
    const [percent, setPercent] = useState(60);
    const [trabalhos, setTrabalhos] = useState(20);
    const [Atitudes, setAtitudes] = useState(20);

    const [tarefas, setTarefas] = useState([]);
    const [dadosSubmetidos, setDadosSubmetidos] = useState(null);

    if (percent + trabalhos + Atitudes !== 100) {
        setresultado('A soma dos percentuais deve ser igual a 100%');
    } else {
        setresultado(`A Nota final é: ${calcNotaFinal()}`);
    }

    function calcNotaFinal() {

        return notaFinal.toFixed(2);
    }

    function handleSubmit(e) {
        e.preventDefault();
        setDadosSubmetidos(formData);

    }

    function limparFormulario() {
        setFormData({
            nome_do_Aluno: '',
            disciplina: '',
            nota_do_Teste: '',
            percent: '',
            testes: '',
            nota_dos_trabalhos: '',
            trabalhos: '',
            nota_das_Atitudes: '',
            Atitudes: ''
        });
    }

    function newtarefa() {
        limparFormulario();
    }

    function limparLista() {
        setTarefas([]);
        setDadosSubmetidos(null);
    }

    function limparDado(id) {
        setTarefas((prev) => prev.filter((tarefa) => tarefa.id !== id));
    }

    return (
        <div className="container mt-4">
            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col-sm-8 form-group">
                        <label>Nome do Aluno:</label>
                        <input
                            type="text"
                            className="form-control"
                            value={formData.nome_do_Aluno}
                            onChange={(e) => setFormData({ ...formData, nome_do_Aluno: e.target.value })}
                            required
                        />
                    </div>
                    <div className="col-sm-3 form-group">
                        <label>Disciplina:</label>
                        <input
                            type="text"
                            className="form-control"
                            value={formData.disciplina}
                            onChange={(e) => setFormData({ ...formData, disciplina: e.target.value })}
                            required
                        />
                    </div>
                </div>

                <div className="row">
                    <div className="col-sm-3 form-group">
                        <label>Nota dos Testes:</label>
                        <input
                            type="number"
                            className="form-control"
                            value={formData.nota_do_Teste}
                            onChange={(e) => setFormData({ ...formData, nota_do_Teste: e.target.value })}
                            min="0"
                            max="20"
                            step="0.1"
                            required
                        />
                    </div>
                    <div className="col-sm-3 form-group">
                        <label>(%)Testes:</label>
                        <input
                            type="number"
                            className="form-control"
                            value={formData.percent}
                            onChange={(e) => setFormData({ ...formData, percent: e.target.value })}
                            min="0"
                            max="40"
                            step="1.0"
                            required
                        />
                    </div>
                </div>
                <div className="row">
                    <div className="col-sm-3 form-group">
                        <label>Nota dos Trabalhos</label>
                        <input
                            type="number"
                            className="form-control"
                            value={formData.nota_dos_trabalhos}
                            onChange={(e) => setFormData({ ...formData, nota_dos_trabalhos: e.target.value })}
                            min="0"
                            max="20"
                            step="0.1"
                            required
                        />
                    </div>
                    <div className="col-sm-3 form-group">
                        <label>(%)Trabalhos:</label>
                        <input
                            type="number"
                            className="form-control"
                            value={formData.trabalhos}
                            onChange={(e) => setFormData({ ...formData, trabalhos: e.target.value })}
                            min="0"
                            max="40"
                            step="1.0"
                            required
                        />
                    </div>
                </div>

                <div className="row">
                    <div className="col-sm-3 form-group">
                        <label>Nota das Atitudes:</label>
                        <input
                            type="number"
                            className="form-control"
                            value={formData.nota_das_Atitudes}
                            onChange={(e) => setFormData({ ...formData, nota_das_Atitudes: e.target.value })}
                            min="0"
                            max="20"
                            step="1.0"
                            required
                        />
                    </div>
                    <div className="col-sm-3 form-group">
                        <label>(%)Atitudes:</label>
                        <input
                            type="number"
                            className="form-control"
                            value={formData.Atitudes}
                            onChange={(e) => setFormData({ ...formData, Atitudes: e.target.value })}
                            min="0"
                            max="20"
                            step="1.0"
                            required
                        />
                    </div>
                </div>


                <button type="button" className="btn btn-primary mr-2">Calcular</button>
                <button type="button" className="btn btn-danger mr-2"
                    onClick={limparFormulario}>Limpar</button>
            </form>



            <div className="col-12 mt-4">
                {dadosSubmetidos && (
                    <div className="card mt-4">
                        <div className="card-body">
                            <h5 className="card-title">Dados Recebidos</h5>
                            <p><strong>Nome do Aluno:</strong> {dadosSubmetidos.nome_do_Aluno}</p>
                            <p><strong>Disciplina:</strong> {dadosSubmetidos.disciplina}</p>
                            <p><strong>Nota do Teste:</strong> {dadosSubmetidos.nota_do_Teste}</p>
                            <p><strong>Percent:</strong> {dadosSubmetidos.percent}</p>
                            <p><strong>Testes:</strong> {dadosSubmetidos.testes}</p>
                            <p><strong>Trabalhos:</strong> {dadosSubmetidos.trabalhos}</p>
                            <p><strong>Nota dos Trabalhos:</strong> {dadosSubmetidos.nota_dos_trabalhos}</p>
                            <p><strong>Atitudes:</strong> {dadosSubmetidos.nota_das_Atitudes}</p>
                        </div>
                    </div>
                )}

                <ul className="list-group mt-4">
                    {tarefas.map((tarefa) => (
                        <li key={tarefa.id} className="list-group-item">
                            <h5>{tarefa.nome_do_Aluno}</h5>
                            <p><strong>Disciplina:</strong> {tarefa.disciplina}</p>
                            <p><strong>Nota do Teste:</strong> {tarefa.nota_do_Teste}</p>
                            <p><strong>Percent:</strong> {tarefa.percent}</p>
                            <p>{tarefa.testes}</p>
                            <button type="button" className="btn btn-outline-danger" onClick={() => limparDado(tarefa.id)}>
                                Eliminar
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default Notas;
