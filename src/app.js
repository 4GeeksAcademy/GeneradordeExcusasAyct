let who = ['Un gato cósmico', 'El vecino cotilla', 'Pepita Pérez', 'Un cerdo volador'];
let action = ['se comió', 'incendió', 'robó', 'lanzó'];
let what = ['mi tarea', 'mis llaves', 'mi libro', 'mi móvil'];
let when = ['antes de clase', 'mientras dormía', 'mientras hacía ejercicio', 'mientras cenaba', 'cuando estaba en el baño'];

function ExcusasRandom() {

  let whoRandom = who[Math.floor(Math.random() * who.length)]
  let actionRandom = action[Math.floor(Math.random() * action.length)]
  let whatRandom = what[Math.floor(Math.random() * what.length)]
  let whenRandom = when[Math.floor(Math.random() * when.length)]
  
  return `${whoRandom} ${actionRandom} ${whatRandom} ${whenRandom}`;
}

window.onload = function () {
    document.getElementById("excuse").innerHTML = ExcusasRandom();
}