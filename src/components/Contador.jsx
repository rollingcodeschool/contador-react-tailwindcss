import { useState } from "react";

const Contador = () => {
  const [numero, setNumero] = useState(0);

  return (
    <section className="border-2 border-cyan-900 rounded-xl text-center p-6 bg-zinc-800 shadow mb-6">
      <h2 className="text-2xl font-semibold mb-2 text-cyan-300">Contador</h2>
      <p className="text-4xl font-mono text-cyan-400 mb-4">{numero}</p>
      <div className="flex justify-center gap-4">
        <button
          className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-4 rounded transition"
          onClick={() => setNumero(numero + 1)}
        >
          +
        </button>
        <button
          className="bg-pink-600 hover:bg-pink-500 text-white font-bold py-2 px-4 rounded transition"
          onClick={() => setNumero(numero - 1)}
        >
          -
        </button>
      </div>
    </section>
  );
};

export default Contador;
