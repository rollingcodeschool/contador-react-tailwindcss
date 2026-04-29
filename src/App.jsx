import Contador from "./components/Contador";
import Teoria from "./components/Teoria";

const App = () => {
  const comision = 23;
  const modulo = "módulo 2";

  return (
    <main className="max-w-2xl mx-auto my-8 p-6 bg-teal-900/45  rounded-lg shadow-md border border-zinc-800">
      <h1 className="text-3xl font-bold text-center mb-6 text-blue-100">
        Hola mundo con React + Tailwind CSS
      </h1>
      <Teoria comisionProps={comision} moduloProps={modulo} />
      <Contador />
    </main>
  );
};

export default App;
