import React, { useState } from 'react';

function Notas() {

    // Estado único "formData" guarda todos os campos do formulário num objeto
    const [formData, setFormData] = useState({
        nome_do_Aluno: '',
        nota_do_Teste: '',
        testes: '',
        nota_dos_trabalhos: '',
        trabalhos: '',
        nota_das_Atitudes: ''
    });

    const [tarefas, setTarefas] = useState([]);

    // Guarda os dados submetidos (para mostrar depois do envio)
    const [dadosSubmetidos, setDadosSubmetidos] = useState(null);


    // Esta função é chamada quando o formulário é submetido
    function handleSubmit(e) {
        e.preventDefault(); // impede o recarregamento da página
        setDadosSubmetidos(formData); // guarda os dados preenchidos

        const novaTarefa = {
            nome_do_Aluno: formData.nome_do_Aluno,
            nota_do_Teste: formData.nota_do_Teste,
            testes: formData.testes,
            nota_dos_trabalhos: formData.nota_dos_trabalhos,
            trabalhos: formData.trabalhos,
            nota_das_Atitudes: formData.nota_das_Atitudes
        };
        setTarefas([...tarefas, novaTarefa]);
    }

    return (
        <div className="mt-4 row">
            <div className="col-6">
                <form onSubmit={handleSubmit}>
                    {/* Cada campo é controlado — o valor vem do estado React */}
                    <div className="form-group">
                        <label>Nome do Aluno</label>
                        <input type="text" className="form-control" value={formData.nome_do_Aluno} onChange={(e) =>

                            setFormData({ ...formData, nome_do_Aluno: e.target.value })} required />
                    </div>
                    <div className="form-group">
                        <label>Nota do Teste</label>
                        <input type="number" className="form-control" value={formData.nota_do_Teste} onChange={(e) =>

                            setFormData({ ...formData, nota_do_Teste: e.target.value })} required />
                    </div>
                    <div className="form-group">
                        <label>Testes</label>
                        <input type="text" className="form-control" value={formData.testes} onChange={(e) =>

                            setFormData({ ...formData, testes: e.target.value })} />
                    </div>
                        <label>Trabalhos</label>
                        <input type="text" className="form-control" value={formData.trabalhos} onChange={(e) =>

                            setFormData({ ...formData, trabalhos: e.target.value })} />
                    </div>
                    <div className="form-group">
                        <label>Nota dos Trabalhos</label>
                        <input type="number" className="form-control" value={formData.nota_dos_trabalhos} onChange={(e) =>

                            setFormData({ ...formData, nota_dos_trabalhos: e.target.value })} />
                    </div>
                    <div className="form-group">
                        <label>Atitudes</label>
                        <input type="text" className="form-control" value={formData.nota_das_Atitudes} onChange={(e) =>

                            setFormData({ ...formData, nota_das_Atitudes: e.target.value })} />
                    </div>

                    {/* Botões de ação */}
                    <button className="btn btn-success mr-2">Enviar</button>

                    <button type="button" className="btn btn-outline-secondary mr-2"
                        onClick={limparFormulario}>Limpar</button>

                    <button type="button" className="btn btn-outline-warning mr-2"
                        onClick={newtarefa}>Nova Tarefa</button>

                    <button type="button" className="btn btn-outline-danger mr-2"
                        onClick={limparLista}>Limpar lista</button>

                </form>
            </div>





            <div className="col-6">
                {dadosSubmetidos && (
                    <div className="card mt-4">
                        <div className="card-body">
                            <h5 className="card-title">Dados Recebidos</h5>
                            <p><strong>Nome do Aluno:</strong> {dadosSubmetidos.nome_do_Aluno}</p>
                            <p><strong>Nota do Teste:</strong> {dadosSubmetidos.nota_do_Teste}</p>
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
                            <p>{tarefa.nota_do_Teste}</p>
                            <p>{tarefa.testes}</p>
                            <button type="button" className="btn btn-outline-danger"
                                onClick={() => limparDado(tarefa.id)}>Eliminar</button>
                        </li>
              ))}
                </ul>
            </div>

}



export default Notas;

