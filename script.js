// ======================================
// REFERENCIAS
// ======================================

const bienvenida = document.getElementById("pantallaBienvenida");
const contador = document.getElementById("pantallaContador");
const quiz = document.getElementById("pantallaQuiz");
const razones = document.getElementById("pantallaRazones");
const carta = document.getElementById("pantallaCarta");

const musica = document.getElementById("musica");

const numeroPregunta = document.getElementById("numeroPregunta");
const pregunta = document.getElementById("pregunta");
const opciones = document.getElementById("opciones");

const contadorDias = document.getElementById("dias");

// ======================================
// VARIABLES
// ======================================

let preguntaActual = 0;
let puntaje = 0;

// ======================================
// PREGUNTAS
// ======================================

const preguntas = [

{
    pregunta:"¿En qué año nos conocimos?",
    opciones:["2021","2022","2023","2024"],
    correcta:1
},

{
    pregunta:"¿Cuál fue el primer detalle que recuerdas que te di?",
    opciones:["Flores","Playlist","Chocolate","Peluche"],
    correcta:0
},

{
    pregunta:"¿En qué concierto fue la última vez que nos vimos?",
    opciones:["Sayonara Tour","Ferxxocalipsis","Mora","Rauw"],
    correcta:0
},

{
    pregunta:"¿Qué hicimos una tarde que siempre recuerdo con cariño?",
    opciones:[
        "Fuimos a cine",
        "Hicimos un postre",
        "Jugamos bolos",
        "Fuimos a comer pizza"
    ],
    correcta:1
},

{
    pregunta:"¿Qué intento hacer cada cumpleaños tuyo?",
    opciones:[
        "Olvidarlo",
        "Siempre tener un detalle",
        "No escribir",
        "Comprar ropa"
    ],
    correcta:1
}

];

// ======================================
// BOTÓN COMENZAR
// ======================================

document.getElementById("btnComenzar").addEventListener("click",()=>{

    musica.volume=0;

    musica.play();

    let volumen=0;

    const fade=setInterval(()=>{

        volumen+=0.01;

        musica.volume=volumen;

        if(volumen>=0.12){

            clearInterval(fade);

        }

    },180);

    bienvenida.classList.add("oculto");

    contador.classList.remove("oculto");

    calcularDias();

});

// ======================================
// BOTÓN CONTINUAR
// ======================================

document.getElementById("btnContinuar").addEventListener("click",()=>{

    contador.classList.add("oculto");

    quiz.classList.remove("oculto");

    preguntaActual=0;

    puntaje=0;

    mostrarPregunta();

});

// ======================================
// CONTADOR
// ======================================

function calcularDias(){

    const inicio=new Date("2025-03-20");
    const fin=new Date("2026-08-23");

    const total=Math.floor(
        (fin-inicio)/(1000*60*60*24)
    );

    let actual=0;

    contadorDias.textContent="0";

    const animacion=setInterval(()=>{

        actual++;

        contadorDias.textContent=actual;

        if(actual>=total){

            clearInterval(animacion);

        }

    },8);

}

// ======================================
// MOSTRAR PREGUNTA
// ======================================

function mostrarPregunta(){

    const dato=preguntas[preguntaActual];

    numeroPregunta.textContent=
    `Pregunta ${preguntaActual+1} de ${preguntas.length}`;

    pregunta.textContent=dato.pregunta;

    opciones.innerHTML="";

    dato.opciones.forEach((texto,index)=>{

        const div=document.createElement("div");

        div.className="opcion";

        div.textContent=texto;

        div.addEventListener("click",()=>{

            responder(index);

        });

        opciones.appendChild(div);

    });

}

// ======================================
// RESPONDER
// ======================================

function responder(opcion){

    if(opcion===preguntas[preguntaActual].correcta){

        puntaje++;

    }

    preguntaActual++;

    if(preguntaActual<preguntas.length){

        mostrarPregunta();

    }else{

        finalizarQuiz();

    }

}

// ======================================
// FINAL QUIZ
// ======================================

function finalizarQuiz(){

    quiz.classList.add("oculto");

    razones.classList.remove("oculto");

    iniciarRazones();

}
// ======================================
// REFERENCIAS CARTA Y RAZONES
// ======================================

const numeroRazon = document.getElementById("numeroRazon");
const textoRazon = document.getElementById("textoRazon");
const btnSiguienteRazon = document.getElementById("btnSiguienteRazon");

const textoCarta = document.getElementById("textoCarta");
const collage = document.getElementById("collageFinal");

// ======================================
// 20 RAZONES
// ======================================

const listaRazones=[

"Porque siempre encontrabas una forma de hacerme sonreír.",

"Porque los pequeños momentos contigo terminaron siendo grandes recuerdos.",

"Porque contigo aprendí que una conversación podía durar horas sin sentirse pesada.",

"Porque siempre admiré tu forma de ver muchas cosas.",

"Porque me enseñaste que un detalle sencillo podía significar mucho.",

"Porque nuestras canciones siempre tendrán un significado especial.",

"Porque incluso los silencios contigo eran cómodos.",

"Porque me motivaste a intentar ser una mejor persona.",

"Porque cada cumpleaños tuyo me daban ganas de hacer algo especial.",

"Porque nunca voy a olvidar el Sayonara Tour.",

"Porque todavía sonrío cuando recuerdo algunos momentos contigo.",

"Porque fuiste parte de una etapa muy importante de mi vida.",

"Porque gracias a ti conocí una versión diferente de mí.",

"Porque aprendí a valorar más los pequeños detalles.",

"Porque me dejaste recuerdos que siguen acompañándome.",

"Porque nunca quise que esta historia terminara con rencor.",

"Porque incluso con el paso del tiempo sigo deseando que seas feliz.",

"Porque me enseñaste que algunas personas llegan para cambiarte.",

"Porque siempre voy a agradecer que nuestros caminos se cruzaran.",

"Porque, sin importar dónde nos lleve la vida, siempre recordaré con cariño todo lo que vivimos."

];

let razonActual=0;

// ======================================
// INICIAR RAZONES
// ======================================

function iniciarRazones(){

    razonActual=0;

    mostrarRazon();

}

// ======================================
// MOSTRAR RAZÓN
// ======================================

function mostrarRazon(){

    numeroRazon.textContent=`Razón #${razonActual+1}`;

    textoRazon.textContent=listaRazones[razonActual];

    if(razonActual===listaRazones.length-1){

        btnSiguienteRazon.textContent="Leer la carta ❤️";

    }else{

        btnSiguienteRazon.textContent="Siguiente razón";

    }

}

// ======================================
// BOTÓN RAZONES
// ======================================

btnSiguienteRazon.addEventListener("click",()=>{

    razonActual++;

    if(razonActual<listaRazones.length){

        mostrarRazon();

    }else{

        razones.classList.add("oculto");

        carta.classList.remove("oculto");

        escribirCarta();

    }

});

// ======================================
// CARTA
// ======================================

const mensaje=`Feliz cumpleaños, Angela.

Si llegaste hasta aquí, gracias por regalarme unos minutos de tu tiempo.

Quería hacerte un detalle diferente este año. No algo comprado, sino algo construido poco a poco. Mientras hacía esta página recordé conversaciones, momentos, canciones y muchas cosas que me hicieron sonreír.

Han pasado muchos días desde la última vez que nos vimos, y aunque el tiempo cambia a las personas y a las historias, hay recuerdos que siguen teniendo un lugar especial.

Gracias por todas las risas, por las conversaciones que parecían no terminar nunca, por los conciertos, por las fotos y por esos pequeños momentos que terminaron convirtiéndose en grandes recuerdos para mí.

No hice esta página para pedirte algo, ni para hacerte sentir responsable de nada. La hice porque quería que, al menos por unos minutos, pudieras recorrer conmigo una parte bonita de nuestra historia.

Hay personas que llegan para quedarse, y otras que llegan para dejar algo bonito. Nunca he sabido en cuál de esas historias estamos, pero siempre voy a agradecer que nuestros caminos se hayan cruzado.

Ojalá este nuevo año te traiga mucha tranquilidad, personas que te quieran bonito, sueños que se cumplan y muchos motivos para sonreír.

Y si algún día vuelves a escuchar alguna de las canciones que compartimos, espero que también recuerdes esta pequeña página con una sonrisa.

Gracias por formar parte de una etapa muy importante de mi vida.

Feliz cumpleaños.

Con cariño,

Adrián ❤️`;

// ======================================
// EFECTO MÁQUINA
// ======================================

function escribirCarta(){

    textoCarta.textContent="";

    collage.classList.remove("visible");

    let i=0;

    const velocidad=22;

    const maquina=setInterval(()=>{

        textoCarta.textContent+=mensaje.charAt(i);

        i++;

        if(i>=mensaje.length){

            clearInterval(maquina);

            setTimeout(()=>{

                collage.classList.add("visible");

            },2000);

        }

    },velocidad);

}