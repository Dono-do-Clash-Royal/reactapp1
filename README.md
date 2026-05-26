npm run dev


import Mensagem from './Mensagem';
import Alerta from './Alerta';
import Contador from './Contador'
import Formulario from './Formulario'
//import Tarefas from './Tarefas'
//import Notas from './Notas'
          <h1 className="text-center text-primary">Olá React!</h1>
      <p className="lead text-center">
        Este é o teu primeiro componente React.
      </p>
      {/* Evento onClick em React usa camelCase e chama uma função */}
      <button
        className="btn btn-success d-block mx-auto"
        onClick={() => alert('Olá, João Xavier!')}
      >
        Clica-me!
      </button>

      <Contador />

      {/* Cada componente recebe props diferentes */}
      {/* <Mensagem mytext="Bem-vindo à tua primeira aplicação React!" /> */}
      {/* <Mensagem mytext="Os componentes permitem reutilizar código!" /> */}

       {/*<Alerta tipo="success" texto="O meu novo alerta!" />   
      /*<Alerta tipo="warning" texto="O meu menos novo alerta!" />   
      /<Alerta tipo="danger" texto="O meu nada novo alerta!" />*


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
