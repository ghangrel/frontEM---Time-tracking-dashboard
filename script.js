
let datos =[]; // array for json
let selector = 'weekly'; //time selector

//function to get the json
async function getDatos() {
    const respuesta = await fetch('./data.json');
    datos = await respuesta.json();

    crearTarjetas(datos); // we create the cards inside the loading function, to ensure the json is loaded
    actualizarTarjetas(selector);
    activarPeriodos();
}

// create the cards.
function crearTarjetas(datos) {
    const container = document.querySelector('.dashboard-grid');
    const template = document.getElementById('card-template');

    datos.forEach((item) => {
        const cloner = template.cloneNode(true);
        const claseTarjeta = item.title.toLowerCase().replace(" ", "-");

        cloner.removeAttribute('id');
        cloner.classList.add(claseTarjeta);
        cloner.querySelector('.title').textContent = item.title;
        container.appendChild(cloner);
    });
    template.remove();
}

//this function actualize the cards hours
function actualizarTarjetas(periodo) {
    const cards = document.querySelectorAll('.data-card');
    cards.forEach((card, index) => {
        const item = datos[index];

        card.querySelector('.current').textContent = `${item.timeframes[periodo].current}hrs`;
        card.querySelector('.previous').textContent = `${textoPeriodoAnterior(periodo)} - ${item.timeframes[periodo].previous}hrs`
    })
}

function activarPeriodos () {
    const periodos = document.querySelectorAll('.period');

    periodos.forEach((periodoElemento) => {
        periodoElemento.addEventListener("click", () => {
            periodos.forEach((p) => {
                p.classList.remove("selected");
            });

            periodoElemento.classList.add("selected");

            const periodo = periodoElemento.textContent.toLowerCase();

            actualizarTarjetas(periodo);
        })
    })
}

function textoPeriodoAnterior(periodo) {
    if (periodo === "daily") {
        return "yesterday";
    }

    if (periodo === "weekly") {
        return "Last Week";
    }

    if (periodo === "monthly") {
        return "Last Month";
    }

}

getDatos();
