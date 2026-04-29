const Teoria = ({ comisionProps, moduloProps }) => {
  return (
    <section className="mb-8">
      <h2 className="text-xl font-bold text-teal-50 mb-2">Teoría de React</h2>
      <p className="text-zinc-200 mb-4">
        React es una biblioteca de JavaScript desarrollada por Facebook para
        construir interfaces de usuario. Se destaca por su enfoque en la
        creación de aplicaciones web de una sola página (SPA) y su capacidad
        para manejar la interfaz de manera eficiente mediante el uso de un DOM
        virtual. React permite a los desarrolladores construir interfaces
        dinámicas y reactivas de forma modular, lo que facilita el desarrollo y
        el mantenimiento de aplicaciones a gran escala.
      </p>
      <h3 className="text-lg font-semibold text-teal-50 mb-1">
        Componentes de React
      </h3>
      <p className="text-zinc-200 mb-4">
        Uno de los conceptos clave en React son los componentes. Un componente
        es una pieza reutilizable de la interfaz de usuario que se encarga de
        representar una parte específica de la pantalla. Los componentes pueden
        ser tan simples como un botón o tan complejos como un formulario
        completo. React permite la creación de componentes tanto de clase como
        funcionales, aunque los componentes funcionales se han vuelto más
        populares con la introducción de los Hooks. Cada componente en React
        puede tener su propio estado (state) y propiedades (props). El estado es
        una forma de almacenar y manejar datos internos del componente, mientras
        que las propiedades son datos que se pasan de un componente padre a un
        componente hijo. Al combinar estos elementos, React permite la creación
        de interfaces interactivas, donde los cambios en los datos se reflejan
        automáticamente en la interfaz de usuario.
      </p>
      <div className="bg-zinc-700 text-cyan-200 rounded p-2 text-sm font-medium inline-block">
        Curso fullstack comisión:{" "}
        <span className="font-bold">{comisionProps}</span>{" "}
        <span className="italic">{moduloProps}</span>
      </div>
    </section>
  );
};

export default Teoria;
