//ARREGLO PROPIEDADES VENTA
const propiedades_venta = [
    {
        id: 'pv1',
        nombre: 'Casa familiar en venta con patio y estacionamiento en sector residencial',
        src: 'assets/img/propiedades/1.jpg',
        descripcion: 'Casa en venta en Miami con diseño moderno, amplios espacios interiores, jardín privado y excelente conectividad a zonas comerciales y colegios. Propiedad ideal para familias que buscan confort, seguridad y alta valorización',
        ubicacion: 'Coral Gables, Miami, FL – 4200 SW 8th St',
        habitaciones: "🛏️ 4 habitaciones",
        baños: "🛁 4 baños",
        est: "🅿️ Incluye estacionamiento",
        superficie: "175 m²",
        costo: 890000,
        smoke: true,
        pets: true,
        btn: "COTIZAR"
    },
    {
        id: 'pv2',
        nombre: 'Departamento en venta con excelente conectividad y áreas comunes modernas',
        src: 'assets/img/propiedades/3.jpg',
        descripcion: 'Departamento en venta en Miami con ubicación estratégica, áreas comunes de primer nivel, gimnasio y piscina. Ideal para vivir o invertir cerca de centros financieros y vías principales',
        ubicacion: 'Downtown Miami, FL – 1200 Brickell Bay Dr',
        habitaciones: "🛏️ 2 habitaciones",
        baños: "🛁 2 baños",
        est: "🅿️ Incluye estacionamiento",
        superficie: "75 m²",
        costo: 520000,
        smoke: true,
        pets: true,
        btn: "COTIZAR"
    },
    {
        id: 'pv3',
        nombre: 'Casa en condominio privado en venta, seguridad 24/7 y áreas verdes',
        src: 'assets/img/propiedades/2.jpg',
        descripcion: 'Casa residencial en venta en Miami con arquitectura contemporánea, patio trasero, estacionamiento privado y acceso rápido a autopistas. Excelente opción para quienes buscan privacidad y calidad de vida',
        ubicacion: 'Doral, Miami, FL – 7800 NW 25th St',
        habitaciones: "🛏️ 3 habitaciones",
        baños: "🛁 2 baños",
        est: "🅿️ Incluye estacionamiento",
        superficie: "180 m²",
        costo: 640000,
        smoke: true,
        pets: true,
        btn: "COTIZAR"
    },
    {
        id: 'pv4',
        nombre: 'Casa familiar en venta con patio y estacionamiento en sector residencial',
        src: 'assets/img/propiedades/1.jpg',
        descripcion: 'Casa en venta en Miami con diseño moderno, amplios espacios interiores, jardín privado y excelente conectividad a zonas comerciales y colegios. Propiedad ideal para familias que buscan confort, seguridad y alta valorización',
        ubicacion: 'Coral Gables, Miami, FL – 4200 SW 8th St',
        habitaciones: "🛏️ 4 habitaciones",
        baños: "🛁 4 baños",
        est: "🅿️ Incluye estacionamiento",
        superficie: "175 m²",
        costo: 890000,
        smoke: true,
        pets: true,
        btn: "COTIZAR"
    },
    {
        id: 'pv5',
        nombre: 'Departamento en venta con excelente conectividad y áreas comunes modernas',
        src: 'assets/img/propiedades/3.jpg',
        descripcion: 'Departamento en venta en Miami con ubicación estratégica, áreas comunes de primer nivel, gimnasio y piscina. Ideal para vivir o invertir cerca de centros financieros y vías principales',
        ubicacion: 'Downtown Miami, FL – 1200 Brickell Bay Dr',
        habitaciones: "🛏️ 2 habitaciones",
        baños: "🛁 2 baños",
        est: "🅿️ Incluye estacionamiento",
        superficie: "75 m²",
        costo: 520000,
        smoke: true,
        pets: true,
        btn: "COTIZAR"
    },
    {
        id: 'pv6',
        nombre: 'Casa en condominio privado en venta, seguridad 24/7 y áreas verdes',
        src: 'assets/img/propiedades/2.jpg',
        descripcion: 'Casa residencial en venta en Miami con arquitectura contemporánea, patio trasero, estacionamiento privado y acceso rápido a autopistas. Excelente opción para quienes buscan privacidad y calidad de vida',
        ubicacion: 'Doral, Miami, FL – 7800 NW 25th St',
        habitaciones: "🛏️ 3 habitaciones",
        baños: "🛁 2 baños",
        est: "🅿️ Incluye estacionamiento",
        superficie: "180 m²",
        costo: 640000,
        smoke: true,
        pets: true,
        btn: "COTIZAR"
    },
    {
        id: 'pv7',
        nombre: 'Casa familiar en venta con patio y estacionamiento en sector residencial',
        src: 'assets/img/propiedades/1.jpg',
        descripcion: 'Casa en venta en Miami con diseño moderno, amplios espacios interiores, jardín privado y excelente conectividad a zonas comerciales y colegios. Propiedad ideal para familias que buscan confort, seguridad y alta valorización',
        ubicacion: 'Coral Gables, Miami, FL – 4200 SW 8th St',
        habitaciones: "🛏️ 4 habitaciones",
        baños: "🛁 4 baños",
        est: "🅿️ Incluye estacionamiento",
        superficie: "175 m²",
        costo: 890000,
        smoke: true,
        pets: true,
        btn: "COTIZAR"
    },
    {
        id: 'pv8',
        nombre: 'Departamento en venta con excelente conectividad y áreas comunes modernas',
        src: 'assets/img/propiedades/3.jpg',
        descripcion: 'Departamento en venta en Miami con ubicación estratégica, áreas comunes de primer nivel, gimnasio y piscina. Ideal para vivir o invertir cerca de centros financieros y vías principales',
        ubicacion: 'Downtown Miami, FL – 1200 Brickell Bay Dr',
        habitaciones: "🛏️ 2 habitaciones",
        baños: "🛁 2 baños",
        est: "🅿️ Incluye estacionamiento",
        superficie: "75 m²",
        costo: 520000,
        smoke: true,
        pets: true,
        btn: "COTIZAR"
    },
    {
        id: 'pv9',
        nombre: 'Casa en condominio privado en venta, seguridad 24/7 y áreas verdes',
        src: 'assets/img/propiedades/2.jpg',
        descripcion: 'Casa residencial en venta en Miami con arquitectura contemporánea, patio trasero, estacionamiento privado y acceso rápido a autopistas. Excelente opción para quienes buscan privacidad y calidad de vida',
        ubicacion: 'Doral, Miami, FL – 7800 NW 25th St',
        habitaciones: "🛏️ 3 habitaciones",
        baños: "🛁 2 baños",
        est: "🅿️ Incluye estacionamiento",
        superficie: "180 m²",
        costo: 640000,
        smoke: true,
        pets: true,
        btn: "COTIZAR"
    },
]


let html = "";
let contador = 0;

for (let propiedad of propiedades_venta) {
     if (contador === 3) {
        break;
    }

    let smokeInfo = propiedad.smoke
    ? { texto: 'Permitido fumar', icono: '🚬' }
    : { texto: 'No se permite fumar', icono: '🚭' };

    let petsInfo = propiedad.pets
    ? { texto: 'Mascotas permitidas', icono: '🐶' }
    : { texto: 'No se permiten mascotas', icono: '🚫🐾' };


    html += `<div id="${propiedad.id}" class="propiedad">
                <img src="${propiedad.src}" alt="Foto profesional de propiedad en Miami">
                <h4> ${propiedad.nombre} </h4>
                <p> ${propiedad.descripcion} </p>
                <p class="ubicacion"> ${propiedad.ubicacion} </p>
                <p> ${propiedad.habitaciones} </p>
                <p> ${propiedad.baños} </p>
                <p> ${propiedad.est} </p>
                <p> ${propiedad.superficie} </p>
                <p class="precio">Precio: <span class="precio-numero">$${propiedad.costo.toLocaleString('en-US')} USD</span></p>

               <!-- enlace para abrir la modal -->
                <p class="ver-condiciones"
                data-smoke-text="${smokeInfo.texto}"
                data-smoke-icon="${smokeInfo.icono}"
                data-pets-text="${petsInfo.texto}"
                data-pets-icon="${petsInfo.icono}">
                    Ver condiciones de la propiedad
                </p>

                <a href="#" class="btn-cotizar">${propiedad.btn}</a>
            </div>`;

    contador++;
}

const propiedadVenta = document.querySelector("#propiedades__ventas");
propiedadVenta.innerHTML = html;

//LÓGICA MODAL 
// Seleccionamos todos los enlaces para ver condiciones
const linksCondiciones = document.querySelectorAll('.ver-condiciones');

// Recorremos cada enlace
linksCondiciones.forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const smokeText = this.dataset.smokeText;
        const smokeIcon = this.dataset.smokeIcon;
        const petsText = this.dataset.petsText;
        const petsIcon = this.dataset.petsIcon;

        document.querySelector('.modal-smoke').innerHTML = `${smokeIcon} ${smokeText}`;
        document.querySelector('.modal-pets').innerHTML = `${petsIcon} ${petsText}`;
        document.querySelector('.modal-overlay').classList.add('active');
    });
});

// Cerrar modal
document.querySelector('.modal-close').addEventListener('click', () => {
    document.querySelector('.modal-overlay').classList.remove('active');
});

// Cerrar modal al hacer click fuera de la caja
document.querySelector('.modal-overlay').addEventListener('click', function (e) {
    if (e.target === this) {
        this.classList.remove('active');
    }
});



//ARREGLO PROPIEDADES ALQUILER
const propiedades_alquiler = [
    {
        id: 'pa1',
        nombre: 'Departamento moderno en alquiler con vista al centro y amenities premium',
        src: 'assets/img/propiedades/5.jpg',
        descripcion: 'Departamento en alquiler en el centro de la ciudad con diseño moderno, amplios espacios, balcón con vista urbana y acceso a gimnasio, piscina y áreas comunes premium. Ideal para quienes buscan comodidad y estilo de vida urbano',
        ubicacion: 'Coconut Grove, Miami, FL – 3200 Grand Ave',
        habitaciones: "🛏️ 2 habitaciones",
        baños: "🛁 1 baños",
        est: "❌🅿️ No incluye estacionamiento",
        superficie: "75 m²",
        costo: 2200,
        smoke: true,
        pets: false,
        btn: "COTIZAR"
    },
    {
        id: 'pa2',
        nombre: 'Departamento céntrico en alquiler, cerca de transporte y zonas comerciales',
        src: 'assets/img/propiedades/6.jpg',
        descripcion: 'Departamento en alquiler ubicado estratégicamente cerca de transporte público y centros comerciales. Cuenta con sala amplia, cocina equipada y espacios funcionales. Perfecto para profesionales o familias pequeñas que buscan conveniencia y accesibilidad',
        ubicacion: 'Wynwood, Miami, FL – 250 NW 27th St',
        habitaciones: "🛏️ 3 habitaciones",
        baños: "🛁 2 baños",
        est: "🅿️ Incluye estacionamiento",
        superficie: "120 m²",
        costo: 3200,
        smoke: false,
        pets: false,
        btn: "COTIZAR"
    },
    {
        id: 'pa3',
        nombre: 'Casa familiar en alquiler con jardín privado y estacionamiento seguro',
        src: 'assets/img/propiedades/8.jpg',
        descripcion: 'Casa en alquiler con amplio jardín, patio trasero y estacionamiento privado en zona residencial tranquila. Diseño acogedor y funcional, cercana a colegios y servicios. Ideal para familias que valoran seguridad, confort y privacidad',
        ubicacion: 'Edgewater, Miami, FL – 3700 Biscayne Blvd',
        habitaciones: "🛏️ 4 habitaciones",
        baños: "🛁 3 baños",
        est: "🅿️ Incluye estacionamiento",
        superficie: "220 m²",
        costo: 5200,
        smoke: true,
        pets: true,
        btn: "COTIZAR"
    },
    {
        id: 'pa1',
        nombre: 'Departamento moderno en alquiler con vista al centro y amenities premium',
        src: 'assets/img/propiedades/5.jpg',
        descripcion: 'Departamento en alquiler en el centro de la ciudad con diseño moderno, amplios espacios, balcón con vista urbana y acceso a gimnasio, piscina y áreas comunes premium. Ideal para quienes buscan comodidad y estilo de vida urbano',
        ubicacion: 'Coconut Grove, Miami, FL – 3200 Grand Ave',
        habitaciones: "🛏️ 2 habitaciones",
        baños: "🛁 1 baños",
        est: "❌🅿️ No incluye estacionamiento",
        superficie: "75 m²",
        costo: 2200,
        smoke: true,
        pets: false,
        btn: "COTIZAR"
    },
    {
        id: 'pa2',
        nombre: 'Departamento céntrico en alquiler, cerca de transporte y zonas comerciales',
        src: 'assets/img/propiedades/6.jpg',
        descripcion: 'Departamento en alquiler ubicado estratégicamente cerca de transporte público y centros comerciales. Cuenta con sala amplia, cocina equipada y espacios funcionales. Perfecto para profesionales o familias pequeñas que buscan conveniencia y accesibilidad',
        ubicacion: 'Wynwood, Miami, FL – 250 NW 27th St',
        habitaciones: "🛏️ 3 habitaciones",
        baños: "🛁 2 baños",
        est: "🅿️ Incluye estacionamiento",
        superficie: "120 m²",
        costo: 3200,
        smoke: false,
        pets: false,
        btn: "COTIZAR"
    },
    {
        id: 'pa3',
        nombre: 'Casa familiar en alquiler con jardín privado y estacionamiento seguro',
        src: 'assets/img/propiedades/8.jpg',
        descripcion: 'Casa en alquiler con amplio jardín, patio trasero y estacionamiento privado en zona residencial tranquila. Diseño acogedor y funcional, cercana a colegios y servicios. Ideal para familias que valoran seguridad, confort y privacidad',
        ubicacion: 'Edgewater, Miami, FL – 3700 Biscayne Blvd',
        habitaciones: "🛏️ 4 habitaciones",
        baños: "🛁 3 baños",
        est: "🅿️ Incluye estacionamiento",
        superficie: "220 m²",
        costo: 5200,
        smoke: true,
        pets: true,
        btn: "COTIZAR"
    },
    {
        id: 'pa1',
        nombre: 'Departamento moderno en alquiler con vista al centro y amenities premium',
        src: 'assets/img/propiedades/5.jpg',
        descripcion: 'Departamento en alquiler en el centro de la ciudad con diseño moderno, amplios espacios, balcón con vista urbana y acceso a gimnasio, piscina y áreas comunes premium. Ideal para quienes buscan comodidad y estilo de vida urbano',
        ubicacion: 'Coconut Grove, Miami, FL – 3200 Grand Ave',
        habitaciones: "🛏️ 2 habitaciones",
        baños: "🛁 1 baños",
        est: "❌🅿️ No incluye estacionamiento",
        superficie: "75 m²",
        costo: 2200,
        smoke: true,
        pets: false,
        btn: "COTIZAR"
    },
    {
        id: 'pa2',
        nombre: 'Departamento céntrico en alquiler, cerca de transporte y zonas comerciales',
        src: 'assets/img/propiedades/6.jpg',
        descripcion: 'Departamento en alquiler ubicado estratégicamente cerca de transporte público y centros comerciales. Cuenta con sala amplia, cocina equipada y espacios funcionales. Perfecto para profesionales o familias pequeñas que buscan conveniencia y accesibilidad',
        ubicacion: 'Wynwood, Miami, FL – 250 NW 27th St',
        habitaciones: "🛏️ 3 habitaciones",
        baños: "🛁 2 baños",
        est: "🅿️ Incluye estacionamiento",
        superficie: "120 m²",
        costo: 3200,
        smoke: false,
        pets: false,
        btn: "COTIZAR"
    },
    {
        id: 'pa3',
        nombre: 'Casa familiar en alquiler con jardín privado y estacionamiento seguro',
        src: 'assets/img/propiedades/8.jpg',
        descripcion: 'Casa en alquiler con amplio jardín, patio trasero y estacionamiento privado en zona residencial tranquila. Diseño acogedor y funcional, cercana a colegios y servicios. Ideal para familias que valoran seguridad, confort y privacidad',
        ubicacion: 'Edgewater, Miami, FL – 3700 Biscayne Blvd',
        habitaciones: "🛏️ 4 habitaciones",
        baños: "🛁 3 baños",
        est: "🅿️ Incluye estacionamiento",
        superficie: "220 m²",
        costo: 5200,
        smoke: true,
        pets: true,
        btn: "COTIZAR"
    },
]


let html2 = "";
let contador2 = 0;

for (let propiedad of propiedades_alquiler) {
     if (contador2 === 3) {
        break;
    }

    let smokeInfo = propiedad.smoke
    ? { texto: 'Permitido fumar', icono: '🚬' }
    : { texto: 'No se permite fumar', icono: '🚭' };

    let petsInfo = propiedad.pets
    ? { texto: 'Mascotas permitidas', icono: '🐶' }
    : { texto: 'No se permiten mascotas', icono: '🚫🐾' };


    html2 += `<div id="${propiedad.id}" class="propiedad">
                <img src="${propiedad.src}" alt="Foto profesional de propiedad en Miami">
                <h4> ${propiedad.nombre} </h4>
                <p> ${propiedad.descripcion} </p>
                <p class="ubicacion"> ${propiedad.ubicacion} </p>
                <p> ${propiedad.habitaciones} </p>
                <p> ${propiedad.baños} </p>
                <p> ${propiedad.est} </p>
                <p> ${propiedad.superficie} </p>
                <p class="precio">Precio: <span class="precio-numero">$${propiedad.costo.toLocaleString('en-US')} USD/Mes</span></p>

                <!-- enlace para abrir la modal -->
                <p class="ver-condiciones"
                data-smoke-text="${smokeInfo.texto}"
                data-smoke-icon="${smokeInfo.icono}"
                data-pets-text="${petsInfo.texto}"
                data-pets-icon="${petsInfo.icono}">
                    Ver condiciones de la propiedad
                </p>

                <a href="#" class="btn-cotizar">${propiedad.btn}</a>
            </div>`;

    contador2++;
}

const propiedadAlquiler = document.querySelector("#propiedades__alquiler");
propiedadAlquiler.innerHTML = html2;


//LÓGICA MODAL 
// Seleccionamos todos los enlaces para ver condiciones
const linksConditions = document.querySelectorAll('.ver-condiciones');

// Recorremos cada enlace
linksConditions.forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const smokeText = this.dataset.smokeText;
        const smokeIcon = this.dataset.smokeIcon;
        const petsText = this.dataset.petsText;
        const petsIcon = this.dataset.petsIcon;

        document.querySelector('.modal-smoke').innerHTML = `${smokeIcon} ${smokeText}`;
        document.querySelector('.modal-pets').innerHTML = `${petsIcon} ${petsText}`;
        document.querySelector('.modal-overlay').classList.add('active');
    });
});

// Cerrar modal
document.querySelector('.modal-close').addEventListener('click', () => {
    document.querySelector('.modal-overlay').classList.remove('active');
});

// Cerrar modal al hacer click fuera de la caja
document.querySelector('.modal-overlay').addEventListener('click', function (e) {
    if (e.target === this) {
        this.classList.remove('active');
    }
});

