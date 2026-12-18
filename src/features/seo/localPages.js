/**
 * localPages.js — datos de las landing pages SEO locales (alta intención, Córdoba).
 * Archivo PLANO sin imports: lo consume tanto el componente React (LocalPage.jsx)
 * como el prerender (scripts/prerender-meta.mjs) para generar HTML estático por
 * dominio. Fuente única de verdad de estas páginas.
 *
 * Estructura por página:
 *  - slug, h1, metaTitle (inser.ar), metaTitleSalud (insersalud.com), description
 *  - heroImg, intro, ctaSanti
 *  - sections: [{ title, content }]  (content: párrafos separados por \n\n)
 *  - products: [{ name, price }]      (opcional, lista de referencia)
 *  - faq: [{ q, a }]
 *  - related: [{ label, href }]       (links internos)
 */
export const localPages = [
    {
        slug: 'alquiler-equipos-respiratorios-cordoba',
        waPrecio: 'Hola, quiero saber el precio del alquiler de un equipo respiratorio en Córdoba.',
        waPrecioLabel: 'Pedir precio de alquiler por WhatsApp',
        formularioEquipos: true,
        h1: 'Alquiler de respiradores y equipos respiratorios en Córdoba',
        metaTitle: 'Alquiler de Equipos Respiratorios en Córdoba | Entrega e Instalación | INSER SALUD',
        metaTitleSalud: 'Alquiler de Equipos Respiratorios en Córdoba | INSER SALUD',
        description: 'Alquilá oxígeno, CPAP, BiPAP, ventilador o asistente de tos en Córdoba, con entrega e instalación a domicilio. Te cotizamos en el día por WhatsApp.',
        heroImg: '/artifacts/products/concentrador_bmc_1.jpg',
        intro: 'Alquilamos equipos de terapia respiratoria en Córdoba con entrega e instalación a domicilio. Elegí abajo qué te indicó tu médico y te pasamos la cotización el mismo día por WhatsApp. No necesitás saber de marcas ni modelos: con la indicación alcanza.',
        ctaSanti: 'Hola Santi, quiero alquilar un equipo respiratorio en Córdoba. ¿Cómo es el alquiler?',
        sections: [
            {
                title: 'Qué equipos alquilamos',
                content: 'Alquilamos toda la línea de terapia respiratoria domiciliaria: concentradores de oxígeno fijos y portátiles, mochilas y tubos de oxígeno, CPAP y AutoCPAP para apnea del sueño, BiPAP y ventilación no invasiva, ventiladores domiciliarios y asistente de tos (Cough Assist).\n\nTambién alquilamos los insumos que acompañan a cada equipo: máscaras, tubuladuras y repuestos.\n\nSi no sabés cuál te corresponde, marcá "No estoy seguro" y te orientamos.',
            },
            {
                title: 'Alquiler de respirador: el ResMed STELLAR 150',
                content: 'Si tu médico indicó un respirador —también lo vas a ver escrito como ventilador mecánico— el equipo que alquilamos en Córdoba es el ResMed STELLAR 150.\n\nEs un equipo de gama alta con batería interna, lo que permite seguir usándolo durante un corte de luz o al trasladar al paciente dentro de la casa. Se entrega configurado según los parámetros que indicó tu médico, y lo instala personal profesional que además le explica el uso a la familia.\n\nQué equipo corresponde en cada caso lo define tu médico. El alquiler se cotiza por WhatsApp según el tiempo de uso. Si después preferís comprarlo, podés ver [precio y especificaciones del ResMed STELLAR 150](/ventilador-stellar-150).',
            },
            {
                title: 'Cuándo conviene alquilar en lugar de comprar',
                content: 'Alquilar conviene cuando el uso es por tiempo definido: después de una internación, en un post operatorio, o mientras se define el tratamiento definitivo.\n\nTambién es la mejor forma de probar un equipo antes de decidir la compra, sobre todo en apnea del sueño, donde la adaptación es lo que define si el tratamiento funciona.\n\nY si el tratamiento resulta ser de largo plazo, en algún momento la compra se vuelve más conveniente que seguir pagando el alquiler. Te lo decimos con honestidad cuando llegue ese punto.',
            },
            {
                title: 'No te entregamos una caja',
                content: 'Tu equipo llega configurado según la indicación de tu médico (presión, flujo, modo), listo para usar desde la primera noche. No tenés que aprender a programarlo ni adivinar valores.\n\nLa instalación la hace personal profesional especializado, que te explica cómo usarlo, cómo limpiarlo y qué esperar los primeros días. Te quedás con el equipo funcionando y sabiendo usarlo, no con un manual.\n\nEsto vale tanto si comprás como si alquilás. Es la diferencia entre recibir un aparato y empezar un tratamiento.',
            },
            {
                title: 'Cómo es el proceso',
                content: 'Nos escribís por WhatsApp o completás el formulario de esta página con lo que te indicó tu médico. Te pasamos la cotización el mismo día, con el valor del alquiler y qué incluye.\n\nCuando confirmás, coordinamos la entrega en tu domicilio en Córdoba, normalmente en el día. Ahí se instala el equipo, se configura y te enseñamos a usarlo.\n\nRecién al cerrar la operación te pedimos los datos para la entrega. Para cotizar no necesitás mandar DNI ni dirección.',
            },
            {
                title: 'Probalo un mes antes de comprarlo',
                content: 'Si alquilás un CPAP o un AutoCPAP y después decidís comprarlo, ese primer mes de alquiler te lo descontamos del precio de venta.\n\nEs la forma de empezar el tratamiento sin la inversión completa de entrada, y sin perder lo que ya pagaste. Aplica a CPAP y AutoCPAP.',
            },
        ],
        products: [
            { name: 'Concentrador de oxígeno (fijo o portátil)', price: 'consultar alquiler' },
            { name: 'CPAP y AutoCPAP', price: 'consultar alquiler' },
            { name: 'BiPAP y ventilación no invasiva', price: 'consultar alquiler' },
            { name: 'Ventilador domiciliario y asistente de tos', price: 'consultar alquiler' },
        ],
        faq: [
            { q: '¿Qué equipos se pueden alquilar?', a: 'Concentradores de oxígeno fijos y portátiles, mochilas y tubos de oxígeno, CPAP, AutoCPAP, BiPAP, ventiladores domiciliarios y asistente de tos. También los insumos que acompañan a cada equipo.' },
            { q: '¿Cuánto cuesta el alquiler?', a: 'Depende del equipo y del plazo. Completá el formulario de esta página o escribinos por WhatsApp y te pasamos la cotización el mismo día, sin compromiso.' },
            { q: '¿En cuánto tiempo lo entregan?', a: 'En Córdoba coordinamos la entrega e instalación a domicilio, normalmente en el día. La instalación la hace personal profesional especializado.' },
            { q: '¿Necesito indicación médica para alquilar?', a: 'Sí. El equipo se configura con los valores que indicó tu médico (presión, flujo o modo), así que necesitamos esa indicación para entregártelo listo para usar.' },
            { q: '¿Alquilan fuera de Córdoba?', a: 'El alquiler con entrega e instalación es en Córdoba. Al resto del país vendemos con envío: escribinos y te asesoramos sobre la mejor opción para tu caso.' },
            { q: '¿Qué pasa si el equipo falla durante el alquiler?', a: 'El soporte técnico está incluido durante todo el período de alquiler. Si el equipo presenta una falla, lo reemplazamos.' },
        ],
        related: [
            { label: 'Alquiler de CPAP en Córdoba', href: '/alquiler-cpap-cordoba' },
            { label: 'Alquiler de concentrador de oxígeno', href: '/alquiler-concentrador-oxigeno-cordoba' },
            { label: 'Oxígeno a domicilio en Córdoba', href: '/oxigeno-a-domicilio-cordoba' },
            { label: 'Ventilación no invasiva (VNI) en casa', href: '/ventilacion-no-invasiva-domiciliaria-cordoba' },
        ],
    },
    {
        slug: 'alquiler-cpap-cordoba',
        waPrecio: 'Hola, quiero saber el precio del alquiler de un CPAP en Córdoba.',
        waPrecioLabel: 'Pedir precio de alquiler por WhatsApp',
        h1: 'Alquiler de CPAP y AutoCPAP en Córdoba',
        metaTitle: 'Alquiler de CPAP en Córdoba | Entrega a Domicilio en el Día | INSER SALUD',
        metaTitleSalud: 'Alquiler de CPAP y AutoCPAP a Domicilio en Córdoba | INSER',
        description: 'Alquilá un CPAP o AutoCPAP en Córdoba con entrega e instalación a domicilio en el día. Equipos ANMAT con humidificador, sin depósito.',
        heroImg: '/artifacts/products/resmed_airsense10_1.jpg',
        intro: '¿Necesitás un CPAP por un tiempo o querés probarlo antes de comprarlo? En INSER SALUD alquilamos CPAP y AutoCPAP en Córdoba con entrega e instalación a domicilio en el día. Equipos aprobados por ANMAT, con humidificador y soporte técnico incluidos. La máscara se cobra aparte y te ayudamos a elegirla.',
        ctaSanti: 'Hola Santi, quiero alquilar un CPAP en Córdoba. ¿Cómo es el alquiler y cuánto cuesta por mes?',
        sections: [
            {
                title: '¿Cómo funciona el alquiler de CPAP?',
                content: 'Coordinamos la entrega del equipo en tu domicilio en Córdoba, normalmente en el día. Te instalamos el CPAP, ajustamos la presión según tu indicación médica y te explicamos el uso y la limpieza.\n\nEl alquiler es por mes, sin depósito y con soporte técnico incluido durante todo el período. Si el equipo presenta alguna falla, lo reemplazamos.',
            },
            {
                title: '¿Para quién es el alquiler?',
                content: 'El alquiler de CPAP es ideal para quienes fueron diagnosticados recién y quieren empezar el tratamiento sin la inversión inicial, para quienes desean probar el equipo antes de comprarlo, para uso temporal (post-internación o post-operatorio) y para quienes viajan a Córdoba por un período.',
            },
            {
                title: '¿Qué incluye?',
                content: 'El alquiler incluye el equipo CPAP o AutoCPAP, el humidificador, la tubuladura, la instalación a domicilio y el seguimiento. La [máscara (nasal o nasobucal según tu caso)](/mascaras-cpap) se cobra aparte, y te asesoramos para elegirla. Aparatología aprobada por ANMAT. Si más adelante querés comprar tu propio equipo, te asesoramos para pasar de alquiler a compra.',
            },
            {
                title: 'Los primeros días con el equipo',
                content: 'Es normal que las primeras noches cuesten. Casi nadie duerme perfecto la primera vez que usa un CPAP, y eso no significa que el tratamiento no sirva.\n\nLo más común al principio es sentir el aire fuerte al empezar, despertarse con la boca seca, o que la máscara marque un poco la cara. Las tres cosas se resuelven ajustando: el humidificador para la sequedad, el arnés para las marcas, y la función de rampa para que la presión suba de a poco mientras te dormís.\n\nPor eso la instalación la hacemos en tu casa y no te dejamos el equipo en una caja. Si a los pocos días algo no te cierra, escribinos: la mayoría de los problemas se arreglan con un ajuste, no cambiando de equipo.',
            },
            {
                title: 'Alquilar o comprar: cuándo conviene cada uno',
                content: 'Alquilar conviene si recién te diagnosticaron y querés empezar el tratamiento sin desembolsar todo de una, si el uso es por un tiempo definido (después de una internación o una cirugía), o si querés probar cómo te adaptás antes de decidir.\n\nComprar conviene cuando la indicación es de largo plazo. La apnea del sueño es una condición crónica: si vas a usar el equipo todas las noches durante años, en algún momento la compra se vuelve más conveniente que seguir pagando el alquiler.\n\nEscribinos y vemos tu caso: no te vamos a empujar a la compra si el alquiler te sirve más.',
            },
            {
                title: 'La higiene del equipo',
                content: 'Un CPAP bien cuidado dura años, y la rutina es simple.\n\nLa máscara se limpia con agua y jabón neutro, y conviene hacerlo seguido porque está en contacto con la piel. El humidificador se llena solo con agua destilada, nunca de la canilla, porque el sarro daña el equipo. La tubuladura se lava y se cuelga a secar.\n\nCuando te entregamos el equipo te mostramos todo esto en tu casa.',
            },
            {
                title: 'No te entregamos una caja',
                content: 'Tu equipo llega configurado según la indicación de tu médico (presión, flujo, modo), listo para usar desde la primera noche. No tenés que aprender a programarlo ni adivinar valores.\n\nLa instalación la hace personal profesional especializado, que te explica cómo usarlo, cómo limpiarlo y qué esperar los primeros días. Te quedás con el equipo funcionando y sabiendo usarlo, no con un manual.\n\nEsto vale tanto si comprás como si alquilás. Es la diferencia entre recibir un aparato y empezar un tratamiento.',
            },
            {
                title: 'Probalo un mes antes de comprarlo',
                content: 'Si no estás seguro de cómo te vas a adaptar, alquilá el equipo y probalo en tu casa.\n\nSi después decidís comprarlo, ese primer mes de alquiler te lo descontamos del precio de venta. Aplica a CPAP y AutoCPAP.\n\nEs la forma de empezar el tratamiento sin la inversión completa de entrada, y sin perder lo que ya pagaste.',
            },
        ],
        products: [
            { name: 'CPAP BMC G2S con humidificador', price: 'también en venta $520.000', ficha: '/producto/cpap-bmc-g2s' },
            { name: 'CPAP ResMed AirSense 10', price: 'también en venta $974.000', ficha: '/producto/cpap-resmed-airsense-10' },
            { name: 'AutoCPAP (presión automática)', price: 'consultar alquiler' },
        ],
        faq: [
            { q: '¿Cuánto cuesta alquilar un CPAP en Córdoba?', a: 'El valor mensual depende del equipo y del plazo. Escribinos por WhatsApp y te pasamos el precio actualizado; incluye entrega, instalación y soporte técnico.' },
            { q: '¿El alquiler incluye la máscara?', a: 'No. El alquiler incluye el equipo, el humidificador y la tubuladura; la máscara se cobra aparte y te ayudamos a elegir el tipo y el talle.' },
            { q: '¿Entregan a domicilio?', a: 'Sí, hacemos entrega e instalación a domicilio en Córdoba Capital y alrededores, normalmente en el día.' },
            { q: '¿Puedo comprar el equipo después de alquilarlo?', a: 'Sí. Vendemos equipos nuevos aprobados por ANMAT y te asesoramos para pasar del alquiler a la compra cuando quieras. Si alquilaste un CPAP o AutoCPAP, el primer mes de alquiler se descuenta del precio de venta.' },
            { q: '¿Necesito estudio del sueño para alquilar?', a: 'Sí, hace falta la indicación médica: el equipo se configura con la presión que definió tu médico a partir del estudio. Si todavía no lo hiciste, en Córdoba hacemos la [poligrafía respiratoria domiciliaria](/estudio-del-sueno-cordoba), el estudio del sueño en tu casa.' },
            { q: '¿Qué pasa si me voy de viaje?', a: 'El equipo es transportable y podés llevarlo. Avisanos si vas a viajar para orientarte con el traslado.' },
            { q: '¿Y si no me adapto al equipo?', a: 'Antes de entregártelo te asesoramos para elegir la máscara adecuada, que es donde está la mayoría de los problemas de adaptación. Si aun así necesitás cambiar de máscara, primero te ayudamos a ajustar la que tenés; si hace falta otra, también se cobra aparte. Justamente para eso sirve alquilar antes de comprar.' },
        ],
        related: [
            { label: 'Todo el alquiler de equipos respiratorios en Córdoba', href: '/alquiler-equipos-respiratorios-cordoba' },
            { label: 'Comprar CPAP en Córdoba', href: '/comprar-cpap-cordoba' },
            { label: 'Precio de CPAP en Argentina (envío a todo el país)', href: '/comprar-cpap-argentina' },
            { label: 'Apnea del sueño', href: '/patologia/apnea-del-sueno' },
            { label: 'Poligrafía respiratoria domiciliaria (estudio del sueño)', href: '/estudio-del-sueno-cordoba' },
        ],
    },
    {
        slug: 'alquiler-concentrador-oxigeno-cordoba',
        waPrecio: 'Hola, quiero saber el precio del alquiler de un concentrador de oxígeno en Córdoba.',
        waPrecioLabel: 'Pedir precio de alquiler por WhatsApp',
        h1: 'Alquiler de concentrador de oxígeno en Córdoba',
        metaTitle: 'Alquiler de Concentrador de Oxígeno en Córdoba | INSER',
        metaTitleSalud: 'Alquiler de Concentrador de Oxígeno en Córdoba | INSER',
        description: 'Alquilá un concentrador de oxígeno fijo o portátil en Córdoba. Entrega e instalación en el día en Córdoba Capital y consultas por WhatsApp.',
        heroImg: '/artifacts/products/concentrador_bmc_1.jpg',
        intro: 'Si necesitás oxígeno en casa, en INSER SALUD alquilamos concentradores de oxígeno (fijos y portátiles) en Córdoba con entrega e instalación a domicilio. Ideal para oxigenoterapia continua en EPOC, fibrosis pulmonar, post-internación y otras indicaciones médicas.',
        ctaSanti: 'Hola Santi, necesito alquilar un concentrador de oxígeno en Córdoba. ¿Tienen fijo y portátil? ¿Cómo es la entrega?',
        sections: [
            {
                title: 'Concentrador fijo o portátil: ¿cuál necesito?',
                content: 'El concentrador estacionario (fijo) es para uso continuo en el hogar, de día y de noche, y entrega mayor flujo de oxígeno. El concentrador portátil tiene batería y es para quienes necesitan moverse, salir o viajar manteniendo el oxígeno.\n\nTe ayudamos a elegir según el flujo que indicó tu médico (litros por minuto) y tu estilo de vida.',
            },
            {
                title: 'Alquiler de oxígeno portátil',
                content: 'En Córdoba también alquilamos concentradores de oxígeno portátiles, con entrega a domicilio, capacitación de uso y soporte técnico. Funcionan con batería y sirven para salir, trabajar o viajar sin depender de un tubo.\n\nAntes de elegir, fijate si tu indicación es de flujo continuo o si alcanza con pulso: los portátiles que trabajamos dan flujo continuo solo hasta 2 L/min. Mirá los modelos en [concentrador de oxígeno portátil en Córdoba](/concentrador-oxigeno-portatil-cordoba) o mandanos la indicación por WhatsApp.',
            },
            {
                title: 'Entrega e instalación a domicilio',
                content: 'Llevamos el concentrador a tu casa en Córdoba, lo instalamos y te capacitamos a vos y a tu familia en el uso seguro: encendido, regulación de flujo, limpieza y mantenimiento. El alquiler incluye soporte técnico durante todo el período.',
            },
            {
                title: '¿Para quién es la oxigenoterapia?',
                content: 'La oxigenoterapia domiciliaria está indicada cuando la saturación de oxígeno en sangre es baja, situación frecuente en EPOC, fibrosis pulmonar, secuelas post-COVID y cuadros respiratorios crónicos. Siempre se usa según indicación médica.',
            },
            {
                title: 'Cómo queda instalado el concentrador en tu casa',
                content: 'El concentrador llega regulado en el flujo que indicó tu médico, en litros por minuto. No tenés que calcular nada ni tocar la configuración.\n\nQuien lo instala es personal profesional especializado: lo deja funcionando, te muestra cómo encenderlo, cómo colocarte la cánula y cómo limpiar el filtro, y se lo explica también a quien te acompaña en casa.\n\nAntes de irse revisa con vos dónde conviene ubicarlo, con espacio alrededor para que tome aire y lejos de cualquier llama o fuente de calor. Si lo que buscás es comparar con la compra o con otras formas de recibir oxígeno, mirá [oxígeno a domicilio en Córdoba](/oxigeno-a-domicilio-cordoba).',
            },
            {
                title: 'Oxígeno todo el día: el equipo y las horas de uso',
                content: 'Cuando se habla de usar oxígeno todo el día se mezclan dos cosas distintas, y conviene separarlas.\n\nUna es el equipo. Los concentradores estacionarios que entregamos están preparados para uso continuo, de día y de noche: toman el aire del ambiente y de ahí extraen el oxígeno, así que no dependen de la recarga de un tubo ni hay que estar pendiente de que se termine.\n\nLa otra son las horas que te corresponde usarlo, y eso lo define tu médico según tus estudios. En oxigenoterapia domiciliaria la evidencia muestra que el tratamiento es efectivo cuando se usa un mínimo de 15 a 18 horas por día, idealmente todo el día: usarlo pocas horas no aporta los beneficios que demostraron los estudios.\n\nPor eso, cuando la indicación es de muchas horas, el concentrador suele ser la opción más práctica: produce oxígeno mientras está enchufado, sin costo de recarga.',
            },
            {
                title: 'Los litros por minuto son el dato que manda',
                content: 'En tu indicación médica hay un número que define qué equipo te corresponde: el flujo en litros por minuto.\n\nHasta 5 litros por minuto, el concentrador estacionario estándar cubre la mayoría de los casos de oxigenoterapia domiciliaria. El BMC que alquilamos entrega de 0,5 a 5 L/min con una pureza de oxígeno del 93% o superior, muestra en pantalla la pureza, el flujo y las horas de uso, y trae control remoto y medidor de oxígeno integrado.\n\nPor encima de 5 litros por minuto hace falta un equipo de alto flujo. El [concentrador Yuwell de 10 litros](/concentrador-oxigeno-10-litros) llega al doble del flujo del estacionario estándar; hoy lo publicamos en venta, así que si tu indicación supera los 5 L/min escribinos y vemos qué opción hay para tu caso.\n\nY hay una distinción que confunde seguido: el modo pulso entrega una bocanada de oxígeno por cada inspiración y no reemplaza una indicación de flujo continuo. Los dos portátiles que vendemos, el GCE Zen-O y el Philips SimplyGo, tienen además flujo continuo, pero solo hasta 2 L/min: si tu indicación es de flujo continuo por encima de eso, corresponde un concentrador estacionario. Podés ver los modelos en [concentrador de oxígeno portátil en Córdoba](/concentrador-oxigeno-portatil-cordoba), o mandarnos la indicación por WhatsApp y te confirmamos qué equipo cumple.',
            },
            {
                title: 'Qué incluye el alquiler',
                content: 'El alquiler no es solo el equipo.\n\nIncluye la entrega y el retiro en tu domicilio en Córdoba Capital y gran Córdoba, y el soporte técnico durante todo el período de alquiler. Si el equipo presenta una falla, lo reemplazamos. No pedimos depósito.\n\nEl valor mensual depende del equipo y del plazo, así que lo cotizamos por WhatsApp: decinos qué flujo te indicaron y por cuánto tiempo lo vas a necesitar. Con eso alcanza para pasarte el precio; para cotizar no te pedimos DNI ni dirección.\n\nUna aclaración para que no haya malentendidos: el descuento del primer mes de alquiler a cuenta de la compra aplica a CPAP y AutoCPAP, no al alquiler de oxígeno.\n\nEl alquiler con entrega e instalación es un servicio de Córdoba. Al resto del país vendemos con envío, y te asesoramos igual para elegir el equipo.',
            },
            {
                title: 'Cómo es convivir con el concentrador en casa',
                content: 'El concentrador va a estar encendido muchas horas por día, así que conviene saber de antemano cómo es tenerlo en casa.\n\nConsume poca electricidad: se enchufa a la red eléctrica y podés usarlo todas las horas que te indicaron sin que se note en la factura. Y los estacionarios son lo bastante silenciosos como para usarlos en el dormitorio, que es donde suele usarse de noche.\n\nEl mantenimiento es simple: se limpia el filtro externo con agua y se deja secar, una vez por mes. Los filtros internos se cambian con menos frecuencia y te avisamos cuándo corresponde.\n\nLo único innegociable es la seguridad: no se fuma cerca del concentrador, porque el oxígeno es altamente inflamable. Eso vale para todos los que estén en la casa, no solo para el paciente.\n\nY si notás que tu saturación baja por debajo de lo habitual, avisale a tu médico. Nosotros te acompañamos con el equipo; la indicación es siempre suya.',
            },
        ],
        products: [
            { name: 'Concentrador de oxígeno BMC estacionario (control remoto + medidor de O₂)', price: 'también en venta $999.000', ficha: '/producto/concentrador-de-oxigeno-bmc-estacionario' },
            { name: 'Concentrador portátil GCE Zen-O (2 baterías + carro)', price: 'consultar' },
        ],
        faq: [
            { q: '¿En qué horario atienden? ¿Hay guardia?', a: 'Respondemos por WhatsApp y teléfono todos los días, incluidos sábados y domingos, de 8 a 20 hs. No tenemos guardia técnica y no atendemos urgencias: si es una emergencia, llamá a tu servicio de emergencias. La entrega y la instalación del concentrador en Córdoba se coordinan con vos, normalmente en el día.' },
            { q: '¿Cuánto cuesta alquilar un concentrador de oxígeno en Córdoba?', a: 'Depende de si es fijo o portátil y del plazo. Escribinos por WhatsApp y te damos el valor mensual actualizado, con entrega e instalación incluidas.' },
            { q: '¿Entregan e instalan a domicilio?', a: 'Sí, hacemos entrega, instalación y capacitación de uso a domicilio en Córdoba Capital y alrededores.' },
            { q: '¿Necesito receta médica?', a: 'La oxigenoterapia se usa según indicación médica (flujo en litros por minuto). Te asesoramos para que el equipo cumpla con lo que indicó tu médico.' },
            { q: '¿Tienen concentradores portátiles para viajar?', a: 'Sí, tenemos concentradores portátiles con batería, algunos homologados para vuelos. Consultanos por el modelo.' },
            { q: '¿Cuántas horas por día tengo que usar el concentrador?', a: 'Lo define tu médico según tu saturación y tus estudios. Como referencia, la oxigenoterapia domiciliaria demostró beneficio cuando se usa un mínimo de 15 a 18 horas por día, idealmente todo el día: usarla pocas horas no aporta los beneficios que mostraron los estudios. Los concentradores que entregamos soportan cualquier esquema que te hayan indicado.' },
            { q: '¿Cuánta electricidad consume un concentrador de oxígeno?', a: 'Poca. Se enchufa a la red eléctrica de la casa y podés usarlo todas las horas que te indicaron sin que se note en la factura. Y a diferencia de un tubo, no tiene costo de recarga: produce el oxígeno del aire del ambiente mientras esté enchufado.' },
            { q: '¿Qué pasa si el equipo falla durante el alquiler?', a: 'El soporte técnico está incluido durante todo el período de alquiler. Si el equipo presenta una falla, lo reemplazamos: escribinos por WhatsApp y coordinamos el cambio. Respondemos todos los días de 8 a 20 hs.' },
        ],
        related: [
            { label: 'Concentrador o tubo de oxígeno: diferencias', href: '/concentrador-o-tubo-de-oxigeno' },
            { label: 'Oxígeno a domicilio en Córdoba', href: '/oxigeno-a-domicilio-cordoba' },
            { label: 'Todo el alquiler de equipos respiratorios en Córdoba', href: '/alquiler-equipos-respiratorios-cordoba' },
            { label: 'EPOC', href: '/patologia/epoc' },
            { label: 'Fibrosis pulmonar', href: '/patologia/fibrosis-pulmonar' },
            { label: 'Comprar CPAP en Córdoba', href: '/comprar-cpap-cordoba' },
            { label: 'Comprar concentrador de oxígeno portátil (envío nacional)', href: '/comprar-concentrador-oxigeno-portatil-argentina' },
            { label: 'Curso gratuito (ebook): Oxigenoterapia, de la guardia a casa (equipos domiciliarios)', href: '/academia/ebook/oxigenoterapia' },
        ],
    },
    {
        slug: 'comprar-cpap-cordoba',
        h1: 'Comprar CPAP en Córdoba: precios y modelos',
        metaTitle: 'Comprar CPAP en Córdoba | Precios CPAP, AutoCPAP y BiPAP | INSER SALUD',
        metaTitleSalud: 'Comprar CPAP en Córdoba | Precios y Asesoramiento | INSER',
        description: 'Comprá tu CPAP, AutoCPAP o BiPAP en Córdoba: equipos ANMAT con garantía y asesoramiento profesional. CPAP desde $520.000. Consultá por WhatsApp.',
        heroImg: '/artifacts/products/resmed_airsense10_3.jpg',
        intro: 'En INSER SALUD vendemos CPAP, AutoCPAP y BiPAP en Córdoba, aprobados por ANMAT, con garantía oficial del fabricante y asesoramiento personalizado. Mirá los precios de referencia y elegí el equipo correcto según tu indicación médica.',
        ctaSanti: 'Hola Santi, quiero comprar un CPAP en Córdoba. ¿Qué modelos tienen y a qué precio? ¿Cuál me conviene?',
        sections: [
            {
                title: 'Precios de CPAP en Córdoba (referencia)',
                content: 'CPAP BMC G2S con humidificador: $520.000 (el más vendido, presión fija).\nAutoCPAP BMC G2S con humidificador: $630.000 (presión automática, más confort).\nOferta vigente: el CPAP BMC G2S y el AutoCPAP BMC G2S con humidificador se envían sin cargo a todo el país.\nCPAP ResMed AirSense 10: $974.000 (equipo completo, el CPAP de gama alta de nuestro catálogo).\nBiPAP BMC G3 con frecuencia respiratoria: $1.300.000 (para EPOC y enfermedades neuromusculares).\n\nLos precios se actualizan; confirmá el valor del día por WhatsApp. También ofrecemos alquiler.',
            },
            {
                title: 'CPAP, AutoCPAP o BiPAP: ¿cuál te conviene?',
                content: 'El CPAP entrega una presión fija y continua: es el tratamiento estándar de la apnea del sueño. El AutoCPAP ajusta la presión automáticamente noche a noche, ofreciendo más comodidad. El BiPAP entrega dos presiones (una al inhalar y otra al exhalar) y se usa en EPOC, enfermedades neuromusculares e hipoventilación.\n\nTe ayudamos a elegir según lo que indicó tu médico y tu presión de tratamiento.',
            },
            {
                title: 'Garantía y respaldo',
                content: 'Los CPAP y AutoCPAP que vendemos son aparatología aprobada por ANMAT y declaran 2 años de garantía oficial del fabricante. Te asesoramos en la adaptación y damos soporte técnico continuo en Córdoba. Los repuestos (máscaras, filtros y tubuladuras) los tenemos acá y se compran aparte.',
            },
            {
                title: 'Qué incluye el equipo cuando lo comprás',
                content: 'Cuando comprás un CPAP con nosotros no te llevás solo el motor. El equipo viene completo: la unidad, el humidificador, la tubuladura, la fuente de alimentación, la tarjeta de memoria y el bolso de traslado.\n\nLa máscara no viene incluida en el precio del equipo: se compra aparte y la elegimos juntos, porque es la pieza que define si el tratamiento funciona o no. Es donde más pacientes abandonan, y casi siempre es por una máscara mal elegida, no por el equipo.\n\nAdemás te configuramos la presión que indicó tu médico y te explicamos cómo usarlo. No entregamos equipos en una caja para que los descubras solo.',
            },
            {
                title: 'Cómo elegir la máscara',
                content: 'Hay tres tipos y la diferencia es concreta.\n\nLa NASAL cubre solo la nariz. Es la más usada, la más liviana y la que mejor toleran la mayoría.\n\nLa NASOBUCAL cubre nariz y boca. Es la indicada si dormís con la boca abierta o si tenés la nariz congestionada seguido.\n\nLas ALMOHADILLAS NASALES apoyan directamente en las fosas nasales. Son las de menor contacto con la cara, ideales si te sentís encerrado con las otras o si usás anteojos para leer en la cama.\n\nEl talle importa tanto como el tipo: una máscara del talle equivocado pierde aire y despierta. Contanos cómo dormís y te ayudamos a elegir el modelo y el talle correcto. Podés ver todas las opciones en [máscaras para CPAP y BiPAP](/mascaras-cpap).',
            },
            {
                title: 'Qué gastos vas a tener después de la compra',
                content: 'Te lo decimos de entrada para que no haya sorpresas.\n\nEl equipo en sí no requiere gastos: con la limpieza correcta dura años y tiene 2 años de garantía oficial.\n\nLo que sí se renueva son los consumibles. La máscara es lo que más se usa y con el tiempo el silicón pierde sello. Los filtros son baratos y se cambian periódicamente. La tubuladura dura bastante, pero si se raja hay que reemplazarla.\n\nTenemos los repuestos en Córdoba, así que no vas a tener que esperar un envío ni buscarlos por tu cuenta.',
            },
            {
                title: 'No te entregamos una caja',
                content: 'Tu equipo llega configurado según la indicación de tu médico (presión, flujo, modo), listo para usar desde la primera noche. No tenés que aprender a programarlo ni adivinar valores.\n\nLa instalación la hace personal profesional especializado, que te explica cómo usarlo, cómo limpiarlo y qué esperar los primeros días. Te quedás con el equipo funcionando y sabiendo usarlo, no con un manual.\n\nEsto vale tanto si comprás como si alquilás. Es la diferencia entre recibir un aparato y empezar un tratamiento.',
            },
            {
                title: 'Probalo un mes antes de comprarlo',
                content: 'Si no estás seguro de cómo te vas a adaptar, alquilá el equipo y probalo en tu casa.\n\nSi después decidís comprarlo, ese primer mes de alquiler te lo descontamos del precio de venta. Aplica a CPAP y AutoCPAP.\n\nEs la forma de empezar el tratamiento sin la inversión completa de entrada, y sin perder lo que ya pagaste.',
            },
        ],
        products: [
            { name: 'CPAP BMC G2S con humidificador', price: '$520.000', ficha: '/producto/cpap-bmc-g2s' },
            { name: 'AutoCPAP BMC G2S con humidificador', price: '$630.000', ficha: '/producto/autocpap-bmc-g2s' },
            { name: 'CPAP ResMed AirSense 10 (equipo completo)', price: '$974.000', ficha: '/producto/cpap-resmed-airsense-10' },
            { name: 'BiPAP BMC G3 con frecuencia respiratoria', price: '$1.300.000', ficha: '/producto/bipap-bmc-g3' },
        ],
        faq: [
            { q: '¿Cuánto cuesta un CPAP en Córdoba?', a: 'Desde $520.000 (CPAP BMC G2S con humidificador). El CPAP ResMed AirSense 10 está en oferta a $974.000. Confirmá el precio del día por WhatsApp.' },
            { q: '¿Qué CPAP me conviene comprar?', a: 'Depende de tu indicación médica y tu presión de tratamiento. El CPAP fijo es la opción estándar y económica; el AutoCPAP da más confort. Te asesoramos sin cargo.' },
            { q: '¿Los equipos tienen garantía?', a: 'Sí. Los CPAP y AutoCPAP declaran 2 años de garantía oficial del fabricante y son aparatología aprobada por ANMAT. En otras familias el plazo cambia: figura en la ficha de cada equipo.' },
            { q: '¿Puedo alquilar en lugar de comprar?', a: 'Sí, ofrecemos alquiler de CPAP en Córdoba con entrega a domicilio, ideal para probar antes de comprar.' },
            { q: '¿Puedo pagar el CPAP en cuotas?', a: 'Sí. Con Banco Galicia tenés cuotas fijas en todos los equipos: 3 cuotas (+17%), 6 cuotas (+29%) o 9 cuotas (+44%), con el recargo ya incluido en la cuota y sujeto a las condiciones del banco. Consultanos por WhatsApp y te pasamos el valor exacto de la cuota de tu equipo.' },
            { q: '¿Puedo probar el equipo antes de comprarlo?', a: 'Sí. En Córdoba podés [alquilarlo primero](/alquiler-cpap-cordoba), usarlo el tiempo que necesites y decidir después con la experiencia hecha.' },
            { q: '¿Necesito llevar el estudio del sueño?', a: 'Sí, hace falta la indicación médica con la presión de tratamiento, porque con ese dato configuramos el equipo. Si todavía no lo hiciste, en Córdoba hacemos la [poligrafía respiratoria domiciliaria](/estudio-del-sueno-cordoba), el estudio del sueño en tu casa.' },
        ],
        related: [
            { label: 'Alquiler de CPAP en Córdoba', href: '/alquiler-cpap-cordoba' },
            { label: 'Precio de CPAP en Argentina (envío a todo el país)', href: '/comprar-cpap-argentina' },
            { label: 'Apnea del sueño', href: '/patologia/apnea-del-sueno' },
            { label: 'Poligrafía respiratoria domiciliaria (estudio del sueño)', href: '/estudio-del-sueno-cordoba' },
        ],
    },
    {
        slug: 'estudio-del-sueno-cordoba',
        h1: 'Poligrafía respiratoria domiciliaria en Córdoba: el estudio del sueño en tu casa',
        metaTitle: 'Poligrafía en Córdoba: precio y estudio del sueño en casa',
        metaTitleSalud: 'Poligrafía en Córdoba: precio y estudio del sueño en casa',
        description: '¿Cuánto cuesta una poligrafía en Córdoba? Pedí precio y turno por WhatsApp: estudio del sueño en tu casa, una noche, con informe de IAH para tu médico.',
        waPrecio: 'Hola, quiero saber el precio de la poligrafía respiratoria a domicilio en Córdoba y qué turnos hay.',
        heroImg: '/artifacts/oximetria/poligrafia-respiratoria-domicilio.jpg',
        intro: '¿Roncás fuerte, te despertás cansado o te dijeron que dejás de respirar mientras dormís? La poligrafía respiratoria domiciliaria es el estudio del sueño que se hace en tu casa: dormís una noche en tu cama con el polígrafo y no hace falta internarte ni dormir en un laboratorio. En INSER SALUD hacemos la poligrafía respiratoria domiciliaria en Córdoba y, si da apnea, te acompañamos en el tratamiento.',
        ctaSanti: 'Hola Santi, quiero hacerme un estudio del sueño a domicilio en Córdoba. ¿Cómo es y qué necesito?',
        sections: [
            {
                title: '¿Qué es la poligrafía respiratoria?',
                content: 'Es un estudio del sueño que se realiza en tu propia casa con un equipo ([polígrafo respiratorio](/comprar-poligrafo-argentina)) que registra durante la noche tu respiración, el flujo de aire, los ronquidos, el oxígeno en sangre y las pausas respiratorias.\n\nEs cómodo, no invasivo y permite detectar la apnea obstructiva del sueño sin tener que dormir en un laboratorio.',
                img: { src: '/artifacts/poligrafia/poligrafo-kit-estudio-del-sueno.jpg', alt: 'Kit de poligrafía respiratoria domiciliaria: polígrafo, cánula nasal, banda torácica y oxímetro' },
            },
            {
                title: '¿Cuánto cuesta una poligrafía en Córdoba?',
                content: 'El precio de la poligrafía respiratoria domiciliaria te lo pasamos por WhatsApp, junto con los turnos disponibles: escribinos al +54 9 351 206-5320 o tocá "Ver precio por WhatsApp".\n\nEl estudio es una noche en tu casa, sin internación, con cánula nasal descartable, y te entregamos el informe con el índice de apnea-hipopnea (IAH) para tu médico. Trabajamos en forma particular y te damos factura para que gestiones el reintegro ante tu obra social o prepaga.',
            },
            {
                title: 'Hacemos la poligrafía respiratoria domiciliaria en Córdoba',
                content: 'En INSER SALUD hacemos el estudio del sueño en tu casa, en Córdoba. Se entrega el polígrafo, dormís una noche con él y se devuelve al día siguiente. Del registro sale el informe con el índice de apnea-hipopnea (IAH), que es el que evalúa tu médico.\n\nLo coordinamos por WhatsApp. Trabajamos en forma particular y te damos factura para que gestiones el reintegro ante tu obra social o prepaga.\n\nSi el estudio da apnea, en Córdoba podés [alquilar](/alquiler-cpap-cordoba) o [comprar](/comprar-cpap-cordoba) el CPAP con entrega e instalación en el día.',
                img: { src: '/artifacts/poligrafia/poligrafia-colocacion-domicilio.jpg', alt: 'Colocación del polígrafo a domicilio para el estudio del sueño en Córdoba' },
            },
            {
                title: 'Poligrafía respiratoria en casa o polisomnografía en Córdoba: la diferencia',
                content: 'Las dos son estudios del sueño. La poligrafía respiratoria registra la respiración, el flujo de aire, el esfuerzo del tórax y el abdomen, el oxígeno en sangre y el ronquido. Es la que se hace en tu casa.\n\nLa polisomnografía suma la actividad del cerebro, de los ojos y de los músculos para conocer las etapas del sueño, y habitualmente se hace en un laboratorio o clínica del sueño.\n\nCuál te corresponde lo decide tu médico. Si te indicaron una poligrafía respiratoria, en Córdoba la hacemos en tu casa.',
            },
            {
                title: 'Roncar: cuándo consultar (no siempre es apnea)',
                content: 'Mucha gente consulta para dejar de roncar. El ronquido puede ser solo ronquido, o puede venir con pausas en la respiración, que es la apnea del sueño. Desde afuera no se puede saber: la poligrafía lo mide durante una noche entera.\n\nConviene consultar al médico si el ronquido es fuerte y frecuente, si alguien nota que dejás de respirar mientras dormís o si te levantás cansado; más abajo están las señales de alerta.\n\nSi el estudio confirma apnea, el tratamiento estándar es el [CPAP](/comprar-cpap-cordoba). Si no la confirma, tu médico te va a indicar qué hacer con el ronquido.',
                img: { src: '/artifacts/poligrafia/ronquidos-apnea-del-sueno.jpg', alt: 'Ronquidos fuertes: el estudio del sueño define si hay apnea' },
            },
            {
                title: 'Señales de que podrías tener apnea del sueño',
                content: 'Ronquidos fuertes y frecuentes, pausas en la respiración mientras dormís (que suele notar la pareja), somnolencia durante el día, despertares con sensación de ahogo, dolor de cabeza al levantarte y cansancio a pesar de dormir muchas horas.\n\nLa apnea no tratada aumenta el riesgo cardiovascular, por eso conviene estudiarla a tiempo.',
                img: { src: '/artifacts/poligrafia/somnolencia-diurna-apnea.jpg', alt: 'Somnolencia y cansancio durante el día, señales de apnea del sueño' },
            },
            {
                title: 'Tratamiento de la apnea del sueño en Córdoba',
                content: 'Si el estudio confirma apnea del sueño, el tratamiento estándar es el CPAP o AutoCPAP, que mantiene las vías respiratorias abiertas durante la noche. En INSER SALUD te acompañamos en todo el camino: desde el estudio hasta la elección, [compra](/comprar-cpap-cordoba) o [alquiler del CPAP](/alquiler-cpap-cordoba) y su adaptación.',
            },
            {
                title: 'Cómo es la noche del estudio',
                content: 'Se entrega el polígrafo, dormís con él una noche en tu casa y se devuelve al día siguiente. No hay internación y no tenés que dormir en un laboratorio.\n\nDurante esa noche el equipo registra el flujo de aire nasal, el oxígeno en sangre (SpO₂), el ronquido, la posición del cuerpo, el esfuerzo respiratorio del tórax y el abdomen y la frecuencia cardíaca. El registro es de toda la noche de sueño.\n\nNo es invasivo: dormís en tu propia cama, como cualquier noche.\n\nLa cánula nasal que se conecta al equipo es un insumo descartable y se cambia en cada estudio.',
            },
            {
                title: 'Qué dice el informe: el índice de apnea-hipopnea (IAH)',
                content: 'El polígrafo incluye software de descarga y análisis, que genera el informe con el Índice de Apnea-Hipopnea (IAH o AHI): la cantidad de apneas e hipopneas por hora de sueño. Es el índice que indica la severidad.\n\nLas referencias son: menos de 5 se considera normal, entre 5 y 15 apnea leve, entre 15 y 30 moderada y más de 30 severa.\n\nEl estudio además registra la saturación de oxígeno durante el sueño, el flujo aéreo y el ronquido.\n\nLa interpretación del estudio la hace el médico: es quien define el diagnóstico y el tratamiento a partir del informe. Nosotros hacemos el estudio y te acompañamos con el equipamiento.',
                img: { src: '/artifacts/oximetria/informe-oximetria-nocturna.jpg', alt: 'Médico revisando con el paciente el registro nocturno del estudio del sueño' },
            },
            {
                title: 'Qué conviene preguntar antes de hacerte el estudio',
                content: 'Si estás por hacerte un estudio domiciliario, acá o en cualquier otro lado, estas son las preguntas que conviene hacer antes.\n\nQué registra el equipo. Nosotros trabajamos con el polígrafo BMC YH-600B PRO, aprobado por ANMAT: registra flujo aéreo nasal, ronquido, saturación de oxígeno y frecuencia cardíaca, e incluye el software de descarga y análisis para el informe.\n\nSi el informe incluye el IAH. Es el dato con el que tu médico define la indicación y, si corresponde, la presión con la que después se configura el equipo.\n\nQuién interpreta el registro. La interpretación la hace el médico.\n\nSi la cánula es descartable. Es el insumo que va en contacto con vos y se cambia en cada estudio.\n\nQué pasa después. Si el estudio confirma apnea vas a necesitar equipo, máscara y configuración. En Córdoba te acompañamos también en esa etapa: elección del equipo, [compra](/comprar-cpap-cordoba) o [alquiler](/alquiler-cpap-cordoba) y adaptación.',
            },
            {
                title: 'Si el estudio da apnea: probá el equipo antes de comprarlo',
                content: 'Si el informe confirma apnea, el tratamiento estándar es el CPAP o el AutoCPAP. En Córdoba podés [alquilar el equipo](/alquiler-cpap-cordoba) con entrega e instalación a domicilio y empezar el tratamiento sin la inversión completa de entrada.\n\nSi después decidís comprarlo, ese primer mes de alquiler te lo descontamos del precio de venta. Aplica a CPAP y AutoCPAP.\n\nPrecios de referencia para comprar: CPAP BMC G2S con humidificador $520.000, AutoCPAP BMC G2S con humidificador $630.000 y CPAP ResMed AirSense 10 $974.000. Aparatología aprobada por ANMAT, con 2 años de garantía oficial del fabricante. Los precios se actualizan: confirmá el valor del día por WhatsApp.\n\nEl orden importa: primero el estudio y la indicación médica, después el equipo. La presión con la que se configura sale de ahí. Podés ver todas las opciones en [comprar CPAP en Córdoba](/comprar-cpap-cordoba).',
            },
        ],
        products: [
            { name: 'CPAP BMC G2S (tratamiento de la apnea)', price: '$520.000' },
            { name: 'CPAP ResMed AirSense 10', price: '$974.000' },
        ],
        faq: [
            { q: '¿Cuánto cuesta la poligrafía a domicilio en Córdoba?', a: 'Te pasamos el precio por WhatsApp: escribinos al +54 9 351 206-5320 (o tocá "Ver precio por WhatsApp") y te respondemos con el valor y los turnos disponibles. El estudio se hace en tu casa, una noche, sin internación, y te entregamos el informe con el IAH para tu médico.' },
            { q: '¿Se puede hacer la poligrafía respiratoria en casa?', a: 'Sí. La poligrafía respiratoria domiciliaria se hace en tu propia casa: dormís una noche con el polígrafo, que registra la respiración, el oxígeno en sangre y el ronquido. En Córdoba lo hacemos nosotros: coordinalo por WhatsApp.' },
            { q: '¿Hacen la poligrafía respiratoria domiciliaria?', a: 'Sí. En INSER SALUD hacemos la poligrafía respiratoria domiciliaria en Córdoba: dormís una noche en tu casa con el polígrafo y del registro sale el informe con el IAH para tu médico. Lo coordinamos por WhatsApp.' },
            { q: '¿Qué diferencia hay entre poligrafía y polisomnografía?', a: 'La poligrafía respiratoria registra la respiración, el flujo de aire, el esfuerzo respiratorio, el oxígeno en sangre y el ronquido, y se hace en tu casa. La polisomnografía agrega la actividad del cerebro para conocer las etapas del sueño y habitualmente se hace en un laboratorio. Cuál te corresponde lo decide tu médico.' },
            { q: '¿Polisomnografía en Córdoba: tengo que ir a una clínica del sueño para hacerme el estudio?', a: 'Depende de lo que te indicaron. La polisomnografía se hace habitualmente en un laboratorio o clínica del sueño, donde pasás la noche. La poligrafía respiratoria se hace en tu casa: en Córdoba se entrega el polígrafo, dormís una noche en tu cama y te entregamos el informe para tu médico. Cuál de los dos estudios corresponde lo decide tu médico.' },
            { q: '¿Hay tratamiento para dejar de roncar?', a: 'Primero hay que saber qué hay detrás del ronquido. Si viene con pausas en la respiración puede ser apnea del sueño, y eso se confirma con el estudio. Si la poligrafía da apnea, el tratamiento estándar es el CPAP; si no la da, tu médico te indica cómo seguir. Podés leer más en [tratamiento de la apnea del sueño](/patologia/apnea-del-sueno).' },
            { q: '¿Qué pasa si el estudio da apnea del sueño?', a: 'El tratamiento estándar es el CPAP o AutoCPAP. Te ayudamos a elegir el equipo según tu indicación médica y te acompañamos en la adaptación.' },
            { q: '¿Cómo sé si tengo apnea del sueño?', a: 'Los signos más comunes son ronquidos fuertes, pausas al respirar mientras dormís, somnolencia diurna y cansancio. El estudio del sueño lo confirma.' },
            { q: '¿Atienden en Córdoba?', a: 'Sí, somos de Córdoba y trabajamos a domicilio en Córdoba Capital y alrededores. Consultanos por WhatsApp.' },
            { q: '¿Es molesto dormir con el polígrafo puesto?', a: 'Es un estudio no invasivo: dormís en tu propia cama, en tu casa, como cualquier noche. Se entrega el polígrafo, dormís una noche con él y se devuelve al día siguiente. No hay internación ni hace falta dormir en un laboratorio.' },
            { q: '¿Qué es el IAH y qué valores indican apnea?', a: 'El Índice de Apnea-Hipopnea (IAH o AHI) cuenta cuántas apneas e hipopneas se registran por hora de sueño. Como referencia: menos de 5 es normal, de 5 a 15 apnea leve, de 15 a 30 moderada y más de 30 severa. La interpretación del informe la hace el médico.' },
            { q: '¿Puedo comprar un CPAP sin hacerme el estudio del sueño?', a: 'Hace falta la indicación médica: el equipo y la presión se determinan a partir de una poligrafía respiratoria o una polisomnografía indicada por tu médico. Con ese dato configuramos el equipo antes de entregarlo. Si todavía no te hiciste el estudio, escribinos por WhatsApp y te asesoramos.' },
        ],
        related: [
            { label: '¿Cómo saber si tengo apnea del sueño?', href: '/como-saber-si-tengo-apnea-del-sueno' },
            { label: 'Apnea del sueño', href: '/patologia/apnea-del-sueno' },
            { label: 'Comprar CPAP en Córdoba', href: '/comprar-cpap-cordoba' },
            { label: 'Alquiler de CPAP en Córdoba', href: '/alquiler-cpap-cordoba' },
            { label: 'Curso gratuito (ebook): Apnea del sueño, de la sospecha al CPAP', href: '/academia/ebook/apnea-del-sueno' },
            { label: 'Oximetría nocturna a domicilio en Córdoba', href: '/oximetria-nocturna-cordoba' },
        ],
    },
    {
        slug: 'oximetria-nocturna-cordoba',
        h1: 'Oximetría nocturna a domicilio en Córdoba: medimos tu oxígeno mientras dormís',
        metaTitle: 'Oximetría nocturna en Córdoba: precio por WhatsApp | INSER',
        metaTitleSalud: 'Oximetría nocturna en Córdoba: precio por WhatsApp | INSER',
        description: 'Oximetría nocturna a domicilio en Córdoba: medimos tu oxígeno toda la noche, en tu cama, con informe para tu médico. Pedí precio y turno por WhatsApp.',
        waPrecio: 'Hola, quiero saber el precio de la oximetría nocturna a domicilio en Córdoba y qué turnos hay.',
        reviewed: '2026-10-27',
        heroImg: '/artifacts/oximetria/oximetria-nocturna-domicilio-cordoba.jpg',
        intro: '¿Tu médico te pidió una oximetría nocturna? Es el estudio que mide tu oxígeno en sangre durante toda la noche con un sensor en el dedo. En INSER SALUD la hacemos a domicilio en Córdoba: se entrega el oxímetro en tu casa, dormís en tu cama como cualquier noche y se devuelve al día siguiente. Del registro sale el informe que evalúa tu médico.',
        ctaSanti: 'Hola Santi, quiero hacerme una oximetría nocturna a domicilio en Córdoba. ¿Cómo es y qué necesito?',
        sections: [
            {
                title: '¿Qué es la oximetría nocturna?',
                content: 'Es un estudio que registra en forma continua la saturación de oxígeno en sangre (SpO₂) y la frecuencia cardíaca mientras dormís. Se hace con un oxímetro de pulso con memoria: un sensor que se coloca en el dedo y una pequeña unidad en la muñeca que guarda los datos de toda la noche.\n\nNo es lo mismo que controlarte la saturación un momento con el saturómetro. La oximetría nocturna toma miles de mediciones durante el sueño y muestra cuántas veces y durante cuánto tiempo baja tu oxígeno. Hay personas que saturan bien de día y bajan de noche, y eso solo se ve con este estudio.\n\nEs un estudio no invasivo: no hay agujas, ni cables en la cara, ni cánulas.',
                img: { src: '/artifacts/oximetria/oximetro-de-pulso-nocturno.jpg', alt: 'Oxímetro de pulso con sensor en el dedo para la oximetría nocturna' },
            },
            {
                title: 'Hacemos la oximetría nocturna a domicilio en Córdoba',
                content: 'En INSER SALUD hacemos la oximetría nocturna en tu casa, en Córdoba Capital y alrededores. Lo coordinamos por WhatsApp con el pedido de tu médico. Se entrega el oxímetro en tu domicilio y te explicamos cómo colocarte el sensor; dormís una noche con él y se devuelve al día siguiente.\n\nDel registro sale el informe con el gráfico de toda la noche y los índices que evalúa tu médico: saturación media y mínima, índice de desaturación y porcentaje del tiempo por debajo de 90 %.\n\nTrabajamos en forma particular y te damos factura para que gestiones el reintegro ante tu obra social o prepaga.',
                img: { src: '/artifacts/oximetria/oximetria-a-domicilio-visita.jpg', alt: 'Visita a domicilio para colocar el oxímetro de la oximetría nocturna en Córdoba' },
            },
            {
                title: 'Beneficios de hacer la oximetría nocturna en tu casa',
                content: 'Dormís en tu cama. El registro refleja una noche real tuya y no una noche incómoda en un lugar que no conocés. Eso hace que el estudio muestre mejor lo que te pasa todas las noches.\n\nSin traslados ni internación. Es ideal para personas mayores, con movilidad reducida o que ya usan oxígeno, que no tienen que salir de su casa para estudiarse.\n\nSolo un sensor en el dedo. Es un estudio cómodo de tolerar: no hay cables en la cara ni en el pecho.\n\nCon tu tratamiento de siempre. Si usás oxígeno, CPAP o BiPAP y tu médico lo pide, el estudio se hace con el equipo puesto, en las mismas condiciones de todas las noches. Así se ve si el tratamiento está cumpliendo.\n\nFácil de repetir. Si tu médico quiere controlar cómo evolucionás o si cambió el flujo de oxígeno indicado, el estudio se vuelve a hacer sin complicaciones.\n\nUn solo interlocutor. Si el resultado muestra que necesitás oxígeno o un equipo, en Córdoba te acompañamos también en ese paso.',
                img: { src: '/artifacts/oximetria/beneficios-oximetria-nocturna-domicilio.jpg', alt: 'Paciente en su casa con el oxímetro de pulso: beneficios de hacer la oximetría nocturna a domicilio' },
            },
            {
                title: 'Para qué sirve la oximetría nocturna',
                content: 'Detectar desaturaciones durante el sueño. En EPOC, fibrosis pulmonar y otras enfermedades respiratorias el oxígeno puede bajar de noche aunque de día esté bien.\n\nEvaluar si hace falta oxígeno nocturno, y controlar si el flujo indicado alcanza. Para esto el estudio se puede hacer con el concentrador puesto, al flujo que te indicó tu médico.\n\nOrientar la sospecha de apnea del sueño. Las caídas repetidas del oxígeno son una señal de alerta, pero para confirmar la apnea hace falta la [poligrafía respiratoria](/estudio-del-sueno-cordoba).\n\nSeguir a pacientes con enfermedades neuromusculares o con ventilación no invasiva. Ayuda a ver cómo se oxigenan de noche y si el [BiPAP](/bipap-cordoba) está cumpliendo. No mide el dióxido de carbono: si se sospecha hipoventilación, tu médico puede pedir estudios complementarios.\n\nControlar el tratamiento con CPAP. Permite ver si, con el equipo puesto, el oxígeno se mantiene estable durante la noche.',
                img: { src: '/artifacts/oximetria/oximetria-nocturna-con-oxigeno.jpg', alt: 'Paciente con oxigenoterapia y oxímetro de pulso durante la oximetría nocturna' },
            },
            {
                title: 'Qué dice el informe de la oximetría nocturna',
                content: 'Saturación media: el promedio de oxígeno en sangre durante toda la noche.\n\nSaturación mínima: el valor más bajo que alcanzó el registro.\n\nÍndice de desaturación de oxígeno (ODI): cuántas veces por hora cae la saturación un 3 % o un 4 % respecto de su valor previo. Un índice alto sugiere eventos respiratorios repetidos, como en la apnea del sueño.\n\nT90 (o CT90): el porcentaje del tiempo de registro con saturación por debajo de 90 %. En EPOC, pasar el 30 % o más de la noche por debajo de 90 % es uno de los criterios que se usan para hablar de desaturación nocturna.\n\nFrecuencia cardíaca y el gráfico completo de la noche, que permite ver en qué momento y con qué forma ocurren las caídas.\n\nLa interpretación del informe la hace el médico: es quien define el diagnóstico y si hace falta un tratamiento. Nosotros hacemos el estudio y te acompañamos con el equipamiento.\n\nContenido revisado por el Lic. Sergio Giorda (MP 2123), kinesiólogo con 25 años en terapia intensiva y director de INSER SALUD. Última revisión: octubre 2026.',
                img: { src: '/artifacts/oximetria/informe-oximetria-nocturna.jpg', alt: 'Médico revisando con el paciente el gráfico del informe de oximetría nocturna' },
            },
            {
                title: 'Oximetría nocturna o poligrafía: cuál te corresponde',
                content: 'La oximetría nocturna registra el oxígeno en sangre y la frecuencia cardíaca con un sensor en el dedo. Es el estudio indicado para ver si bajás el oxígeno de noche, si necesitás oxígeno nocturno o si el que usás alcanza.\n\nLa [poligrafía respiratoria](/estudio-del-sueno-cordoba) suma el flujo de aire, el ronquido, el esfuerzo respiratorio y la posición. Da el índice de apnea-hipopnea (IAH) y es la que diagnostica la apnea del sueño. La oximetría puede orientar la sospecha, pero no la reemplaza.\n\nLas dos las hacemos a domicilio en Córdoba. Cuál te corresponde lo decide tu médico.',
            },
            {
                title: 'Cómo prepararte para la noche del estudio',
                content: 'Sacá el esmalte o las uñas postizas del dedo donde va el sensor: alteran la lectura.\n\nColocate el sensor antes de dormir, como te explicamos en la entrega, y mantené las manos tibias.\n\nSi usás oxígeno, CPAP o BiPAP, usalo como todas las noches, salvo que tu médico indique otra cosa. Tomá tu medicación habitual.\n\nDormí con normalidad. Si te levantás al baño, no hace falta sacarte el oxímetro. Lo importante es que registre la mayor parte de la noche de sueño.\n\nA la mañana te lo sacás y se devuelve el equipo para descargar el registro y armar el informe.',
            },
            {
                title: 'Si el estudio muestra que bajás el oxígeno de noche',
                content: 'Si tu médico indica oxigenoterapia nocturna, en Córdoba podés [alquilar un concentrador de oxígeno](/alquiler-concentrador-oxigeno-cordoba) o comprarlo, con entrega e instalación a domicilio. El equipo llega configurado con el flujo que indicó tu médico y la instalación la hace personal profesional que te explica cómo usarlo. Más información en [oxígeno a domicilio en Córdoba](/oxigeno-a-domicilio-cordoba).\n\nSi el patrón del registro hace sospechar apnea del sueño, el paso siguiente suele ser la [poligrafía respiratoria domiciliaria](/estudio-del-sueno-cordoba), que también hacemos en tu casa.\n\nPrecios de referencia para comprar un concentrador: BMC estacionario $999.000 y Yuwell 7F-5B de 5 litros $1.170.000 (oferta puntual: 6 cuotas sin interés de $195.000 y envío sin cargo a todo el país, hasta agotar stock). Aparatología aprobada por ANMAT. Los precios se actualizan: confirmá el valor del día por WhatsApp.',
            },
        ],
        products: [
            { name: 'Concentrador de oxígeno BMC estacionario', price: '$999.000' },
            { name: 'Concentrador estacionario Yuwell 7F-5B de 5 litros', price: '$1.170.000' },
        ],
        faq: [
            { q: '¿Cuánto cuesta la oximetría nocturna a domicilio en Córdoba?', a: 'Te pasamos el precio por WhatsApp: escribinos al +54 9 351 206-5320 (o tocá "Ver precio por WhatsApp") y te respondemos con el valor y los turnos disponibles. La hacemos en tu casa, durante una noche, con un oxímetro de muñeca, y te entregamos el informe para tu médico.' },
            { q: '¿Qué es una oximetría nocturna?', a: 'Es un estudio que mide en forma continua el oxígeno en sangre (SpO₂) y la frecuencia cardíaca mientras dormís, con un sensor en el dedo conectado a un oxímetro con memoria. Muestra cuántas veces y durante cuánto tiempo baja tu oxígeno durante la noche.' },
            { q: '¿Hacen la oximetría nocturna a domicilio en Córdoba?', a: 'Sí. En INSER SALUD hacemos la oximetría nocturna a domicilio en Córdoba Capital y alrededores: se entrega el oxímetro en tu casa, dormís una noche con él y se devuelve al día siguiente. Del registro sale el informe para tu médico. Coordinalo por WhatsApp.' },
            { q: '¿Para qué sirve la oximetría nocturna?', a: 'Para detectar si tu oxígeno baja mientras dormís, evaluar si necesitás oxígeno nocturno o si el flujo indicado alcanza, orientar la sospecha de apnea del sueño y controlar tratamientos con CPAP o BiPAP. Se usa mucho en EPOC, fibrosis pulmonar y enfermedades neuromusculares.' },
            { q: '¿Cuáles son los beneficios de hacerla en casa?', a: 'Dormís en tu propia cama, así que el registro refleja una noche real tuya. No hay traslados ni internación, lo que es clave para personas mayores, con movilidad reducida o que usan oxígeno. Además se puede hacer con tu tratamiento de siempre puesto y repetirla fácilmente para controles.' },
            { q: '¿Necesito pedido médico?', a: 'Sí. La oximetría nocturna la indica tu médico, que es también quien interpreta el informe. Mandanos el pedido por WhatsApp y coordinamos el día.' },
            { q: '¿Es molesto dormir con el oxímetro?', a: 'No. Es un estudio no invasivo: solo llevás un sensor en el dedo y una pequeña unidad en la muñeca. No hay cables en la cara ni en el pecho y dormís en tu cama como cualquier noche.' },
            { q: '¿Puedo hacerla con el oxígeno o el CPAP puesto?', a: 'Sí, si tu médico lo indica. Muchas veces se pide justamente así, para ver si el oxígeno o el equipo están cumpliendo durante la noche. Usalo como todas las noches.' },
            { q: '¿La oximetría nocturna diagnostica la apnea del sueño?', a: 'No la confirma. Las caídas repetidas del oxígeno pueden hacer sospechar apnea, pero el diagnóstico se hace con la [poligrafía respiratoria](/estudio-del-sueno-cordoba) o la polisomnografía, que miden además el flujo de aire y el esfuerzo respiratorio. Las dos las hacemos a domicilio en Córdoba.' },
            { q: '¿Qué son el ODI y el T90 del informe?', a: 'El ODI (índice de desaturación de oxígeno) cuenta cuántas veces por hora cae la saturación un 3 % o un 4 %. El T90 es el porcentaje del tiempo con saturación por debajo de 90 %. Junto con la saturación media y la mínima, son los datos que evalúa tu médico.' },
            { q: '¿Puedo tener las uñas pintadas?', a: 'Conviene sacar el esmalte y las uñas postizas del dedo donde va el sensor, porque pueden alterar la lectura del oxígeno.' },
        ],
        related: [
            { label: 'Poligrafía respiratoria domiciliaria (estudio del sueño)', href: '/estudio-del-sueno-cordoba' },
            { label: 'Oxígeno a domicilio en Córdoba', href: '/oxigeno-a-domicilio-cordoba' },
            { label: 'Alquiler de concentrador de oxígeno en Córdoba', href: '/alquiler-concentrador-oxigeno-cordoba' },
            { label: 'EPOC', href: '/patologia/epoc' },
            { label: 'Curso gratuito (ebook): Oxigenoterapia', href: '/academia/ebook/oxigenoterapia' },
        ],
    },
    {
        slug: 'bipap-cordoba',
        waPrecio: 'Hola, quiero saber el precio del alquiler de un BiPAP en Córdoba.',
        waPrecioLabel: 'Pedir precio de alquiler por WhatsApp',
        h1: 'BiPAP en Córdoba: venta y alquiler',
        metaTitle: 'BiPAP en Córdoba | Venta y Alquiler | EPOC y ELA | INSER SALUD',
        metaTitleSalud: 'BiPAP a Domicilio en Córdoba | Venta y Alquiler | INSER',
        description: 'BiPAP en Córdoba para EPOC, enfermedades neuromusculares e hipoventilación. Venta y alquiler de equipos ANMAT, con entrega a domicilio y soporte.',
        heroImg: '/artifacts/products/2cffdc89-7433-4bcb-80cd-7f2862733ec0.jpg',
        intro: 'En INSER SALUD ofrecemos BiPAP en Córdoba, en venta y alquiler, para EPOC, enfermedades neuromusculares (ELA, AME), hipoventilación y apnea compleja. Equipos aprobados por ANMAT, con entrega a domicilio, adaptación y soporte técnico.',
        ctaSanti: 'Hola Santi, necesito un BiPAP en Córdoba. ¿Tienen en venta y alquiler? ¿Cuál me conviene?',
        sections: [
            { title: '¿Qué es un BiPAP y cuándo se usa?', content: 'El BiPAP (o BPAP) entrega dos niveles de presión: uno mayor al inhalar (IPAP) y otro menor al exhalar (EPAP), lo que facilita la respiración. Puede incluir frecuencia respiratoria de respaldo (modo S/T).\n\nSe indica en EPOC, enfermedades neuromusculares (ELA, AME), síndrome de hipoventilación y en apnea del sueño compleja que no responde al CPAP.' },
            { title: 'BiPAP o CPAP: ¿cuál necesito?', content: 'El CPAP entrega una sola presión continua y es el tratamiento estándar de la apnea del sueño. El BiPAP entrega dos presiones y se usa cuando hace falta asistir tanto la inhalación como la exhalación, o cuando se necesitan presiones altas que con CPAP serían incómodas.\n\nLa indicación la define tu médico; nosotros te ayudamos a elegir el equipo correcto.' },
            { title: 'Venta y alquiler con soporte', content: 'Vendemos y alquilamos BiPAP en Córdoba con entrega e instalación a domicilio, configuración según tu prescripción, asesoramiento para elegir la [máscara adecuada](/mascaras-cpap) (se cobra aparte, tanto en la venta como en el alquiler) y soporte técnico continuo. Aparatología aprobada por ANMAT con garantía. Si estás fuera de Córdoba, [comprá tu BiPAP con envío a todo el país](/comprar-bipap-argentina).' },
            {
                title: 'Evidencia científica: la ventilación no invasiva en EPOC y enfermedades neuromusculares',
                content: 'La ventilación no invasiva (VNI) con dos niveles de presión es uno de los tratamientos con mayor respaldo en medicina respiratoria. En las exacerbaciones de EPOC con retención de dióxido de carbono, la VNI reduce la necesidad de intubación y la mortalidad, y es el estándar de cuidado recomendado por las guías internacionales (GOLD).\n\nEn EPOC estable con hipercapnia crónica, el ensayo de Köhnlein y colaboradores (2014) mostró que la VNI domiciliaria bien configurada mejora la sobrevida, y el ensayo HOT-HMV (Murphy y col., 2017) demostró que sumar VNI al oxígeno domiciliario tras una exacerbación prolonga el tiempo libre de reinternaciones.\n\nEn enfermedades neuromusculares como la ELA, el trabajo de Bourke y colaboradores (2006) demostró que la VNI mejora tanto la sobrevida como la calidad de vida, y las guías la recomiendan de forma temprana cuando aparecen signos de hipoventilación. Para estos pacientes es clave que el equipo cuente con frecuencia respiratoria de respaldo (modo S/T), como el BiPAP BMC G3.\n\nNota: la indicación de VNI, los modos y las presiones los define siempre el médico tratante. Esta reseña es informativa. Revisada por el Lic. Sergio Giorda (MP 2123), kinesiólogo con 25 años en terapia intensiva y director de INSER SALUD. Última revisión: agosto 2026.',
            },
            {
                title: 'No te entregamos una caja',
                content: 'Tu equipo llega configurado según la indicación de tu médico (presión, flujo, modo), listo para usar desde la primera noche. No tenés que aprender a programarlo ni adivinar valores.\n\nLa instalación la hace personal profesional especializado, que te explica cómo usarlo, cómo limpiarlo y qué esperar los primeros días. Te quedás con el equipo funcionando y sabiendo usarlo, no con un manual.\n\nEsto vale tanto si comprás como si alquilás. Es la diferencia entre recibir un aparato y empezar un tratamiento.',
            },
        ],
        products: [
            { name: 'BiPAP BMC G3 con frecuencia respiratoria y humidificador', price: '$1.300.000', ficha: '/producto/bipap-bmc-g3' },
            { name: 'Ventilador STELLAR 150 ResMed con humidificador y batería', price: 'U$S 7.342' },
        ],
        faq: [
            { q: '¿Cuánto cuesta un BiPAP en Córdoba?', a: 'El BiPAP BMC G3 está en $1.300.000. También hay opciones de alta gama y alquiler. Confirmá el precio del día por WhatsApp.' },
            { q: '¿Cuál es la diferencia entre BiPAP y CPAP?', a: 'El CPAP da una presión fija continua; el BiPAP da dos presiones (inhalación y exhalación) y se usa en EPOC, enfermedades neuromusculares e hipoventilación.' },
            { q: '¿Alquilan BiPAP?', a: 'Sí, ofrecemos venta y alquiler de BiPAP en Córdoba con entrega a domicilio y soporte técnico. Tanto en la compra como en el alquiler, la máscara se cobra aparte, y te asesoramos para elegirla.' },
            { q: '¿Sirve para EPOC y ELA?', a: 'Sí. El BiPAP es uno de los tratamientos de referencia en EPOC, ELA y otras enfermedades neuromusculares, siempre según indicación médica.' },
        ],
        related: [
            { label: 'Precio de BiPAP y compra con envío a todo el país', href: '/comprar-bipap-argentina' },
            { label: 'Todo el alquiler de equipos respiratorios en Córdoba', href: '/alquiler-equipos-respiratorios-cordoba' },
            { label: 'EPOC', href: '/patologia/epoc' },
            { label: 'ELA (Esclerosis Lateral Amiotrófica)', href: '/patologia/esclerosis-lateral-amiotrofica' },
            { label: 'Comprar CPAP en Córdoba', href: '/comprar-cpap-cordoba' },
            { label: 'Cough Assist (asistente de tos)', href: '/cough-assist-asistente-de-tos' },
            { label: 'Ventilador STELLAR 150', href: '/ventilador-stellar-150' },
            { label: 'Curso gratuito (ebook): Ventilación no invasiva (CPAP y BiPAP)', href: '/academia/ebook/ventilacion-no-invasiva' },
            { label: 'Ventilación no invasiva (VNI) domiciliaria en Córdoba', href: '/ventilacion-no-invasiva-domiciliaria-cordoba' },
        ],
    },
    {
        slug: 'oxigeno-a-domicilio-cordoba',
        waPrecio: 'Hola, quiero saber el precio del alquiler de oxígeno a domicilio en Córdoba.',
        waPrecioLabel: 'Pedir precio de alquiler por WhatsApp',
        h1: 'Oxígeno a domicilio en Córdoba',
        metaTitle: 'Oxígeno a domicilio en Córdoba: cotización en el día | INSER',
        metaTitleSalud: 'Oxígeno a domicilio en Córdoba: cotización en el día | INSER',
        description: 'Concentrador de oxígeno a domicilio en Córdoba, instalado en el día por personal especializado. Alquiler cotizado por WhatsApp; venta desde $999.000.',
        heroImg: '/artifacts/products/concentrador_bmc_1.jpg',
        intro: 'En INSER SALUD llevamos el oxígeno a tu casa en Córdoba. Ofrecemos oxigenoterapia domiciliaria con concentradores de oxígeno fijos y portátiles, en venta y alquiler, con entrega, instalación y capacitación de uso.',
        ctaSanti: 'Hola Santi, necesito oxígeno a domicilio en Córdoba. ¿Qué opciones tienen y cómo es la entrega?',
        sections: [
            { title: '¿Qué es la oxigenoterapia domiciliaria?', content: 'Es el aporte de oxígeno suplementario en el hogar cuando la saturación de oxígeno en sangre es baja. Se indica en EPOC, [fibrosis pulmonar](/patologia/fibrosis-pulmonar), secuelas post-COVID y otros cuadros respiratorios crónicos, siempre según prescripción médica (flujo en litros por minuto).' },
            { title: 'Concentrador, tubo o mochila de oxígeno', content: 'El concentrador estacionario filtra el aire y entrega oxígeno de forma continua en el hogar, sin recargas. El concentrador portátil tiene batería para salir. También contamos con tubos y mochilas de oxígeno para traslados. Te ayudamos a elegir según tu necesidad.' },
            { title: 'Entrega e instalación a domicilio en el día', content: 'Llevamos el equipo a tu casa en Córdoba Capital y alrededores, normalmente en el día, lo instalamos y te capacitamos en el uso seguro. Incluye soporte técnico. Disponible en venta y alquiler. Aparatología aprobada por ANMAT.' },
            {
                title: 'No te entregamos una caja',
                content: 'Tu equipo llega configurado según la indicación de tu médico (presión, flujo, modo), listo para usar desde la primera noche. No tenés que aprender a programarlo ni adivinar valores.\n\nLa instalación la hace personal profesional especializado, que te explica cómo usarlo, cómo limpiarlo y qué esperar los primeros días. Te quedás con el equipo funcionando y sabiendo usarlo, no con un manual.\n\nEsto vale tanto si comprás como si alquilás. Es la diferencia entre recibir un aparato y empezar un tratamiento.',
            },
            {
                title: 'Oxígeno todo el día: qué quiere decir',
                content: 'Es una consulta que mezcla dos cosas distintas.\n\nUna es el equipo. Los concentradores estacionarios que entregamos están declarados para uso continuo, de día y de noche, así que soportan cualquier esquema que te hayan indicado. El BMC trabaja entre 0,5 y 5 litros por minuto con pureza igual o mayor al 93%, y el [Yuwell de 10 litros](/concentrador-oxigeno-10-litros) llega hasta 10 L/min para casos de alta demanda.\n\nLa otra es cuántas horas por día tenés que usarlo, y eso lo define tu médico según los resultados de saturación y gases en sangre. En oxigenoterapia domiciliaria las indicaciones suelen ser de muchas horas diarias, generalmente de 16 o más.\n\nY una aclaración práctica: respondemos por WhatsApp todos los días de 8 a 20 hs; no hay guardia ni atención de urgencias. La entrega y la instalación en Córdoba las coordinamos con vos.',
            },
            {
                title: 'Qué trae cada opción de oxígeno',
                content: 'El concentrador estacionario BMC ($999.000) viene con control remoto para manejarlo a distancia y medidor de pureza de oxígeno integrado, con display digital que muestra pureza, flujo y horas de uso. Tiene 2 años de garantía.\n\nEl Yuwell de 10 litros ($2.800.000) es el de alto flujo: llega al doble del concentrador estándar de 5 L, tiene ruedas para traslado dentro de la casa y alarmas de seguridad por corte de energía y por baja concentración. Garantía de 1 año oficial.\n\nLa mochila de oxígeno es otra categoría: un tubo portátil de oxígeno medicinal con regulador, bolso de transporte y carga inicial incluida, de alrededor de 1,8 kg. Da entre 1 y 3 horas según el flujo indicado y no requiere electricidad ni batería, así que sirve para salidas cortas, un turno médico o cuando la batería no alcanza. Cuando se agota, se recarga en INSER SALUD.\n\nSi pasás buena parte del día fuera de casa, la opción es un [concentrador portátil](/concentrador-oxigeno-portatil-cordoba).',
            },
            {
                title: 'El concentrador en tu casa: ruido, consumo y limpieza',
                content: 'El concentrador funciona enchufado a la corriente: toma el aire del ambiente, le extrae el nitrógeno y entrega oxígeno concentrado. No hay tubos que reponer ni recargas que pagar mientras esté enchufado.\n\nSobre ruido y consumo, el concentrador estacionario Yuwell de 5 L/min de nuestro catálogo declara menos de 45 dB y unos 300 W, y pesa 14 kg con ruedas para pasarlo de una habitación a otra. El estacionario es el equipo que se usa durante la noche y en las horas en que la persona está en el hogar.\n\nEl mantenimiento es simple: el filtro externo se limpia con agua una vez por mes y se deja secar. Los filtros internos se cambian con menos frecuencia y te avisamos cuándo corresponde.\n\nSi estás en Córdoba, todo esto te lo mostramos en tu casa el día de la instalación, junto con el encendido y la regulación de flujo.',
            },
            {
                title: 'Qué conviene tener a mano antes de escribirnos',
                content: 'Con tres datos te cotizamos sin vueltas.\n\nPrimero, cuántos litros por minuto te indicaron. Es el dato que define todo: hasta 5 L/min lo cubre un concentrador estacionario estándar, y por encima de eso necesitás un equipo de alto flujo.\n\nSegundo, cuántas horas por día y si también es de noche. El estacionario entrega flujo continuo; los portátiles a pulso liberan oxígeno cuando detectan la inspiración, y durante el sueño la respiración se vuelve más suave, así que para la noche lo habitual es el estacionario en casa.\n\nTercero, si necesitás salir. Ahí se define si sumás un portátil o una mochila para los traslados.\n\nSi no tenés la indicación a mano, mandanos una foto por WhatsApp y te decimos qué equipo cumple con lo que te prescribieron. Para cotizar no te pedimos DNI, dirección ni obra social: esos datos recién hacen falta al cerrar la operación.',
            },
        ],
        products: [
            { name: 'Concentrador de oxígeno BMC estacionario (control remoto + medidor de O₂)', price: '$999.000' },
            { name: 'Mochila / tubo de oxígeno portátil', price: 'consultar' },
        ],
        faq: [
            { q: '¿Cuánto cuesta alquilar oxígeno a domicilio en Córdoba?', a: 'El alquiler se cotiza por WhatsApp en el día, según el equipo y el flujo que indicó tu médico, e incluye la entrega y la instalación a cargo de personal especializado. Para comprar, el concentrador BMC estacionario sale $999.000 y el Yuwell 7F-5B de 5 litros $1.170.000, con cuotas fijas con Banco Galicia.' },
            { q: '¿Dónde alquilar oxígeno a domicilio en Córdoba?', a: 'En INSER SALUD alquilamos y vendemos concentradores de oxígeno en Córdoba: te lo llevamos a tu casa, lo dejamos configurado según la indicación médica y te explicamos cómo usarlo. Escribinos por WhatsApp al +54 9 351 206-5320; el soporte es de 8 a 20 hs. No atendemos urgencias: ante una emergencia, llamá a tu servicio de emergencias.' },
            { q: '¿Atienden de noche o los fines de semana?', a: 'Atendemos todos los días, también sábados y domingos, de 8 a 20 hs por WhatsApp y teléfono. No hay guardia técnica ni atendemos urgencias: ante una emergencia, llamá a tu servicio de emergencias. Los concentradores que entregamos sí están preparados para uso continuo, de día y de noche, y la entrega e instalación en Córdoba la coordinamos con vos, normalmente en el día.' },
            { q: '¿Hacen entrega de oxígeno a domicilio en Córdoba?', a: 'Sí, entregamos e instalamos concentradores de oxígeno a domicilio en Córdoba Capital y alrededores, normalmente en el día.' },
            { q: '¿Necesito receta médica para el oxígeno?', a: 'La oxigenoterapia se usa según indicación médica (flujo en litros por minuto). Te asesoramos para que el equipo cumpla con lo prescripto.' },
            { q: '¿Conviene concentrador fijo o portátil?', a: 'El fijo es para uso continuo en casa; el portátil tiene batería para salir o viajar. Muchos pacientes combinan ambos.' },
            { q: '¿Venden o alquilan?', a: 'Las dos cosas. Tenés el concentrador BMC estacionario desde $999.000 y el [alquiler de concentrador de oxígeno en Córdoba](/alquiler-concentrador-oxigeno-cordoba), que se cotiza por WhatsApp.' },
            { q: '¿Puedo usar el concentrador toda la noche mientras duermo?', a: 'Los concentradores estacionarios que entregamos están declarados para uso continuo, de día y de noche, y entregan flujo continuo. Los portátiles a pulso liberan oxígeno cuando detectan la inspiración, y durante el sueño la respiración se vuelve más suave: por eso solo se usan de noche si son de flujo continuo y tu médico lo autorizó. Cuántas horas por día usarlo lo define tu médico.' },
            { q: '¿Cuánta electricidad consume un concentrador de oxígeno?', a: 'Poca para lo que hace. El concentrador estacionario Yuwell de 5 L/min declara alrededor de 300 W. A cambio no tenés costo de recarga: el equipo produce oxígeno a partir del aire del ambiente todo el tiempo que esté enchufado, sin tubos que reponer.' },
            { q: '¿Qué pasa si se corta la luz?', a: 'El concentrador necesita estar enchufado para funcionar. Para esos casos está la mochila de oxígeno, que es un tubo con regulador y bolso, no depende de electricidad ni de batería y rinde entre 1 y 3 horas según el flujo indicado. Si querés tener ese respaldo, decínoslo cuando cotizamos y lo incluimos en el presupuesto. Qué respaldo corresponde en tu caso conviene consultarlo con tu médico.' },
        ],
        related: [
            { label: 'Concentrador o tubo de oxígeno: diferencias', href: '/concentrador-o-tubo-de-oxigeno' },
            { label: 'Todo el alquiler de equipos respiratorios en Córdoba', href: '/alquiler-equipos-respiratorios-cordoba' },
            { label: 'Alquiler de concentrador de oxígeno en Córdoba', href: '/alquiler-concentrador-oxigeno-cordoba' },
            { label: 'Concentrador de oxígeno portátil', href: '/concentrador-oxigeno-portatil-cordoba' },
            { label: 'Comprar concentrador de oxígeno portátil (envío nacional)', href: '/comprar-concentrador-oxigeno-portatil-argentina' },
            { label: 'Oximetría nocturna a domicilio', href: '/oximetria-nocturna-cordoba' },
            { label: 'EPOC', href: '/patologia/epoc' },
            { label: 'Curso gratuito (ebook): Oxigenoterapia, de la guardia a casa (equipos domiciliarios)', href: '/academia/ebook/oxigenoterapia' },
        ],
    },
    {
        slug: 'concentrador-oxigeno-portatil-cordoba',
        waPrecio: 'Hola, quiero saber el precio del alquiler de un concentrador de oxígeno portátil en Córdoba.',
        waPrecioLabel: 'Pedir precio de alquiler por WhatsApp',
        h1: 'Concentrador de oxígeno portátil en Córdoba',
        metaTitle: 'Concentrador de Oxígeno Portátil en Córdoba | Venta y Alquiler | INSER SALUD',
        metaTitleSalud: 'Concentrador de Oxígeno Portátil en Córdoba | INSER SALUD',
        description: 'Concentradores de oxígeno portátiles en Córdoba: livianos, con batería y algunos aptos para vuelos. Venta y alquiler, ANMAT, con entrega a domicilio.',
        heroImg: '/artifacts/products/f18cede5-9404-4eee-a751-01f532e715d7.jpg',
        intro: 'En INSER SALUD tenés concentradores de oxígeno portátiles en Córdoba: livianos, con batería y autonomía para salir, trabajar o viajar. Venta y alquiler, con asesoramiento para elegir el modelo según tu flujo y tu rutina.',
        ctaSanti: 'Hola Santi, busco un concentrador de oxígeno portátil en Córdoba. ¿Qué modelos tienen y cuál es apto para vuelos?',
        sections: [
            { title: '¿Para quién es un concentrador portátil?', content: 'Para quienes necesitan oxígeno pero no quieren quedar atados a un equipo fijo: personas activas, que salen, trabajan o viajan. Funciona con batería y se recarga en casa o en el auto.' },
            { title: 'Modelos disponibles', content: 'GCE Zen-O: premium, pulso y flujo continuo de 0,5 a 2 L/min, con dos baterías y carro, homologado para vuelos. Philips SimplyGo: pulso y flujo continuo de 0,5 a 2 L/min, apto para viajes.\n\nTe ayudamos a elegir según el flujo que indicó tu médico.' },
            { title: 'Venta y alquiler', content: 'Ofrecemos los portátiles en venta y alquiler, con entrega a domicilio en Córdoba, capacitación de uso y soporte técnico. Aparatología aprobada por ANMAT.' },
            {
                title: 'Pulso o flujo continuo: la diferencia que más importa',
                content: 'No todos los portátiles entregan el oxígeno de la misma manera, y esta es la confusión más frecuente.\n\nLos equipos de PULSO liberan una bocanada de oxígeno cada vez que la persona inhala. Son más chicos, más livianos y la batería dura más, pero no sirven si tu médico indicó flujo continuo, porque durante el sueño la respiración se vuelve más superficial y el equipo puede no detectarla.\n\nLos de FLUJO CONTINUO entregan oxígeno de forma constante, igual que un concentrador de casa, pero pesan más y consumen más batería.\n\nAntes de comprar, fijate en tu indicación médica: si dice litros por minuto continuos, necesitás un equipo de flujo continuo. Mandanos la indicación por WhatsApp y te confirmamos qué modelos sirven.',
            },
            {
                title: 'Qué incluye el equipo',
                content: 'Todos nuestros portátiles se entregan con batería, cargador de red y cargador para el auto, bolso o mochila de traslado, cánula nasal y manual en español. El GCE Zen-O viene con dos baterías, lo que le da más autonomía fuera de casa.\n\nAdemás, cuando lo comprás o alquilás en Córdoba, la entrega es a domicilio y te enseñamos a usarlo: cómo cargar la batería, cómo cambiar el filtro y cómo interpretar las alarmas.',
            },
            {
                title: 'Antes de viajar en avión',
                content: 'Si vas a volar, avisanos con tiempo. Las aerolíneas exigen que el equipo esté homologado y suelen pedir un certificado médico y aviso previo. También piden batería suficiente para más tiempo que la duración del vuelo.\n\nLa documentación de homologación la entrega el fabricante y viene con el equipo, para que la presentes en la aerolínea. Consultá igual con tu aerolínea, porque cada una tiene sus propios requisitos.',
            },
            {
                title: 'No te entregamos una caja',
                content: 'Tu equipo llega configurado según la indicación de tu médico (presión, flujo, modo), listo para usar desde la primera noche. No tenés que aprender a programarlo ni adivinar valores.\n\nLa instalación la hace personal profesional especializado, que te explica cómo usarlo, cómo limpiarlo y qué esperar los primeros días. Te quedás con el equipo funcionando y sabiendo usarlo, no con un manual.\n\nEsto vale tanto si comprás como si alquilás. Es la diferencia entre recibir un aparato y empezar un tratamiento.',
            },
        ],
        products: [
            { name: 'Concentrador portátil GCE Zen-O (2 baterías + carro, apto vuelos)', price: 'consultar' },
            { name: 'Concentrador portátil Philips SimplyGo', price: 'consultar' },
        ],
        faq: [
            { q: '¿Cuánto cuesta un concentrador de oxígeno portátil en Córdoba?', a: 'Depende del modelo y la autonomía. Escribinos por WhatsApp y te pasamos precios de venta y alquiler actualizados.' },
            { q: '¿Hay concentradores portátiles aptos para vuelos?', a: 'Sí, modelos como el GCE Zen-O y el Philips SimplyGo están homologados para volar. Consultanos antes de viajar.' },
            { q: '¿Cuánta autonomía tienen?', a: 'Varía según el modelo y la configuración de flujo; los modelos con doble batería ofrecen varias horas. Te asesoramos según tu uso.' },
            { q: '¿Se pueden alquilar?', a: 'Sí, ofrecemos venta y alquiler de concentradores portátiles con entrega a domicilio en Córdoba.' },
            { q: '¿Puedo usar el portátil mientras duermo?', a: 'Solo si es de flujo continuo y tu médico lo autorizó. Los equipos de pulso dependen de detectar cada inspiración, y durante el sueño la respiración se vuelve más suave. Consultalo con tu neumonólogo antes de usarlo de noche.' },
            { q: '¿Cuánta batería dura un concentrador portátil?', a: 'Depende del modelo y del flujo configurado: a mayor flujo, menos autonomía. Los modelos con doble batería, como el GCE Zen-O, dan varias horas de uso. Decinos cuántas horas necesitás fuera de casa y te recomendamos el que corresponde.' },
            { q: '¿Hacen mucho ruido?', a: 'Bastante menos que un concentrador estacionario. Se pueden usar en una oficina o en una reunión sin molestar.' },
        ],
        related: [
            { label: 'Todo el alquiler de equipos respiratorios en Córdoba', href: '/alquiler-equipos-respiratorios-cordoba' },
            { label: 'Oxígeno a domicilio en Córdoba', href: '/oxigeno-a-domicilio-cordoba' },
            { label: 'Alquiler de concentrador de oxígeno', href: '/alquiler-concentrador-oxigeno-cordoba' },
            { label: 'EPOC', href: '/patologia/epoc' },
        ],
    },
    {
        slug: 'comprar-cpap-argentina',
        national: true,
        reviewed: '2026-10-27',
        h1: 'Precio de CPAP y AutoCPAP en Argentina: comprá con envío a todo el país',
        metaTitle: '¿Cuánto sale un CPAP? Precio desde $520.000 | INSER',
        metaTitleSalud: '¿Cuánto sale un CPAP? Precio desde $520.000 | INSER',
        description: '¿Cuánto sale un CPAP? Desde $520.000 (BMC G2S). AutoCPAP $630.000 y ResMed AirSense 10 $974.000. Cuotas Banco Galicia, ANMAT y envío a todo el país.',
        // Arriba de todo, para quien busca alquiler y cae en la pagina de compra (Search Console, dic 2026)
        aviso: { texto: '¿Preferís alquilar? Alquiler de CPAP en Córdoba', href: '/alquiler-cpap-cordoba' },
        heroImg: '/artifacts/products/resmed_airsense10_3.jpg',
        intro: 'En INSER SALUD vendemos CPAP en Argentina, además de AutoCPAP y BiPAP, con envío a todo el país. Vivas en Buenos Aires, Rosario, Salta o donde sea, te enviamos tu equipo aprobado por ANMAT, con garantía, configuración y asesoramiento para que lo uses bien desde el primer día.',
        ctaSanti: 'Hola Santi, quiero comprar un CPAP y me lo envíen a mi provincia. ¿Cómo es el envío y qué modelos tienen?',
        sections: [
            {
                title: '¿Cuánto cuesta un CPAP en Argentina? Precios publicados',
                content: 'Estos son los precios de los CPAP y AutoCPAP de nuestro catálogo, con envío a todo el país. Te los mostramos antes de que preguntes.\nCPAP BMC G2S con humidificador: $520.000 (el más vendido).\nAutoCPAP BMC G2S con humidificador: $630.000 (presión automática, más confort).\nOferta vigente: el CPAP BMC G2S y el AutoCPAP BMC G2S con humidificador se envían sin cargo a todo el país.\nCPAP ResMed AirSense 10: $974.000 (equipo completo, el CPAP de gama alta de nuestro catálogo).\n[BiPAP BMC G3](/comprar-bipap-argentina): $1.300.000 (para EPOC y enfermedades neuromusculares).\n\nLos precios se actualizan; confirmá el valor del día y el costo de envío por WhatsApp.',
            },
            {
                title: '¿Se puede pagar un CPAP en cuotas?',
                content: 'Sí. Todos los equipos se pueden pagar en cuotas fijas con Banco Galicia. El recargo ya está incluido en la cuota, así que sabés desde el primer día cuánto vas a pagar en total:\n3 cuotas: +17% sobre el precio.\n6 cuotas: +29% sobre el precio.\n9 cuotas: +44% sobre el precio.\n\nPor ejemplo, el CPAP BMC G2S de $520.000 queda en $608.400 en 3 cuotas (unos $202.800 cada una), en $670.800 en 6 cuotas (unos $111.800 cada una) o en $748.800 en 9 cuotas (unos $83.200 cada una).\n\nConfirmá el precio del día y el plan de cuotas por WhatsApp antes de pagar.',
            },
            {
                title: 'El CPAP no trae máscara: sumala al presupuesto',
                content: 'Los CPAP y AutoCPAP que vendemos traen el equipo, el humidificador y la tubuladura, pero no la máscara: se compra aparte y la elegimos con vos según cómo respirás al dormir y el talle de tu cara. Cuando armes el presupuesto del tratamiento, sumá la [máscara](/mascaras-cpap). Es la pieza que más influye en que te adaptes: una máscara del tipo o del talle equivocado pierde aire y te despierta. En nuestro catálogo las nasales arrancan en U$S 35 y la nasobucal BMC F6 sale U$S 124.\n\nCon el uso también se reponen los filtros, la almohadilla de la máscara y la tubuladura (la tubuladura universal sale $50.000). Conviene comprar el equipo donde después consigas esos repuestos sin tener que importarlos.',
            },
            {
                title: 'Cómo comprar y recibir tu equipo',
                content: 'Nos escribís por WhatsApp, te asesoramos sobre el equipo según tu indicación médica y coordinamos el envío a tu domicilio en cualquier provincia de Argentina. Te llega configurado y con instrucciones; si necesitás ayuda con la puesta en marcha, te guiamos a distancia.',
            },
            {
                title: '¿CPAP o AutoCPAP? La diferencia, en criollo',
                content: 'Un CPAP fijo entrega toda la noche la misma presión: la que indicó tu médico a partir de tu estudio de sueño. Un AutoCPAP trabaja dentro de un rango, mide tu respiración y sube o baja la presión según lo que vas necesitando en cada momento de la noche.\n\nNinguno es mejor que el otro en abstracto: cuál te corresponde lo define tu médico. En la práctica el AutoCPAP se suele indicar cuando la presión que necesitás varía según la posición o la etapa del sueño, o cuando cuesta adaptarse a una presión fija.\n\nSi tu indicación dice AutoCPAP o dice APAP, es el mismo tipo de equipo con dos nombres. En nuestro catálogo el CPAP BMC G2S sale $520.000 y el AutoCPAP BMC G2S $630.000, los dos con humidificador y con envío a todo el país.',
            },
            {
                title: 'Antes de comprar un CPAP: qué revisar',
                content: 'Sea nuevo o usado, y lo compres donde lo compres, estas son las preguntas que te ahorran problemas:\n¿Está aprobado por ANMAT? Es la autorización para que el equipo se comercialice en Argentina.\n¿Quién responde la garantía en el país y por cuánto tiempo? Un equipo sin garantía local queda sin respaldo ante la primera falla.\n¿Te lo entregan configurado con la presión que indicó tu médico, o lo tenés que programar vos?\n¿El precio incluye humidificador y tubuladura? ¿Y la máscara? Casi nunca viene incluida: preguntá cuánto suma y de qué talle es.\n¿Vas a conseguir repuestos (filtros, máscaras, tubuladuras) acá?\n¿Te dan factura? La vas a necesitar si querés pedir el reintegro a tu obra social o prepaga.\nSi es usado: ¿cuántas horas de uso tiene y quién lo revisó? Un equipo con muchas horas o sin mantenimiento puede no entregar la presión que necesitás.\n\nEn INSER los equipos tienen aprobación de ANMAT y 2 años de garantía oficial, llegan configurados según tu indicación médica y te damos factura oficial.',
            },
            {
                title: 'Obra social y prepaga: cómo pedir el reintegro',
                content: 'Trabajamos de forma particular: no facturamos directo a la obra social ni a la prepaga. Lo que sí hacemos es darte lo que necesitás para gestionar el reintegro.\n1. Pedile a tu médico la indicación del equipo (tipo de equipo y presión) con tu estudio del sueño.\n2. Pedinos un presupuesto formal con esa indicación.\n3. Presentá el presupuesto en tu obra social o prepaga y consultá qué parte cubre y qué documentación te piden.\n4. Cuando comprás, te entregamos factura oficial para completar el trámite.\n\nQué cubre y en qué plazos depende de cada obra social y de tu plan: confirmalo siempre con ellos antes de comprar.',
            },
            {
                title: 'CPAP y AutoCPAP: la ficha de cada modelo',
                content: 'Cada equipo tiene su ficha con precio, características, fotos y qué incluye.\nCPAP de presión fija: [BMC G2S](/producto/cpap-bmc-g2s) · [ResMed AirSense 10](/producto/cpap-resmed-airsense-10) · [Yuwell YH-360](/producto/cpap-yuwell-yh-360).\nAutoCPAP de presión automática: [BMC G2S AutoCPAP](/producto/autocpap-bmc-g2s) · [ResMed AirSense 10 AutoSet](/producto/autocpap-resmed-airsense-10).\nPara cortes de luz y viajes: [batería portátil para CPAP y BiPAP Paopaoyu P5](/producto/bateria-cpap-paopaoyu-p5).\n\nSi no sabés cuál corresponde a tu indicación, mandanos el pedido médico por WhatsApp y te decimos qué equipo del catálogo coincide con lo indicado.',
            },
            {
                title: 'Garantía, ANMAT y respaldo',
                content: 'Los CPAP y AutoCPAP que vendemos son aparatología aprobada por ANMAT y declaran 2 años de garantía oficial del fabricante. Conseguís repuestos ([máscaras](/mascaras-cpap), filtros, tubuladuras) y soporte técnico continuo, sin importar en qué provincia estés.',
            },
            {
                title: 'Evidencia científica: por qué el CPAP es el tratamiento de referencia',
                content: 'El CPAP es el tratamiento de primera línea para la apnea obstructiva del sueño moderada y severa según las guías de la Academia Americana de Medicina del Sueño (AASM), desde su descripción original por Sullivan y colaboradores en 1981.\n\nLa evidencia acumulada muestra que la apnea no tratada se asocia a hipertensión arterial (cohorte de Wisconsin, Peppard y col.) y a mayor riesgo de eventos cardiovasculares en los casos severos (Marin y col., 2005), además de somnolencia diurna que multiplica el riesgo de accidentes de tránsito y laborales.\n\nEl tratamiento con CPAP reduce la somnolencia diurna, mejora la calidad de vida y el descanso del acompañante, disminuye modestamente la presión arterial en pacientes hipertensos con apnea, y reduce el riesgo de accidentes. El beneficio depende de la constancia: se recomienda usarlo todas las noches, al menos 4 a 6 horas, para obtener resultados.\n\nNota: el diagnóstico (poligrafía o polisomnografía) y la indicación de presión los define el médico especialista en sueño. Esta reseña es informativa. Revisada por el Lic. Sergio Giorda (MP 2123), kinesiólogo con 25 años en terapia intensiva y director de INSER SALUD. Última revisión: agosto 2026.',
            },
            {
                title: 'No te entregamos una caja',
                content: 'Tu equipo llega configurado según la indicación de tu médico (presión, flujo, modo), listo para usar desde la primera noche. No tenés que aprender a programarlo ni adivinar valores.\n\nTe explicamos cómo usarlo, cómo limpiarlo y qué esperar los primeros días. Te quedás con el equipo funcionando y sabiendo usarlo, no con un manual. Es la diferencia entre recibir un aparato y empezar un tratamiento.\n\nEn Córdoba la instalación la hace personal profesional en tu domicilio. Al resto del país el equipo llega ya configurado según tu indicación médica y te guiamos la puesta en marcha por WhatsApp.',
            },
            {
                title: 'Probalo un mes antes de comprarlo (alquiler en Córdoba)',
                content: 'Si estás en Córdoba y no estás seguro de cómo te vas a adaptar, alquilá el equipo y probalo en tu casa.\n\nSi después decidís comprarlo, ese primer mes de alquiler te lo descontamos del precio de venta. Aplica a CPAP y AutoCPAP.\n\nEs la forma de empezar el tratamiento sin la inversión completa de entrada, y sin perder lo que ya pagaste.\n\nEl alquiler es solo en Córdoba. Al resto del país vendemos con envío y te acompañamos en la puesta en marcha.',
            },
        ],
        // Tarjetas de precio arriba de todo, cada una con su WhatsApp (oct 2026):
        // la pagina recibia trafico nacional pero convertia ~7% porque los precios
        // y el boton quedaban abajo de 11 secciones de texto.
        priceCards: true,
        offerLine: 'Envío sin cargo a todo el país en CPAP y AutoCPAP BMC G2S · Cuotas fijas con Banco Galicia',
        products: [
            { name: 'CPAP BMC G2S con humidificador', price: '$520.000', img: '/artifacts/products/1752160942319-bmcg2.2.jpg', badge: 'El más vendido', note: 'Envío sin cargo · 6 cuotas de $111.800', ficha: '/producto/cpap-bmc-g2s' },
            { name: 'AutoCPAP BMC G2S con humidificador', price: '$630.000', img: '/artifacts/products/autocpap_bmc_g2_2.jpg', badge: 'Presión automática', note: 'Envío sin cargo · 6 cuotas de $135.450', ficha: '/producto/autocpap-bmc-g2s' },
            { name: 'CPAP ResMed AirSense 10 (equipo completo)', price: '$974.000', img: '/artifacts/products/resmed_airsense10_3.jpg', note: '6 cuotas de $209.410 · envío según destino', ficha: '/producto/cpap-resmed-airsense-10' },
        ],
        faq: [
            { q: '¿Cuánto tarda y cuánto cuesta el envío?', a: 'En Córdoba Capital la entrega es sin cargo y en el día. Al resto del país el envío tiene costo y tarda de 3 a 7 días hábiles; te confirmamos el valor para tu destino por WhatsApp. El CPAP y el AutoCPAP BMC G2S con humidificador se envían sin cargo a todo el país por promoción.' },
            {
                q: '¿Qué diferencia hay entre un CPAP y un AutoCPAP?',
                a: 'El CPAP entrega una presión fija durante toda la noche, la que indicó tu médico. El AutoCPAP la ajusta solo, dentro de un rango, según lo que vas necesitando. Cuál corresponde lo define tu médico a partir de tu estudio de sueño. En nuestro catálogo el CPAP BMC G2S sale $520.000 y el AutoCPAP BMC G2S $630.000.',
            },
            {
                q: '¿Cuánto sale un AutoCPAP?',
                a: 'El AutoCPAP BMC G2S con humidificador sale $630.000, con envío sin cargo a todo el país (oferta vigente) y 2 años de garantía oficial. También tenemos el AutoCPAP ResMed AirSense 10 con conectividad. Escribinos por WhatsApp y te pasamos disponibilidad y formas de pago.',
            },
            { q: '¿Puedo pagar el CPAP en cuotas?', a: 'Sí, en cuotas fijas con Banco Galicia: 3 cuotas con 17% de recargo, 6 cuotas con 29% o 9 cuotas con 44%, con el recargo ya incluido en la cuota. Por ejemplo, el CPAP BMC G2S de $520.000 queda en 6 cuotas de unos $111.800.' },
            { q: '¿La obra social cubre el CPAP?', a: 'Depende de tu obra social o prepaga y de tu plan. Nosotros vendemos de forma particular y te damos presupuesto formal y factura oficial para que pidas el reintegro. Antes de comprar, consultá con ellos qué parte cubren y qué documentación te piden.' },
            { q: '¿El CPAP viene con máscara?', a: 'No. El CPAP y el AutoCPAP se venden con humidificador y tubuladura, y la máscara se compra aparte. Te ayudamos a elegir el tipo y el talle: las nasales arrancan en U$S 35 y la nasobucal BMC F6 sale U$S 124. En el alquiler en Córdoba la máscara también se cobra aparte.' },
            { q: '¿Envían CPAP a todo el país?', a: 'Sí. Vendemos con envío a cualquier provincia de Argentina (Buenos Aires, Rosario, Salta, etc.). Coordinamos el envío por WhatsApp.' },
            { q: '¿Cuánto cuesta un CPAP en Argentina?', a: 'En INSER el CPAP arranca en $520.000 (CPAP BMC G2S con humidificador). El AutoCPAP BMC G2S con humidificador sale $630.000 y el ResMed AirSense 10 $974.000. Por la oferta vigente, el CPAP y el AutoCPAP BMC G2S se envían sin cargo a todo el país. Confirmá disponibilidad por WhatsApp.' },
            { q: '¿Cuánto sale un CPAP para la apnea del sueño?', a: 'El equipo que se usa para tratar la apnea del sueño es el CPAP o el AutoCPAP: en nuestro catálogo van de $520.000 (CPAP BMC G2S) a $974.000 (ResMed AirSense 10), y el AutoCPAP BMC G2S sale $630.000. Cuál te corresponde y con qué presión lo define tu médico a partir de tu estudio de sueño; nosotros te lo entregamos configurado según esa indicación.' },
            { q: '¿Cuánto sale alquilar un CPAP?', a: 'El alquiler es solo en Córdoba, con entrega e instalación en el día, y se cotiza por WhatsApp. Si después decidís comprarlo, el primer mes de alquiler se descuenta del precio. Más información en [alquiler de CPAP en Córdoba](/alquiler-cpap-cordoba).' },
            { q: '¿Los equipos tienen garantía?', a: 'Sí. Los CPAP y AutoCPAP declaran 2 años de garantía oficial del fabricante y son aparatología aprobada por ANMAT, en todo el país. En otras familias el plazo cambia: figura en la ficha de cada equipo.' },
            { q: '¿Me ayudan a configurarlo si estoy en otra provincia?', a: 'Sí, te enviamos el equipo configurado y te guiamos a distancia en la puesta en marcha y la adaptación.' },
        ],
        related: [
            { label: 'CPAP, AutoCPAP y BiPAP: diferencias', href: '/diferencia-cpap-autocpap-bipap' },
            { label: 'Reintegro por obra social o prepaga: cómo pedirlo', href: '/reintegro-obra-social-cpap-oxigeno' },
            { label: 'Comprar concentrador de oxígeno (envío nacional)', href: '/comprar-concentrador-oxigeno-argentina' },
            { label: 'Comprar CPAP en Córdoba', href: '/comprar-cpap-cordoba' },
            { label: 'Máscaras para CPAP y BiPAP', href: '/mascaras-cpap' },
            { label: 'Apnea del sueño', href: '/patologia/apnea-del-sueno' },
            { label: 'Curso gratuito (ebook): Apnea del sueño, de la sospecha al CPAP', href: '/academia/ebook/apnea-del-sueno' },
            { label: 'Curso gratuito (ebook): Ventilación no invasiva (CPAP y BiPAP)', href: '/academia/ebook/ventilacion-no-invasiva' },
        ],
    },
    {
        slug: 'comprar-bipap-argentina',
        national: true,
        h1: 'Precio de BiPAP en Argentina: comprá con envío a todo el país',
        metaTitle: 'BiPAP: precio $1.300.000 y venta con envío a todo el país | INSER',
        metaTitleSalud: 'Precio de BiPAP: $1.300.000 con envío a todo el país | INSER',
        description: '¿Cuánto cuesta un BiPAP? $1.300.000 el BMC G3 S/T con frecuencia de respaldo y humidificador. ANMAT, 2 años de garantía, cuotas y envío a todo el país.',
        heroImg: '/artifacts/products/2cffdc89-7433-4bcb-80cd-7f2862733ec0.jpg',
        intro: 'En INSER SALUD vendemos BiPAP con envío a todo el país. Vivas en Buenos Aires, Rosario, Mendoza o donde sea, te enviamos tu equipo aprobado por ANMAT, configurado según la indicación de tu médico. El BiPAP se usa en EPOC con hipercapnia, en enfermedades neuromusculares como la ELA y la AME, en hipoventilación y en apnea del sueño compleja que no responde al CPAP; la indicación, el modo y las presiones los define siempre tu médico. Si estás en Córdoba Capital y alrededores, también podés alquilarlo: mirá [BiPAP en Córdoba](/bipap-cordoba).',
        ctaSanti: 'Hola Santi, quiero comprar un BiPAP y que me lo envíen a mi provincia. ¿Cuánto sale el envío y qué necesito para comprarlo?',
        sections: [
            {
                title: '¿Cuánto cuesta un BiPAP en Argentina? Precio publicado',
                content: 'Este es el precio del BiPAP de nuestro catálogo, con venta y envío a todo el país. Te lo mostramos antes de que preguntes.\nBiPAP BMC G3 con frecuencia respiratoria y humidificador: $1.300.000. Es un BiPAP S/T con modos CPAP, S, T y S/T, IPAP de 4 a 25 cm H₂O, EPAP de 4 a 20 cm H₂O, frecuencia respiratoria de respaldo de 4 a 40 rpm y humidificador calefactado integrado.\nVentilador ResMed STELLAR 150 con humidificador y batería: U$S 7.342 (precio de referencia). Es un ventilador de alta gama para dependencia ventilatoria de mayor complejidad, cuando lo indica el médico tratante: mirá el detalle en [ventilador ResMed STELLAR 150](/ventilador-stellar-150).\n\nFinanciación: cuotas fijas con Banco Galicia en 3 (+17%), 6 (+29%) o 9 (+44%), con el recargo incluido en la cuota y sujeto a condiciones del banco.\n\nEl envío no está incluido en el precio: su costo depende del destino y te lo confirmamos por WhatsApp junto con el valor del día, antes de que compres. Los precios se actualizan.',
            },
            {
                title: 'Qué es un BiPAP y en qué se diferencia del CPAP',
                content: 'El BiPAP (también llamado BPAP o binivel) entrega dos niveles de presión: uno más alto cuando inhalás, la IPAP, y otro más bajo cuando exhalás, la EPAP. La diferencia entre las dos presiones es la que ayuda a que entre el aire en cada respiración, y la EPAP mantiene abierta la vía aérea al exhalar.\n\nEl CPAP, en cambio, entrega una sola presión continua y es el tratamiento estándar de la apnea obstructiva del sueño. El BiPAP se usa cuando además hace falta asistir la ventilación, o cuando se necesitan presiones altas que con CPAP serían incómodas.\n\nNo es un CPAP mejor ni peor: cuál corresponde lo define tu médico. Si lo que te indicaron es un CPAP o un AutoCPAP, mirá los precios en [CPAP y AutoCPAP](/comprar-cpap-argentina).',
            },
            {
                title: 'BiPAP S/T: por qué importa la frecuencia respiratoria de respaldo',
                content: 'En el modo S (espontáneo) el BiPAP acompaña cada respiración que inicia el paciente. El modo S/T suma una frecuencia respiratoria de respaldo: si el paciente no inicia una respiración dentro del tiempo programado, el equipo la entrega igual. Así se garantiza un número mínimo de respiraciones por minuto.\n\nEsa función es la que pesa en las enfermedades neuromusculares, donde los músculos respiratorios están débiles y el esfuerzo para iniciar cada respiración puede no alcanzar, sobre todo durante el sueño. El BiPAP BMC G3 de nuestro catálogo es S/T, con frecuencia de respaldo programable de 4 a 40 respiraciones por minuto.\n\nQué modo usar, con qué presiones y con qué frecuencia de respaldo lo define siempre tu médico tratante. Lo que hacemos nosotros es leer tu indicación antes de la compra y confirmarte que el equipo cubre lo indicado.',
            },
            {
                title: 'Para quién se indica',
                content: 'El BiPAP se usa cuando no alcanza con mantener abierta la vía aérea y hace falta asistir la ventilación. Las indicaciones más habituales son:\n[EPOC](/patologia/epoc) con hipercapnia, es decir, con retención de dióxido de carbono en sangre.\nEnfermedades neuromusculares como la [ELA](/patologia/esclerosis-lateral-amiotrofica) y la [AME](/patologia/atrofia-muscular-espinal), en las que se debilitan los músculos respiratorios.\nSíndromes de hipoventilación, entre ellos el de obesidad-hipoventilación.\nApnea del sueño compleja que no responde al CPAP.\n\nEn el paciente neuromuscular, además de ventilar hace falta poder toser. Cuando la tos se vuelve débil, el médico puede sumar un [asistente de tos (Cough Assist)](/cough-assist-asistente-de-tos) para el manejo de las secreciones.\n\nLa indicación, el modo y las presiones los define siempre tu médico tratante a partir de tu evaluación.',
            },
            {
                title: 'Máscara: la mitad del tratamiento',
                content: 'Con un BiPAP la máscara no es un accesorio. Si la máscara pierde aire, las fugas restan eficacia al tratamiento y lo vuelven incómodo: una interfaz incómoda es la principal causa de abandono.\n\nEn ventilación no invasiva es habitual la máscara nasobucal (full face), que cubre nariz y boca y evita que el aire se escape por la boca. La nasal también se usa cuando el paciente respira por la nariz y la tolera bien. La máscara no se prueba: se asesora según la indicación, cómo respira el paciente y la forma de su cara, y el talle importa tanto como el modelo.\n\nPara un BiPAP domiciliario corresponde una máscara ventilada, con orificios de exhalación. Mirá modelos, talles y precios en [máscaras para CPAP y BiPAP](/mascaras-cpap).',
            },
            {
                title: 'Cómo es la compra y el envío',
                content: 'Nos escribís por WhatsApp con la indicación de tu médico y desde qué provincia sos. Te confirmamos que el BiPAP cubre el modo y las presiones indicadas, y te pasamos el precio del día, el costo del envío a tu destino y el plazo estimado antes de que compres.\n\nCuando confirmás, te enviamos el equipo a cualquier provincia de Argentina, configurado según tu indicación médica. Al recibirlo te guiamos a distancia por WhatsApp en la puesta en marcha: cómo armarlo, cómo colocar la máscara y cómo limpiarlo.\n\nSi estás en Córdoba Capital y alrededores, la entrega es a domicilio, normalmente en el día, y la instalación la hace personal profesional.\n\nTrabajamos de forma particular: te entregamos presupuesto formal y factura oficial para que gestiones el reintegro ante tu obra social o prepaga.',
            },
            {
                title: 'Evidencia científica: la ventilación no invasiva en EPOC y enfermedades neuromusculares',
                content: 'La ventilación no invasiva (VNI) con dos niveles de presión es uno de los tratamientos con mayor respaldo en medicina respiratoria. En las exacerbaciones de EPOC con retención de dióxido de carbono, la VNI reduce la necesidad de intubación y la mortalidad, y es el estándar de cuidado recomendado por las guías internacionales (GOLD).\n\nEn EPOC estable con hipercapnia crónica, el ensayo de Köhnlein y colaboradores (2014) mostró que la VNI domiciliaria bien configurada mejora la sobrevida, y el ensayo HOT-HMV (Murphy y col., 2017) demostró que sumar VNI al oxígeno domiciliario tras una exacerbación prolonga el tiempo libre de reinternaciones.\n\nEn enfermedades neuromusculares como la ELA, el trabajo de Bourke y colaboradores (2006) demostró que la VNI mejora tanto la sobrevida como la calidad de vida, y las guías la recomiendan de forma temprana cuando aparecen signos de hipoventilación.\n\nNota: la indicación de VNI, los modos y las presiones los define siempre el médico tratante. Esta reseña es informativa. Revisada por el Lic. Sergio Giorda (MP 2123), kinesiólogo con 25 años en terapia intensiva y director de INSER SALUD. Última revisión: agosto 2026.',
            },
            {
                title: 'No te entregamos una caja',
                content: 'Tu BiPAP llega configurado según la indicación de tu médico (modo, presiones y, si corresponde, frecuencia de respaldo), listo para usar desde el primer día. No tenés que aprender a programarlo ni adivinar valores.\n\nTe explicamos cómo usarlo, cómo limpiarlo y qué esperar los primeros días. Te quedás con el equipo funcionando y sabiendo usarlo, no con un manual. Es la diferencia entre recibir un aparato y empezar un tratamiento.\n\nEn Córdoba la instalación la hace personal profesional en tu domicilio. Al resto del país el equipo llega ya configurado según tu indicación médica y te guiamos la puesta en marcha por WhatsApp.',
            },
        ],
        products: [
            { name: 'BiPAP BMC G3 con frecuencia respiratoria y humidificador', price: '$1.300.000', ficha: '/producto/bipap-bmc-g3' },
            { name: 'Ventilador STELLAR 150 ResMed con humidificador y batería', price: 'U$S 7.342' },
        ],
        faq: [
            { q: '¿Cuánto cuesta un BiPAP en Argentina?', a: 'En nuestro catálogo el BiPAP BMC G3 con frecuencia respiratoria y humidificador sale $1.300.000, con venta y envío a todo el país. Si el médico indicó un ventilador de mayor complejidad, el [ResMed STELLAR 150](/ventilador-stellar-150) tiene un precio de referencia de U$S 7.342. El costo del envío depende del destino. Los precios se actualizan: confirmá el valor del día por WhatsApp.' },
            { q: '¿El envío del BiPAP tiene costo?', a: 'Sí. El envío del BiPAP no está incluido en el precio: el costo depende del destino y te lo confirmamos por WhatsApp antes de que compres. Al resto del país tarda de 3 a 7 días hábiles; en Córdoba Capital la entrega es sin cargo y en el día.' },
            { q: '¿Necesito receta para comprar un BiPAP?', a: 'Sí, hace falta la indicación médica: el BiPAP, el modo y las presiones los define tu médico. Mandanos la indicación por WhatsApp y te confirmamos que el equipo cubre lo indicado antes de que compres.' },
            { q: '¿BiPAP o CPAP: cuál necesito?', a: 'Lo define tu médico según tu diagnóstico. El CPAP entrega una sola presión y es el tratamiento estándar de la apnea obstructiva del sueño; el BiPAP entrega dos presiones y se usa en EPOC con hipercapnia, enfermedades neuromusculares, hipoventilación y apnea compleja que no responde al CPAP. Si te indicaron CPAP, mirá los [precios de CPAP y AutoCPAP](/comprar-cpap-argentina).' },
            { q: '¿Qué garantía tiene?', a: 'El BiPAP BMC G3 tiene 2 años de garantía oficial del fabricante y es aparatología aprobada por ANMAT. El ventilador STELLAR 150 también tiene 2 años de garantía oficial del fabricante. Conseguís repuestos y soporte técnico continuo, sin importar en qué provincia estés.' },
            { q: '¿Se puede alquilar un BiPAP?', a: 'Sí, pero solo en Córdoba Capital y alrededores, con entrega e instalación a domicilio. El alquiler se cotiza por WhatsApp: más información en [BiPAP en Córdoba](/bipap-cordoba). Al resto del país vendemos con envío.' },
            { q: '¿Lo configuran antes de enviarlo?', a: 'Sí. El BiPAP sale configurado con el modo, las presiones y, si corresponde, la frecuencia de respaldo que indicó tu médico. Cuando lo recibís te guiamos a distancia en la puesta en marcha y la adaptación; en Córdoba, la instalación la hace personal profesional en tu domicilio.' },
        ],
        related: [
            { label: 'CPAP, AutoCPAP y BiPAP: diferencias', href: '/diferencia-cpap-autocpap-bipap' },
            { label: 'Alquiler de BiPAP en Córdoba', href: '/bipap-cordoba' },
            { label: 'Precio de CPAP en Argentina (envío a todo el país)', href: '/comprar-cpap-argentina' },
            { label: 'Máscaras para CPAP y BiPAP', href: '/mascaras-cpap' },
            { label: 'Cough Assist (asistente de tos)', href: '/cough-assist-asistente-de-tos' },
            { label: 'Ventilador STELLAR 150', href: '/ventilador-stellar-150' },
            { label: 'EPOC', href: '/patologia/epoc' },
            { label: 'ELA (Esclerosis Lateral Amiotrófica)', href: '/patologia/esclerosis-lateral-amiotrofica' },
            { label: 'Curso gratuito (ebook): Ventilación no invasiva (CPAP y BiPAP)', href: '/academia/ebook/ventilacion-no-invasiva' },
            { label: 'Máscaras buconasales para BiPAP', href: '/mascaras-buconasales-cpap' },
        ],
    },
    {
        slug: 'comprar-concentrador-oxigeno-argentina',
        national: true,
        h1: 'Precio de concentradores de oxígeno en Argentina: comprá con envío a todo el país',
        metaTitle: 'Concentrador de oxígeno: precio desde $999.000 y envío a todo el país | INSER',
        metaTitleSalud: 'Concentrador de Oxígeno: precio desde $999.000 | INSER',
        description: 'Precio del concentrador de oxígeno: desde $999.000 (BMC estacionario 5 L/min), más fijos, portátiles y de alto flujo. ANMAT, cuotas y envío a todo el país.',
        heroImg: '/artifacts/products/concentrador_bmc_1.jpg',
        intro: 'En INSER SALUD vendemos concentradores de oxígeno fijos y portátiles con envío a todo el país. Para oxigenoterapia domiciliaria en EPOC, fibrosis pulmonar y otras indicaciones, te enviamos el equipo aprobado por ANMAT a cualquier provincia.',
        ctaSanti: 'Hola Santi, quiero comprar un concentrador de oxígeno con envío a mi provincia. ¿Qué modelos tienen?',
        sections: [
            {
                title: 'Concentrador fijo o portátil',
                content: 'El concentrador estacionario (fijo) es para uso continuo en el hogar y entrega mayor flujo. El portátil tiene batería para salir o viajar. Te ayudamos a elegir según el flujo que indicó tu médico (litros por minuto) y tu rutina.',
            },
            {
                title: 'Envío a todo el país',
                content: 'Coordinamos el envío del concentrador a tu domicilio en cualquier provincia de Argentina. Te llega listo para usar, con instrucciones y soporte técnico a distancia. Consultá costo y plazo de envío por WhatsApp (el YUWELL 7F-5B, por la oferta vigente, va sin cargo a todo el país).',
            },
            {
                title: 'Garantía y respaldo',
                content: 'Aparatología aprobada por ANMAT, con garantía oficial del fabricante. Acceso a repuestos y soporte técnico continuo en todo el país.',
            },
            {
                title: 'Qué concentrador necesitás según los litros que te indicaron',
                content: 'El dato que define todo es el flujo que figura en tu indicación médica, expresado en litros por minuto.\n\nHasta 5 litros por minuto: el concentrador estacionario estándar cubre la mayoría de los casos de oxigenoterapia domiciliaria. El BMC de $999.000 entra en esta categoría e incluye control remoto y medidor de oxígeno. También el Concentrador de Oxígeno YUWELL 7F-5B 5 Litros ($1.170.000), con flujo continuo de 0,5 a 5 L/min y humidificador incorporado: tiene una oferta puntual de 6 cuotas sin interés de $195.000 y envío sin cargo a todo el país, hasta agotar stock.\n\nMás de 5 litros por minuto: necesitás un equipo de alto flujo. El [concentrador Yuwell de 10 litros](/concentrador-oxigeno-10-litros) llega al doble del estándar y es el que se usa en pacientes con alta demanda y en centros de rehabilitación pulmonar.\n\nPara salir de casa: los portátiles funcionan con batería, pero prestá atención a si tu indicación es de flujo continuo o si alcanza con pulsos.\n\nSi tenés dudas, mandanos la indicación médica por WhatsApp y te decimos qué equipo cumple.',
            },
            {
                title: 'Cómo es comprar a distancia',
                content: 'Estás comprando un equipo médico sin verlo, así que te contamos cómo trabajamos.\n\nPrimero nos escribís por WhatsApp con la indicación médica y desde qué provincia sos. Te pasamos las opciones que cumplen, con el precio final y el costo del envío, sin sorpresas después.\n\nCuando confirmás, coordinamos el envío. El equipo viaja embalado en su caja original y llega listo para enchufar y usar.\n\nCuando lo recibís, te acompañamos por WhatsApp en la puesta en marcha: cómo armarlo, cómo regular el flujo y cómo limpiar el filtro. No te quedás solo con el manual.',
            },
            {
                title: 'Consumo y mantenimiento',
                content: 'Los concentradores consumen poca electricidad, así que podés usarlo todas las horas que te indicaron sin que se note en la factura.\n\nEl mantenimiento es simple: limpiar el filtro externo con agua y dejarlo secar una vez por mes. Los filtros internos se cambian con menos frecuencia y te avisamos cuándo corresponde.',
            },
            {
                title: 'No te entregamos una caja',
                content: 'Tu equipo llega configurado según la indicación de tu médico (presión, flujo, modo), listo para usar desde la primera noche. No tenés que aprender a programarlo ni adivinar valores.\n\nTe explicamos cómo usarlo, cómo limpiarlo y qué esperar los primeros días. Te quedás con el equipo funcionando y sabiendo usarlo, no con un manual. Es la diferencia entre recibir un aparato y empezar un tratamiento.\n\nEn Córdoba la instalación la hace personal profesional en tu domicilio. Al resto del país el equipo llega ya configurado según tu indicación médica y te guiamos la puesta en marcha por WhatsApp.\n\nEl alquiler es solo en Córdoba Capital y alrededores: mirá [alquiler de concentrador de oxígeno en Córdoba](/alquiler-concentrador-oxigeno-cordoba). Al resto del país vendemos con envío y te acompañamos en la puesta en marcha.',
            },
        ],
        products: [
            { name: 'Concentrador de oxígeno BMC estacionario (control remoto + medidor de O₂)', price: '$999.000', ficha: '/producto/concentrador-de-oxigeno-bmc-estacionario' },
            { name: 'Concentrador de Oxígeno YUWELL 7F-5B 5 Litros', price: '$1.170.000', ficha: '/producto/concentrador-de-oxigeno-yuwell-7f-5b' },
            { name: 'Concentrador portátil GCE Zen-O (2 baterías + carro)', price: 'consultar', ficha: '/producto/gce-zen-o' },
            { name: 'Concentrador YUWELL 10 litros (alto flujo)', price: '$2.800.000' },
        ],
        faq: [
            { q: '¿Cuánto tarda y cuánto cuesta el envío?', a: 'En Córdoba Capital la entrega es sin cargo y en el día. Al resto del país el envío tiene costo y tarda de 3 a 7 días hábiles; te confirmamos el valor para tu destino por WhatsApp. El concentrador Yuwell 7F-5B también va sin cargo por su oferta vigente, hasta agotar stock.' },
            { q: '¿Cuánto cuesta un concentrador de oxígeno en Argentina?', a: 'En INSER el concentrador estacionario arranca en $999.000: es el BMC, de hasta 5 L/min, con control remoto y medidor de oxígeno. El Concentrador de Oxígeno YUWELL 7F-5B 5 Litros, también de hasta 5 L/min y con humidificador incorporado, sale $1.170.000, con una oferta puntual de 6 cuotas sin interés de $195.000 y envío sin cargo a todo el país, hasta agotar stock. El YUWELL de 10 litros, de alto flujo, sale $2.800.000. Los tres se venden con envío a todo el país; en el BMC y en el YUWELL de 10 litros el costo del envío te lo confirmamos por WhatsApp. Si necesitás un equipo a batería para salir o viajar, mirá los [concentradores portátiles](/comprar-concentrador-oxigeno-portatil-argentina). El alquiler es solo en Córdoba y se cotiza por WhatsApp: más información en [alquiler en Córdoba](/alquiler-concentrador-oxigeno-cordoba). Los precios se actualizan; confirmá el valor del día por WhatsApp.' },
            { q: '¿Envían concentradores de oxígeno a todo el país?', a: 'Sí. Vendemos con envío a cualquier provincia de Argentina. Coordinamos el envío por WhatsApp.' },
            { q: '¿Conviene fijo o portátil?', a: 'El fijo es para uso continuo en casa; el portátil tiene batería para salir o viajar. Muchos pacientes combinan ambos.' },
            { q: '¿Hay concentradores aptos para vuelos?', a: 'Sí, modelos como el GCE Zen-O están homologados para volar. Consultanos antes de viajar.' },
            { q: '¿Necesito receta médica?', a: 'La oxigenoterapia se usa según indicación médica (flujo en litros por minuto). Te asesoramos para que el equipo cumpla con lo prescripto.' },
            { q: '¿Los equipos tienen garantía?', a: 'Sí, todos los equipos son aparatología aprobada por ANMAT y tienen garantía oficial del fabricante.' },
        ],
        related: [
            { label: 'Concentrador o tubo de oxígeno: diferencias', href: '/concentrador-o-tubo-de-oxigeno' },
            { label: 'Reintegro por obra social o prepaga: cómo pedirlo', href: '/reintegro-obra-social-cpap-oxigeno' },
            { label: 'Precio de CPAP en Argentina (envío a todo el país)', href: '/comprar-cpap-argentina' },
            { label: 'Comprar concentrador de oxígeno portátil (envío nacional)', href: '/comprar-concentrador-oxigeno-portatil-argentina' },
            { label: 'Concentrador de oxígeno portátil en Córdoba', href: '/concentrador-oxigeno-portatil-cordoba' },
            { label: 'EPOC', href: '/patologia/epoc' },
            { label: 'Curso gratuito (ebook): Oxigenoterapia, de la guardia a casa (equipos domiciliarios)', href: '/academia/ebook/oxigenoterapia' },
        ],
    },
    {
        slug: 'concentrador-oxigeno-10-litros',
        national: true,
        h1: 'Concentrador de oxígeno de 10 litros (alto flujo)',
        metaTitle: 'Concentrador de Oxígeno 10 Litros Yuwell: $2.800.000 | INSER',
        metaTitleSalud: 'Concentrador de Oxígeno 10 Litros Yuwell: $2.800.000 | INSER',
        description: 'Concentrador de oxígeno Yuwell de 10 litros: precio $2.800.000. Alto flujo hasta 10 L/min, el doble del estándar. ANMAT, cuotas fijas y envío a todo el país.',
        heroImg: '/artifacts/products/concentrador_yuwell_10l_2.jpg',
        intro: 'El concentrador de oxígeno YUWELL de 10 litros entrega alto flujo (hasta 10 L/min, el doble del concentrador estándar de 5 L). Está pensado para pacientes con alta demanda de oxígeno y para [centros de rehabilitación pulmonar](/equipamiento-rehabilitacion-pulmonar). Se vende con envío a todo el país; $2.800.000, aprobado por ANMAT.',
        ctaSanti: 'Hola Santi, me interesa el concentrador de oxígeno de 10 litros (alto flujo). ¿Me das más información y disponibilidad?',
        sections: [
            {
                title: '¿Por qué un concentrador de 10 litros?',
                content: 'La mayoría de los concentradores domiciliarios entregan hasta 5 L/min. El de 10 litros duplica ese flujo, lo que lo hace apto para quienes necesitan altas concentraciones de oxígeno de forma sostenida y para uso intensivo en instituciones.\n\nEs un equipo estacionario de uso continuo, de día y de noche, con ruedas para trasladarlo dentro del hogar o el centro.',
            },
            {
                title: 'Precio del concentrador de 10 litros',
                content: 'El concentrador de oxígeno Yuwell de 10 litros cuesta $2.800.000, con cuotas fijas con Banco Galicia. Lo enviamos a cualquier provincia de Argentina. Aparatología aprobada por ANMAT, con garantía y soporte técnico. Consultá disponibilidad, formas de pago y envío por WhatsApp.',
            },
            {
                title: '5 L/min o 10 L/min: cómo se define cuál corresponde',
                content: 'El dato que lo define está en la indicación médica: el flujo, expresado en litros por minuto.\n\nEl concentrador domiciliario estándar entrega hasta 5 L/min. Cubre la mayoría de los tratamientos de oxigenoterapia en casa y es el equipo que corresponde cuando la indicación queda dentro de ese rango.\n\nEste YUWELL trabaja entre 1 y 10 L/min, es decir el doble del estándar, y sostiene ese flujo en uso continuo, de día y de noche. Ese margen es lo que lo hace apto para dos situaciones concretas.\n\nLa primera es la alta demanda de oxígeno: cuando la indicación supera los 5 L/min, o cuando el paciente desatura al esfuerzo y necesita subir el flujo durante la actividad para sostener la saturación. Un equipo de 5 L/min ya está en su tope y no deja margen; uno de 10 L/min sí.\n\nLa segunda es el uso institucional. En un centro de [rehabilitación pulmonar](/equipamiento-rehabilitacion-pulmonar) o de kinesiología respiratoria el equipo trabaja muchas horas por día, con pacientes distintos y con un flujo distinto en cada sesión. Un solo concentrador de alto flujo cubre todo ese rango, en lugar de depender de un equipo por nivel de requerimiento.\n\nAl comparar equipos, el número a mirar es el flujo máximo en litros por minuto que declara la ficha técnica, y compararlo contra el que figura en la indicación médica. Si tenés dudas, mandanos la indicación por WhatsApp y te decimos si te corresponde el estándar de 5 L o este de alto flujo.',
            },
            {
                title: 'Ideal para alta demanda y rehabilitación pulmonar',
                content: 'Para pacientes con requerimientos altos de oxígeno (EPOC avanzado, fibrosis pulmonar, secuelas respiratorias graves) y para centros de rehabilitación pulmonar y kinesiología respiratoria que necesitan un equipo confiable de alto flujo para sesiones y uso frecuente.',
            },
            {
                title: 'Evidencia científica: por qué el oxígeno es clave en la rehabilitación pulmonar',
                content: 'La rehabilitación pulmonar es una de las intervenciones con mayor respaldo científico en EPOC y enfermedades respiratorias crónicas: las guías internacionales (GOLD y la declaración conjunta de las sociedades ATS/ERS) la recomiendan porque mejora la disnea, la capacidad de ejercicio y la calidad de vida de los pacientes.\n\nEl oxígeno suplementario potencia ese entrenamiento. Los ensayos clásicos que fundaron la oxigenoterapia moderna (NOTT, 1980, y el estudio del MRC británico, 1981) demostraron que el oxígeno prolongado mejora la sobrevida en pacientes con hipoxemia severa.\n\nDurante el ejercicio, muchos pacientes respiratorios desaturan al esfuerzo. La evidencia muestra que entrenar con oxígeno suplementario reduce la disnea, retrasa la fatiga muscular y permite sesiones más largas y de mayor intensidad: el estudio de Emtner y colaboradores (2003) encontró que el oxígeno durante el entrenamiento permite alcanzar intensidades superiores incluso en pacientes sin hipoxemia de reposo. Y a mayor intensidad de entrenamiento, mayor beneficio fisiológico de la rehabilitación.\n\nEn la práctica, el objetivo es sostener la saturación por encima del 90% durante toda la sesión. Ahí es donde el alto flujo marca la diferencia: un concentrador de 10 L/min puede corregir desaturaciones profundas al esfuerzo que un equipo domiciliario de 5 L no alcanza a compensar, dando margen de seguridad para trabajar con pacientes de alta demanda.\n\nNota: la indicación de oxígeno (flujo, modalidad y objetivos de saturación) la define siempre el equipo médico tratante. Esta reseña es informativa. Revisada por el Lic. Sergio Giorda (MP 2123), kinesiólogo con 25 años en terapia intensiva y director de INSER SALUD. Última revisión: agosto 2026.',
            },
        ],
        products: [
            { name: 'Concentrador de oxígeno YUWELL 10 litros (alto flujo)', price: '$2.800.000' },
            { name: 'Concentrador de oxígeno BMC estacionario 5 L/min', price: '$999.000' },
            { name: 'Concentrador de oxígeno portátil (para salir/viajar)', price: 'consultar' },
        ],
        faq: [
            { q: '¿Cuánto tarda y cuánto cuesta el envío?', a: 'En Córdoba Capital la entrega es sin cargo y en el día. Al resto del país el envío tiene costo y tarda de 3 a 7 días hábiles; te confirmamos el valor para tu destino por WhatsApp.' },
            { q: '¿Para qué sirve un concentrador de oxígeno de 10 litros?', a: 'Para pacientes con alta demanda de oxígeno y para centros de rehabilitación pulmonar: entrega hasta 10 L/min, el doble del concentrador estándar de 5 L.' },
            { q: '¿Cuánto cuesta el concentrador de 10 litros?', a: 'Está a $2.800.000, aprobado por ANMAT y con garantía. Confirmá el precio del día y el envío por WhatsApp.' },
            { q: '¿Lo envían a todo el país?', a: 'Sí. Se vende con envío a cualquier provincia de Argentina. Coordinamos el envío por WhatsApp.' },
            { q: '¿Sirve para un centro de rehabilitación pulmonar?', a: 'Sí, es un equipo estacionario de alto flujo pensado para uso intensivo y sostenido, ideal para centros de rehabilitación pulmonar y kinesiología respiratoria.' },
        ],
        related: [
            { label: 'Comprar concentrador de oxígeno (envío nacional)', href: '/comprar-concentrador-oxigeno-argentina' },
            { label: 'Comprar concentrador de oxígeno portátil (envío nacional)', href: '/comprar-concentrador-oxigeno-portatil-argentina' },
            { label: 'Oxígeno a domicilio en Córdoba', href: '/oxigeno-a-domicilio-cordoba' },
            { label: 'EPOC', href: '/patologia/epoc' },
            { label: 'Curso gratuito (ebook): Oxigenoterapia, de la guardia a casa (equipos domiciliarios)', href: '/academia/ebook/oxigenoterapia' },
            { label: 'Curso gratuito (ebook): Alto flujo (CNAF), con simulador y casos', href: '/academia/ebook/alto-flujo' },
        ],
    },
    {
        slug: 'mascaras-cpap',
        garantia: 'Garantía oficial del fabricante',
        national: true,
        h1: 'Máscaras para CPAP y BiPAP: nasales, nasobucales y pediátricas',
        metaTitle: 'Máscaras CPAP y BiPAP nasales y nasobucales: precios | INSER',
        metaTitleSalud: 'Máscaras CPAP y BiPAP nasales y nasobucales: precios | INSER',
        description: 'Máscaras para CPAP y BiPAP con precios a la vista: nasales desde U$S 35, DreamWear U$S 153, nasobucales y línea pediátrica. Envío a todo el país.',
        heroImg: '/artifacts/products/1751037116992-1000306910.jpg',
        intro: 'La máscara es la mitad del éxito del tratamiento con CPAP o BiPAP: una interfaz incómoda es la principal causa de abandono. En INSER SALUD tenés máscaras nasales, nasobucales (full face), almohadillas y línea pediátrica, con precios visibles y envío a todo el país. Te ayudamos a elegir el modelo y el talle correcto para tu equipo.',
        ctaSanti: 'Hola Santi, necesito una máscara para mi CPAP/BiPAP. ¿Me ayudás a elegir entre nasal y nasobucal, y me pasás precios?',
        sections: [
            {
                title: '¿Máscara nasal, nasobucal o almohadillas?',
                content: 'La máscara NASAL cubre solo la nariz: es liviana y cómoda, ideal si respirás por la nariz al dormir.\n\nLa NASOBUCAL (buconasal o full face) cubre nariz y boca: es la indicada si respirás por la boca, tenés congestión frecuente o usás presiones altas.\n\nLas ALMOHADILLAS nasales (pillow) apoyan directo en las fosas nasales, con mínima presencia facial: ideales para quienes se sienten encerrados o usan anteojos para leer.\n\nTodas nuestras máscaras son compatibles con equipos CPAP, AutoCPAP y BiPAP de cualquier marca (conexión estándar de tubuladura).',
            },
            {
                title: 'Precios de máscaras (referencia)',
                content: 'Nasales: [RESCOMF multitalle](/producto/mascara-nasal-rescomf) U$S 35 (la más económica de nuestro catálogo) · [BMC N4](/producto/mascara-nasal-bmc-n4) U$S 36 · [BMC N5a sin apoya frente](/producto/mascara-nasal-bmc-n5a) U$S 60 · [BMC multitalle](/producto/mascara-nasal-bmc-multitalle) U$S 45 · [Philips DreamWear mínimo contacto](/producto/mascara-nasal-philips-dreamwear) U$S 153 · [ResMed AirFit](/producto/mascara-nasal-resmed-airfit-minimo-contacto) U$S 157 · [Almohadillas Yuwell YP-01](/producto/mascara-almohadillas-yuwell-yp-01) U$S 42.\n\nNasobucales (full face): [BMC F6 multitalle](/producto/mascara-nasobucal-bmc-f6) U$S 124 (oferta, tan cómoda como la DreamWear) · [Philips DreamWear Full Face](/producto/mascara-nasobucal-philips-dreamwear) U$S 157 · [BMC F2 codo azul](/producto/mascara-buconasal-bmc-f2-codo-azul) SIN FUGA para respiradores de terapia intensiva $68.000 (oferta) · [Yuwell con apoya frente](/producto/mascara-buconasal-yuwell-apoya-frente) U$S 52 · [Yuwell YF02](/producto/mascara-buconasal-yuwell-yf02) U$S 55 · [BMC F5A](/producto/mascara-buconasal-bmc-f5a) U$S 52 · [ResMed AirFit F20](/producto/mascara-nasobucal-resmed-airfit-f20) U$S 189,50 · [AirFit F30](/producto/mascara-nasobucal-resmed-airfit-f30) U$S 212.\n\nLos precios se actualizan; confirmá el valor del día por WhatsApp.',
            },
            {
                title: 'Máscaras pediátricas',
                content: 'Contamos con línea pediátrica completa, algo poco frecuente en el país: HSINER Cirri Mini nasal XS/S/M/L (U$S 105), máscara Philips Wisp pediátrica con su diseño de jirafa (U$S 227) e Infant CPAP Kit neonatal tallas 00 a 5 (U$S 97). Fundamentales en AME, [parálisis cerebral](/patologia/paralisis-cerebral) y cuadros respiratorios pediátricos, siempre con indicación médica.\n\nSi buscás específicamente para un chico, tenemos una página aparte con los tres modelos en detalle: [máscaras pediátricas para CPAP y BiPAP](/mascaras-pediatricas).',
            },
            {
                title: 'Cambio y reposición',
                content: 'La almohadilla de silicona conviene renovarla cada 2 a 4 semanas y la máscara completa cada 6 a 12 meses, según uso e higiene: la silicona pierde sellado con el tiempo y aparecen fugas que restan eficacia al tratamiento.\n\nEnviamos repuestos y máscaras a todo el país, y por WhatsApp te confirmamos compatibilidad con tu equipo antes de comprar. Si lo que necesitás reponer es el tubo, tenemos la Tubuladura para CPAP / BiPAP ($50.000), un repuesto universal de 22 mm estándar.',
            },
        ],
        products: [
            { name: 'Máscara nasal RESCOMF multitalle (la más económica de nuestro catálogo)', price: 'U$S 35', ficha: '/producto/mascara-nasal-rescomf' },
            { name: 'Máscara nasal Philips DreamWear — mínimo contacto', price: 'U$S 153', ficha: '/producto/mascara-nasal-philips-dreamwear' },
            { name: 'Máscara nasobucal BMC F6 multitalle (oferta)', price: 'U$S 124', ficha: '/producto/mascara-nasobucal-bmc-f6' },
            { name: 'Máscara nasobucal Philips DreamWear Full Face', price: 'U$S 157', ficha: '/producto/mascara-nasobucal-philips-dreamwear' },
            { name: 'Máscara buconasal BMC F2 codo azul — SIN FUGA, para respiradores de terapia intensiva', price: '$68.000', ficha: '/producto/mascara-buconasal-bmc-f2-codo-azul' },
            { name: 'Máscaras pediátricas (Cirri Mini, Philips Wisp, Infant CPAP Kit)', price: 'desde U$S 97' },
            { name: 'Tubuladura para CPAP / BiPAP', price: '$50.000', ficha: '/producto/tubuladura-cpap-bipap' },
        ],
        faq: [
            { q: '¿Cuánto tarda y cuánto cuesta el envío?', a: 'En Córdoba Capital la entrega es sin cargo y en el día. Al resto del país el envío tiene costo y tarda de 3 a 7 días hábiles; te confirmamos el valor para tu destino por WhatsApp.' },
            { q: '¿Qué máscara elijo si respiro por la boca?', a: 'Una nasobucal (full face) que cubre nariz y boca: DreamWear Full Face (U$S 157), BMC F6 (U$S 124) o ResMed AirFit F20/F30. Si respirás por la nariz, una nasal alcanza y es más liviana.' },
            { q: '¿Cuánto cuesta una máscara nasobucal?', a: 'La nasobucal BMC F6 multitalle está en oferta a U$S 124 y la Philips DreamWear Full Face sale U$S 157, con envío a todo el país. La BMC F2 codo azul ($68.000) es sin fuga, para respiradores de terapia intensiva: no sirve para un CPAP o BiPAP domiciliario. Cuál te corresponde depende de tu equipo y de si respirás por la boca: te asesoramos por WhatsApp.' },
            { q: '¿Cuánto cuesta una máscara para CPAP?', a: 'Desde U$S 35 (nasal RESCOMF multitalle). La DreamWear de Philips está a U$S 153 y las nasobucales desde U$S 52. Enviamos a todo el país.' },
            { q: '¿Son compatibles con cualquier equipo CPAP o BiPAP?', a: 'Sí. Todas usan la conexión estándar de tubuladura de 22 mm, compatible con CPAP, AutoCPAP y BiPAP de cualquier marca (BMC, ResMed, Philips, Yuwell, etc.).' },
            { q: '¿Cada cuánto se cambia la máscara?', a: 'La almohadilla de silicona cada 2 a 4 semanas y la máscara completa cada 6 a 12 meses, según uso e higiene. Un sellado gastado genera fugas y resta eficacia al tratamiento.' },
            { q: '¿Tienen máscaras para chicos?', a: 'Sí, línea pediátrica completa: HSINER Cirri Mini, máscara Philips Wisp (jirafa) e Infant CPAP Kit neonatal para recién nacidos. Siempre con indicación médica.' },
        ],
        related: [
            { label: 'Máscaras pediátricas', href: '/mascaras-pediatricas' },
            { label: 'Precio de CPAP en Argentina (envío a todo el país)', href: '/comprar-cpap-argentina' },
            { label: 'Comprar CPAP en Córdoba', href: '/comprar-cpap-cordoba' },
            { label: 'Apnea del sueño', href: '/patologia/apnea-del-sueno' },
            { label: 'Máscaras buconasales (nasobucales): modelos y precios', href: '/mascaras-buconasales-cpap' },
        ],
    },
    {
        slug: 'mascaras-pediatricas',
        garantia: 'Garantía oficial del fabricante',
        national: true,
        h1: 'Máscaras pediátricas para CPAP y BiPAP: los 3 modelos que tenemos',
        metaTitle: 'Máscaras Pediátricas para CPAP y BiPAP | Philips Wisp, Cirri Mini e Infant Kit | INSER SALUD',
        metaTitleSalud: 'Máscaras Pediátricas para CPAP y BiPAP: precios | INSER',
        description: 'Máscaras pediátricas para CPAP y BiPAP: Philips Wisp (jirafa) U$S 227, Cirri Mini U$S 105 e Infant Kit neonatal U$S 97. Talles desde neonatal.',
        heroImg: '/artifacts/products/876bc618-e07c-4007-8341-8660f0226cb4.jpg',
        intro: 'La línea pediátrica es difícil de conseguir en Argentina. Nosotros tenemos las tres, con talles desde neonatal y precios publicados. Y algo que importa tanto como el precio: te ayudamos a elegir cuál y qué talle, porque en un chico una máscara incómoda muchas veces está detrás del abandono del tratamiento.',
        ctaSanti: 'Hola Santi, necesito una máscara pediátrica para CPAP/BiPAP. ¿Me ayudás a elegir el modelo y el talle según la edad?',
        sections: [
            {
                title: 'Una máscara pediátrica no es una de adulto en talle chico',
                content: 'Es uno de los errores más frecuentes, y muchas veces está detrás del abandono del tratamiento. La cara de un chico no es una cara adulta a escala: cambian las proporciones y la piel es más delicada.\n\nUna máscara de adulto en el talle más chico apoya donde no debe. Puede generar fugas, marcar la cara y, sobre todo, incomodar. Y un nene incómodo se saca la máscara: no negocia, se la saca.\n\nLas máscaras pediátricas están diseñadas con medidas y materiales propios para bebés y chicos. No son máscaras de adulto en talle chico.',
            },
            {
                title: 'Philips Wisp pediátrica (la de la jirafa)',
                content: 'Es la que más eligen los padres, y se reconoce enseguida por su funda con estampado de jirafa.\n\nEse detalle no es decorativo, es la parte funcional del diseño: en un chico, que acepte la máscara es la mitad del tratamiento. Una máscara que parece un aparato médico se resiste; una que parece un juguete se tolera mucho mejor noche tras noche. Es la diferencia entre una familia que sostiene la terapia y una que la abandona a la semana.\n\nTiene armazón compacto y almohadilla de silicona hipoalergénica que apoya solo sobre la nariz, y es compatible con equipos de CPAP, AutoCPAP y BiPAP.\n\nPrecio: U$S 227, con envío a todo el país.',
            },
            {
                title: 'Los otros dos modelos, y cuándo conviene cada uno',
                content: 'HSINER Cirri Mini — nasal pediátrica en cuatro talles (XS, S, M y L). U$S 105. Es la opción más accesible de la línea y la que da más margen para acertar el talle sin cambiar de modelo.\n\nInfant CPAP Kit neonatal — un kit con las tallas 00, 0, 1, 2, 3, 4 y 5, para neonatos, lactantes y niños. Desde U$S 97. Es la respuesta cuando el paciente es muy chico y ninguna máscara nasal común le sirve.\n\nLas tres son compatibles con equipos de CPAP, AutoCPAP y BiPAP. Antes de comprar te confirmamos por WhatsApp que la máscara le entre a tu equipo.',
            },
            {
                title: 'El talle no se elige por catálogo',
                content: 'Esta es la parte que no se resuelve mirando una foto. El talle correcto depende de la edad, del tamaño y la forma de la cara, de la presión indicada y de si el chico respira por la nariz o abre la boca al dormir.\n\nPor eso no te vendemos una máscara y listo: te asesoramos antes. Contanos la edad, qué equipo usa y qué indicó el médico, y te decimos cuál corresponde. Si hace falta, hablamos con quien lleva el tratamiento.\n\nNo te entregamos una caja. Con las máscaras el asesoramiento es parte de lo que comprás: te ayudamos a elegir modelo y talle antes de la compra, y quedamos disponibles por WhatsApp después. Si estás en Córdoba, además coordinamos la entrega a domicilio.',
            },
            {
                title: 'En qué cuadros se usan',
                content: 'La ventilación no invasiva pediátrica aparece habitualmente en enfermedades neuromusculares y cuadros respiratorios crónicos de la infancia.\n\nLos más frecuentes en nuestra experiencia son la [atrofia muscular espinal](/patologia/atrofia-muscular-espinal) y la [parálisis cerebral](/patologia/paralisis-cerebral). En AME tipo 1, por ejemplo, las máscaras nasales pediátricas suelen ser mejor toleradas que las que cubren nariz y boca.\n\nEn todos los casos el equipo y la máscara se usan con indicación médica: nosotros proveemos y asesoramos, no indicamos el tratamiento.',
            },
            {
                title: 'Cada cuánto se cambia',
                content: 'La almohadilla de silicona conviene renovarla cada 2 a 4 semanas y la máscara completa cada 6 a 12 meses, según uso e higiene. La silicona pierde sellado con el tiempo y aparecen fugas que le restan eficacia al tratamiento.\n\nEn chicos hay un motivo extra para revisarla seguido: crecen. Un talle que sellaba perfecto hace seis meses puede haber quedado chico.\n\nEnviamos repuestos y máscaras a todo el país, y por WhatsApp te confirmamos la compatibilidad con tu equipo antes de que compres.',
            },
        ],
        products: [
            { name: 'Máscara Nasal Pediátrica Philips Wisp (la de la jirafa)', price: 'U$S 227', ficha: '/producto/mascara-pediatrica-philips-wisp' },
            { name: 'Máscara Nasal Pediátrica HSINER Cirri Mini (XS/S/M/L)', price: 'U$S 105', ficha: '/producto/mascara-pediatrica-hsiner-cirri-mini' },
            { name: 'Infant CPAP Kit neonatal (tallas 00 a 5)', price: 'U$S 97', ficha: '/producto/infant-cpap-kit-neonatal' },
            { name: 'Tubuladura para CPAP / BiPAP (repuesto universal)', price: '$50.000', ficha: '/producto/tubuladura-cpap-bipap' },
        ],
        faq: [
            { q: '¿Cuánto tarda y cuánto cuesta el envío?', a: 'En Córdoba Capital la entrega es sin cargo y en el día. Al resto del país el envío tiene costo y tarda de 3 a 7 días hábiles; te confirmamos el valor para tu destino por WhatsApp.' },
            { q: '¿Puedo usar una máscara de adulto en talle chico?', a: 'No es recomendable. La cara de un chico tiene proporciones distintas, no es una cara adulta a escala: una máscara de adulto apoya donde no debe, genera fugas hacia los ojos y marca la piel. El resultado más habitual es que el chico se la saque y se abandone el tratamiento.' },
            { q: '¿Cuál es la máscara pediátrica más elegida?', a: 'La Philips Wisp, que viene con la funda estampada de jirafa (U$S 227). Ese diseño ayuda a que el chico la acepte, que es la mitad del tratamiento. También tenemos la HSINER Cirri Mini (U$S 105) y el Infant CPAP Kit neonatal (desde U$S 97).' },
            { q: '¿Tienen máscaras para bebés y recién nacidos?', a: 'Sí. El Infant CPAP Kit incluye las tallas 00, 0, 1, 2, 3, 4 y 5, pensadas para neonatos y lactantes. Es la línea más difícil de conseguir en el país.' },
            { q: '¿Cómo sé qué talle le corresponde?', a: 'No se elige por catálogo. Depende de la edad, del tamaño y la forma de la cara, de la presión indicada y de si respira por la nariz o abre la boca al dormir. Escribinos por WhatsApp con esos datos y te decimos cuál corresponde antes de que compres.' },
            { q: '¿Son compatibles con mi equipo?', a: 'Las tres son compatibles con equipos de CPAP, AutoCPAP y BiPAP. Antes de comprar, pasanos por WhatsApp la marca y el modelo de tu equipo y te confirmamos la compatibilidad: preferimos chequearlo nosotros y no que te arriesgues, sobre todo en el kit neonatal.' },
            { q: '¿Envían a todo el país?', a: 'Sí, enviamos las máscaras pediátricas a cualquier provincia. El alquiler de equipos es solo en Córdoba, pero la venta con envío es nacional.' },
        ],
        related: [
            { label: 'Todas las máscaras para CPAP y BiPAP', href: '/mascaras-cpap' },
            { label: 'Atrofia muscular espinal', href: '/patologia/atrofia-muscular-espinal' },
            { label: 'Parálisis cerebral', href: '/patologia/paralisis-cerebral' },
            { label: 'BiPAP en Córdoba', href: '/bipap-cordoba' },
        ],
    },
    {
        slug: 'equipamiento-rehabilitacion-pulmonar',
        national: true,
        h1: 'Equipamiento para centros de rehabilitación pulmonar',
        metaTitle: 'Equipamiento para Centros de Rehabilitación Pulmonar | Concentrador 10 Litros | INSER SALUD',
        metaTitleSalud: 'Equipamiento para Rehabilitación Pulmonar | INSER SALUD',
        description: 'Equipamiento para centros de rehabilitación pulmonar: concentrador de 10 litros, BiPAP, ventilador STELLAR 150 y máscaras, con presupuesto formal.',
        heroImg: '/artifacts/products/concentrador_yuwell_10l_1.jpg',
        intro: 'Equipamos centros de rehabilitación pulmonar, consultorios de kinesiología respiratoria e instituciones de salud en todo el país: concentradores de oxígeno de alto flujo para uso intensivo, ventilación no invasiva, máscaras e insumos de reposición. Presupuesto formal, factura y soporte técnico continuo.',
        ctaSanti: 'Hola Santi, equipo un centro de rehabilitación pulmonar. ¿Me pasás presupuesto del concentrador de 10 litros y el equipamiento disponible?',
        sections: [
            {
                title: 'Qué necesita un centro de rehabilitación pulmonar',
                content: 'El uso institucional es distinto al domiciliario: varias sesiones por día, pacientes con requerimientos de flujo altos y equipos que no pueden fallar.\n\nPor eso el equipo central es el concentrador de ALTO FLUJO (10 L/min, el doble del estándar domiciliario de 5 L), apto para uso continuo e intensivo, complementado con ventilación no invasiva (BiPAP) y máscaras de reposición en varios talles.',
            },
            {
                title: 'El equipo central: concentrador de oxígeno de 10 litros',
                content: 'Concentrador YUWELL de 10 litros (alto flujo) — $2.800.000. Hasta 10 L/min, uso continuo, display digital, alarmas de seguridad y ruedas para moverlo entre boxes o consultorios. Aprobado por ANMAT, con garantía.\n\nPara demanda muy alta, se pueden combinar dos equipos o complementar con tubos de oxígeno de respaldo.',
            },
            {
                title: 'Complementos: ventilación, máscaras e insumos',
                content: 'BiPAP BMC G3 con frecuencia respiratoria ($1.300.000) para ventilación no invasiva en sesiones y titulación.\nVentilador ResMed STELLAR 150 (U$S 7.342) para soporte ventilatorio invasivo/no invasivo de mayor complejidad.\nMáscaras nasales y nasobucales en todos los talles (desde U$S 35), incluida línea pediátrica, e insumos de reposición: tubuladuras, filtros y cánulas.',
            },
            {
                title: 'Compra institucional',
                content: 'Emitimos presupuesto formal y factura para instituciones, obras sociales y compras corporativas. Envío a todo el país con capacitación de uso (presencial en Córdoba, guiada a distancia en el resto del país), soporte técnico continuo y provisión de repuestos e insumos.',
            },
            {
                title: 'Cómo dimensionar el equipamiento del centro',
                content: 'No hay una receta única: el equipamiento se define por cuántos pacientes trabajan en simultáneo y por los flujos que indican los médicos derivantes.\n\nPara los pacientes de mayor demanda, el concentrador de alto flujo es el que da margen: el YUWELL de 10 litros trabaja de 1 a 10 L/min, con uso continuo declarado, display digital de flujo, alarmas de corte de energía y de baja concentración, y ruedas para moverlo entre boxes.\n\nDonde el requerimiento de flujo es menor, un estacionario de 5 L/min cubre y baja bastante la inversión: el BMC estacionario está a $999.000, con flujo de 0,5 a 5 L/min, pureza ≥93%, uso continuo y 2 años de garantía. Trae medidor de oxígeno integrado y display digital de pureza, flujo y horas, dos cosas que en una institución sirven para verificar la concentración entregada y llevar el control del mantenimiento.\n\nEl esquema habitual es mixto: uno o dos equipos de alto flujo para los pacientes de alta demanda y estacionarios de 5 L para el resto. Como respaldo para salidas cortas y traslados, la mochila de oxígeno (tubo de 0,415 m³ con regulador, bolso y carga inicial, U$S 270) da entre 1 y 3 horas según el flujo.',
            },
            {
                title: 'Qué preguntar antes de comprar equipamiento institucional',
                content: 'Un equipo que trabaja toda la jornada exige más que uno domiciliario. Estas son las preguntas que conviene hacerle a cualquier proveedor, incluidos nosotros.\n\n¿Qué garantía tiene ese modelo en particular? No es la misma en todos: el concentrador YUWELL de 10 litros tiene 1 año de garantía oficial, mientras que el BMC estacionario de 5 L/min, el BiPAP BMC G3 y el ventilador STELLAR 150 tienen 2 años. Toda la aparatología está aprobada por ANMAT.\n\n¿Está declarado para uso continuo? Los dos concentradores estacionarios (el de 10 litros y el BMC de 5 L/min) declaran uso continuo, y el STELLAR 150 está especificado para uso continuo, de día y de noche, en pacientes adultos y pediátricos.\n\n¿Qué rango cubre? En oxígeno importa el flujo máximo; en ventilación, la presión y los modos. El BiPAP BMC G3 trabaja en CPAP, S, T y S/T, con IPAP de 4 a 25 cm H₂O y frecuencia de respaldo de 4 a 40 rpm. El STELLAR 150 llega a 40 cm H₂O, suma los modos PAC e iVAPS y tiene batería interna de hasta 2 hs, que se extiende a 8 hs con la Power Station II.\n\n¿Hay reposición de insumos y repuestos? Es lo que más se nota con los meses. Nosotros proveemos máscaras, tubuladuras, filtros, cánulas y humidificadores de reposición con envío a todo el país.',
            },
            {
                title: 'Los insumos son el gasto que se repite',
                content: 'El equipo se compra una vez; las máscaras, las tubuladuras y los filtros se renuevan todo el tiempo. En un centro con rotación de pacientes, ese es el rubro que conviene tener resuelto de entrada.\n\nNasales desde U$S 35 (RESCOMF multitalle) y nasobucales desde U$S 52 (Yuwell con apoya frente y BMC F5A); la BMC F6 multitalle está a U$S 124. En pediátrico, la HSINER Cirri Mini en talles XS/S/M/L (U$S 105) y el Infant CPAP Kit con tallas 00 a 5 (U$S 97), una línea difícil de conseguir en el país. El listado completo con precios está en [máscaras para CPAP y BiPAP](/mascaras-cpap).\n\nComo referencia de recambio: la almohadilla de silicona conviene renovarla cada 2 a 4 semanas y la máscara completa cada 6 a 12 meses, según uso e higiene. En una institución eso es lo que define el volumen de reposición.\n\nUn caso que conviene no confundir: la BMC F2 codo azul ($68.000) es una buconasal SIN puertos de exhalación, la interfaz correcta para respiradores de terapia intensiva y para ventilación no invasiva con válvula espiratoria en el circuito. No corresponde usarla con un CPAP o BiPAP domiciliario estándar, que necesitan máscara ventilada.\n\nLa tubuladura de recambio para CPAP/BiPAP está a $50.000: 22 mm de diámetro estándar, 1,8 m aprox. de largo, PVC flexible de grado médico.',
            },
            {
                title: 'Sumar diagnóstico al centro: el polígrafo respiratorio',
                content: 'Si el centro también atiende sospecha de apnea del sueño, el polígrafo respiratorio permite hacer el estudio en el domicilio del paciente, sin laboratorio.\n\nEl BMC YH-600B PRO (U$S 1.570) registra 4 canales: flujo aéreo nasal, ronquido, saturación de oxígeno y frecuencia cardíaca, con software de descarga y análisis para armar el informe. Es un equipo pensado para rotar entre pacientes: se entrega a la noche, se retira a la mañana y queda listo para el siguiente estudio.\n\nTambién está la versión con 30 cánulas Luer Lock incluidas, a U$S 1.794. La cánula es descartable y se cambia en cada estudio, así que sirve para arrancar sin depender de otra compra.\n\nLa capacitación de uso del equipo y del software está incluida (presencial en Córdoba, guiada a distancia en el resto del país) y la interpretación del estudio la hace el médico. El detalle completo está en [comprar polígrafo respiratorio](/comprar-poligrafo-argentina).',
            },
        ],
        products: [
            { name: 'Concentrador YUWELL 10 litros — alto flujo (uso intensivo)', price: '$2.800.000' },
            { name: 'BiPAP BMC G3 con frecuencia respiratoria', price: '$1.300.000' },
            { name: 'Ventilador ResMed STELLAR 150', price: 'U$S 7.342' },
            { name: 'Máscaras e insumos de reposición', price: 'desde U$S 35' },
        ],
        faq: [
            { q: '¿Cuánto tarda y cuánto cuesta el envío?', a: 'En Córdoba Capital la entrega es sin cargo y en el día. Al resto del país el envío tiene costo y tarda de 3 a 7 días hábiles; te confirmamos el valor para tu destino por WhatsApp.' },
            { q: '¿Sirve un concentrador domiciliario de 5 litros para un centro de rehabilitación?', a: 'Para uso intensivo o pacientes de alta demanda conviene el de 10 litros: duplica el flujo (hasta 10 L/min) y está pensado para funcionar de forma continua durante toda la jornada.' },
            { q: '¿Emiten presupuesto formal y factura para instituciones?', a: 'Sí. Preparamos presupuesto formal para la institución u obra social y entregamos factura. También asesoramos en la elección del equipamiento según la demanda del centro.' },
            { q: '¿Hacen envío e instalación en el interior?', a: 'Enviamos a todo el país. En Córdoba la capacitación es presencial; en el resto del país guiamos la puesta en marcha a distancia y damos soporte técnico continuo.' },
            { q: '¿Proveen repuestos e insumos de forma continua?', a: 'Sí: máscaras, tubuladuras, filtros, cánulas y humidificadores de reposición, con envío a todo el país.' },
            { q: '¿Qué garantía tienen los equipos?', a: 'Depende del modelo, así que conviene chequearlo uno por uno: el concentrador YUWELL de 10 litros tiene 1 año de garantía oficial, mientras que el concentrador BMC estacionario de 5 L/min, el BiPAP BMC G3 y el ventilador ResMed STELLAR 150 tienen 2 años. Toda la aparatología está aprobada por ANMAT.' },
            { q: '¿Cuántos concentradores necesita un centro de rehabilitación?', a: 'Depende de cuántos pacientes trabajen en simultáneo y de los flujos que indiquen los médicos derivantes. El esquema habitual es mixto: uno o dos equipos de alto flujo (hasta 10 L/min, $2.800.000) para los pacientes de mayor demanda y estacionarios de 5 L/min para el resto, bastante más económicos: el BMC está a $999.000. Contanos cuántos puestos tenés y qué flujos manejás y armamos el esquema por WhatsApp.' },
            { q: '¿Se puede sumar el estudio del sueño al centro?', a: 'Sí. El polígrafo respiratorio BMC YH-600B PRO (U$S 1.570) registra 4 canales — flujo aéreo nasal, ronquido, saturación de oxígeno y frecuencia cardíaca — con software de descarga y análisis para el informe, y el paciente duerme en su casa. También hay una versión con 30 cánulas Luer Lock incluidas por U$S 1.794. La capacitación de uso del equipo y del software está incluida (presencial en Córdoba, guiada a distancia en el resto del país); la interpretación del estudio la hace el médico.' },
        ],
        related: [
            { label: 'Concentrador de oxígeno de 10 litros', href: '/concentrador-oxigeno-10-litros' },
            { label: 'Ventilador STELLAR 150', href: '/ventilador-stellar-150' },
            { label: 'BiPAP en Córdoba', href: '/bipap-cordoba' },
            { label: 'Cough Assist (asistente de tos)', href: '/cough-assist-asistente-de-tos' },
            { label: 'Polígrafo respiratorio', href: '/comprar-poligrafo-argentina' },
            { label: 'Curso gratuito (ebook): Ventilación mecánica, de la perilla a la curva', href: '/academia/ebook/ventilacion-mecanica' },
            { label: 'Curso gratuito (ebook): Ventilación no invasiva (CPAP y BiPAP)', href: '/academia/ebook/ventilacion-no-invasiva' },
            { label: 'Curso gratuito (ebook): Rehabilitación pulmonar, con test de marcha y casos', href: '/academia/ebook/rehabilitacion-pulmonar' },
            { label: 'Curso gratuito (ebook): Alto flujo (CNAF), con simulador y casos', href: '/academia/ebook/alto-flujo' },
            { label: 'Curso gratuito (ebook): Oxigenoterapia, de la guardia a casa (equipos domiciliarios)', href: '/academia/ebook/oxigenoterapia' },
            { label: 'Curso gratuito (ebook): Diagnóstico por imágenes respiratorias (RX, TC y ecografía)', href: '/academia/ebook/imagenes-respiratorias' },
        ],
    },
    {
        slug: 'comprar-concentrador-oxigeno-portatil-argentina',
        national: true,
        h1: 'Precio del concentrador de oxígeno portátil: comprá con envío a todo el país',
        metaTitle: 'Concentrador de Oxígeno Portátil desde U$S 3.747 | INSER',
        metaTitleSalud: 'Concentrador de Oxígeno Portátil desde U$S 3.747 | INSER',
        description: 'GCE Zen-O (U$S 3.747) y Philips SimplyGo (U$S 3.887): pulso y flujo continuo hasta 2 L/min, aptos para vuelos. ANMAT, 3 años de garantía y envío.',
        priceCards: true,
        offerLine: 'Garantía oficial de 3 años · Aptos para vuelos · Para salidas cortas, mochila de oxígeno a U$S 270 · En Córdoba también se alquila',
        heroImg: '/artifacts/products/47b7a3ad-17b0-41c1-a9a9-0b26530f595e.jpg',
        intro: 'Un concentrador portátil te devuelve la movilidad: funciona a batería para salir, trabajar o viajar sin depender de tubos. En INSER SALUD vendemos portátiles con modo pulso y flujo continuo, con envío a todo el país, y te ayudamos a elegir el modelo según el flujo que indicó tu médico.',
        ctaSanti: 'Hola Santi, quiero comprar un concentrador de oxígeno portátil. ¿Qué modelos tienen, precios y cuál me conviene según mi flujo?',
        sections: [
            {
                title: 'Pulso o flujo continuo: la primera decisión',
                content: 'Un portátil puede entregar el oxígeno de dos maneras. En modo PULSO libera oxígeno cuando detecta la inspiración: la batería rinde más y es el modo habitual para caminar y salir.\n\nEn FLUJO CONTINUO el oxígeno sale de forma constante, como en un equipo fijo: es la opción cuando el médico indica flujo continuo o para usar con equipos de presión (CPAP/BiPAP) durante el sueño.\n\nLos dos modelos que vendemos, el GCE Zen-O y el Philips SimplyGo, tienen los dos modos, con flujo continuo de 0,5 a 2 L/min. La indicación médica (litros por minuto y modalidad) define si alcanzan para tu caso; te asesoramos antes de comprar.',
            },
            {
                title: 'Modelos y precios',
                content: 'GCE Zen-O — U$S 3.747: premium europeo, pulso y flujo continuo de 0,5 a 2 L/min, 2 baterías + carro, homologado para vuelos.\nPhilips SimplyGo — U$S 3.887: continuo + pulso, apto vuelos.\n\nPrecios de referencia; confirmá el valor del día por WhatsApp.',
            },
            {
                title: 'Para viajar en avión',
                content: 'El GCE Zen-O y el Philips SimplyGo cuentan con aprobación FAA para vuelos. Las aerolíneas suelen exigir batería para el 150% de la duración del vuelo y aviso previo: te asesoramos con los requisitos antes de tu viaje.',
            },
            {
                title: 'Compra con respaldo',
                content: 'Aparatología aprobada por ANMAT, con garantía oficial del fabricante. Envío a todo el país, capacitación de uso, servicio técnico y provisión de baterías y accesorios. Si estás en Córdoba, también ofrecemos alquiler para probar antes de comprar.',
            },
            {
                title: 'Peso y autonomía: los dos datos que definen el modelo',
                content: 'Entre los portátiles la diferencia práctica está en cuánto pesa el equipo y cuántas horas te banca fuera de casa. No siempre van juntos, así que conviene mirar los dos números antes de decidir.\n\nEl GCE Zen-O pesa 4,66 kg con las dos baterías puestas, entrega pulso y flujo continuo de 0,5 a 2 L/min y llega hasta 8 horas, pero viene con carro de transporte, así que no lo llevás colgado. El Philips SimplyGo pesa 4,5 kg y entrega flujo continuo de 0,5 a 2 L/min además de pulso.\n\nUn detalle que conviene tener claro: la autonomía depende del flujo que uses. A mayor flujo, menos dura la batería. Por eso la pregunta correcta no es cuántas horas rinde el equipo, sino cuántas horas rinde en tu nivel.',
            },
            {
                title: 'Qué viene con el equipo y qué garantía tiene',
                content: 'Todos nuestros portátiles se entregan con batería, cargador de red y cargador para el auto, bolso o mochila de traslado, cánula nasal y manual en español. El cargador de auto no es un detalle menor: lo recargás en pleno viaje por ruta.\n\nEl GCE Zen-O suma la segunda batería y el carro de transporte, y tiene app móvil para seguir el uso del equipo desde el celular.\n\nLa garantía es oficial de fábrica: el GCE Zen-O y el Philips SimplyGo tienen 3 años. Si el equipo va a ser de uso diario durante varios años, ese dato entra en la cuenta junto con el precio.',
            },
            {
                title: 'El portátil muchas veces no es el único equipo',
                content: 'Muchos pacientes combinan los dos equipos: un concentrador estacionario para las horas en casa y el portátil para salir. No es venta doble, es cómo suele quedar armado el esquema.\n\nEl motivo es técnico. En modo pulso el portátil entrega oxígeno en demanda, cuando detecta la inspiración; en flujo continuo llega hasta 2 L/min y la batería dura menos. Para flujos continuos más altos o para el uso nocturno se recomienda complementar con un [concentrador estacionario](/comprar-concentrador-oxigeno-argentina), que entrega flujo constante y está pensado para funcionar de forma continua, de día y de noche. El BMC estacionario, por ejemplo, va de 0,5 a 5 L/min y está $999.000.\n\nPara salidas cortas hay además una opción más económica que un portátil: la mochila de oxígeno, con tubo, regulador, bolso y carga inicial, a U$S 270. Pesa alrededor de 1,8 kg y rinde entre 1 y 3 horas según el flujo, así que sirve para un trámite o un turno médico, no para una jornada completa.\n\nDecinos cuántas horas por día te indicaron y cuántas de esas estás fuera de casa: con esos dos datos armamos la combinación que te sirve, sin que compres de más.',
            },
            {
                title: 'Qué tener a mano antes de escribirnos',
                content: 'Para recomendarte un modelo con precisión necesitamos cuatro datos, y los tenés todos sin llamar a nadie.\n\nQué flujo te indicó el médico, en litros por minuto, y si es continuo o alcanza con pulsos: ese dato descarta o habilita cada equipo. Cuántas horas seguidas necesitás estar fuera de casa, que es lo que define la autonomía. Si vas a viajar en avión y con qué aerolínea, porque cada una tiene sus propios requisitos. Y desde qué provincia escribís, para coordinar el envío.\n\nCon eso te pasamos los modelos que cumplen y el precio del día, antes de que compres. Si estás en Córdoba, también podés [alquilar un portátil](/concentrador-oxigeno-portatil-cordoba) para probar antes de decidir la compra.\n\nRespondemos por WhatsApp todos los días, también fines de semana.',
            },
        ],
        products: [
            { name: 'GCE Zen-O (2 baterías + carro, apto vuelos)', price: 'U$S 3.747', img: '/artifacts/products/47b7a3ad-17b0-41c1-a9a9-0b26530f595e.jpg', note: 'Pulso y flujo continuo · hasta 8 h con 2 baterías', ficha: '/producto/gce-zen-o' },
            { name: 'Philips SimplyGo (continuo + pulso)', price: 'U$S 3.887', img: '/artifacts/products/e5627e6c-819d-40b2-8c96-9d96340f5ebc.jpg', note: 'Pulso y flujo continuo · 4,5 kg', ficha: '/producto/philips-simplygo' },
        ],
        faq: [
            { q: '¿Cuánto tarda y cuánto cuesta el envío?', a: 'En Córdoba Capital la entrega es sin cargo y en el día. Al resto del país el envío tiene costo y tarda de 3 a 7 días hábiles; te confirmamos el valor para tu destino por WhatsApp.' },
            { q: '¿Qué concentradores portátiles tienen y cuánto salen?', a: 'El GCE Zen-O, con 2 baterías y carro, a U$S 3.747, y el Philips SimplyGo, a U$S 3.887. Los dos entregan pulso y flujo continuo de 0,5 a 2 L/min. Los dos son aptos para vuelos y tienen 3 años de garantía oficial.' },
            { q: '¿Puedo viajar en avión con un concentrador portátil?', a: 'Sí, con los modelos aprobados FAA (GCE Zen-O, Philips SimplyGo). Las aerolíneas piden batería suficiente y aviso previo; te asesoramos con el trámite.' },
            { q: '¿Pulso o flujo continuo?', a: 'Depende de tu indicación médica. En pulso la batería rinde más y es el modo para la actividad diaria. Continuo: cuando el médico lo indica o para usar durmiendo con CPAP/BiPAP. El GCE Zen-O y el Philips SimplyGo tienen los dos modos. Te ayudamos a elegir.' },
            { q: '¿Envían a todo el país?', a: 'Sí, enviamos a cualquier provincia con capacitación de uso guiada y garantía oficial. En Córdoba también hay alquiler para probar antes de comprar.' },
            { q: '¿Cuántas horas de batería tiene cada modelo?', a: 'El GCE Zen-O llega hasta 8 horas con sus dos baterías. La autonomía depende del flujo configurado: a mayor flujo, menos dura la batería. Decinos cuántas horas necesitás estar fuera de casa y en qué nivel, y te confirmamos qué modelo llega.' },
            { q: '¿Qué garantía tienen los concentradores portátiles?', a: 'La garantía es oficial: el GCE Zen-O y el Philips SimplyGo tienen 3 años. Toda la aparatología está aprobada por ANMAT, y después de la compra tenés capacitación de uso, servicio técnico y provisión de baterías y accesorios.' },
            { q: '¿Puedo usar el concentrador portátil mientras duermo?', a: 'Solo si es un equipo de flujo continuo y tu médico lo autorizó. Los equipos de pulso dependen de detectar cada inspiración, y durante el sueño la respiración se vuelve más superficial. Consultalo con tu neumonólogo antes de usarlo de noche.' },
        ],
        related: [
            { label: 'Concentrador portátil en Córdoba (venta y alquiler)', href: '/concentrador-oxigeno-portatil-cordoba' },
            { label: 'Comprar concentrador de oxígeno (envío nacional)', href: '/comprar-concentrador-oxigeno-argentina' },
            { label: 'EPOC', href: '/patologia/epoc' },
            { label: 'Curso gratuito (ebook): Oxigenoterapia, de la guardia a casa (equipos domiciliarios)', href: '/academia/ebook/oxigenoterapia' },
        ],
    },
    {
        slug: 'ventilador-stellar-150',
        national: true,
        h1: 'Ventilador ResMed STELLAR 150: precio y venta en Argentina',
        metaTitle: 'ResMed STELLAR 150: precio U$S 7.342 y venta en Argentina | INSER',
        metaTitleSalud: 'ResMed STELLAR 150: precio U$S 7.342 en Argentina | INSER',
        description: 'Ventilador ResMed STELLAR 150 a U$S 7.342: soporte invasivo y no invasivo para ELA, neuromusculares y EPOC severo, con batería. Envío a todo el país.',
        heroImg: '/artifacts/products/b3205a47-2021-4f73-b11a-a48ac33e29ce.jpg',
        intro: 'El ResMed STELLAR 150 es un ventilador de soporte vital para uso domiciliario e institucional: ventilación invasiva y no invasiva, pacientes adultos y pediátricos, con batería interna para traslados y cortes de luz. En INSER SALUD lo vendemos con envío a todo el país y acompañamiento en la puesta en marcha.',
        ctaSanti: 'Hola Santi, me interesa el ventilador ResMed STELLAR 150. ¿Me pasás precio, disponibilidad y qué incluye?',
        sections: [
            {
                title: 'Qué es el STELLAR 150',
                content: 'Es el ventilador de alta gama de ResMed para UCI domiciliaria: soporta ventilación INVASIVA (por traqueostomía) y NO INVASIVA (por máscara), con múltiples modos ventilatorios, alarmas clínicas completas, humidificador y batería interna de respaldo.\n\nEs el paso siguiente cuando un BiPAP ya no alcanza: pensado para dependencia ventilatoria de mayor complejidad.',
            },
            {
                title: 'Para quién está indicado',
                content: 'Pacientes con ELA y otras enfermedades neuromusculares en etapas avanzadas, EPOC severo con dependencia ventilatoria, hipoventilación y cuadros que requieren soporte por traqueostomía.\n\nSIEMPRE con prescripción y configuración indicada por el médico tratante: nosotros proveemos el equipo y acompañamos la puesta en marcha técnica.',
            },
            {
                title: 'Precio y qué incluye',
                content: 'Precio de referencia: U$S 7.342 (consultá la cotización del día por WhatsApp). Incluye humidificador y batería interna. Aprobado por ANMAT, con garantía oficial del fabricante y acceso a servicio técnico y repuestos.\n\nComplementos habituales: Cough Assist (asistente de tos, U$S 9.084) para el manejo de secreciones en ELA/AME, y máscaras de ventilación no invasiva en todos los talles.',
            },
            {
                title: 'Compra con acompañamiento',
                content: 'Envío a todo el país. Coordinamos la puesta en marcha con la familia y el equipo tratante (presencial en Córdoba, guiada a distancia en el resto del país), y quedamos como soporte técnico permanente. También asesoramos el presupuesto formal para gestionar el reintegro o la cobertura con la obra social.',
            },
            {
                title: 'Los modos ventilatorios: qué chequear contra tu prescripción',
                content: 'La ficha del equipo lista seis modos: CPAP, S, ST, T, PAC e iVAPS, con un rango de presión de 2 a 40 cm H₂O. Antes de comprar, lo primero es simple: chequear que el modo y las presiones que figuran en tu prescripción entren en esa lista.\n\nEntre esos modos está el ST: el modo S/T es el que suma frecuencia respiratoria de respaldo, que garantiza un número mínimo de respiraciones por minuto aunque el paciente no inicie el ciclo inspiratorio. Es la función por la que este tipo de equipo aparece en enfermedades neuromusculares como la [ELA](/patologia/esclerosis-lateral-amiotrofica).\n\nEl otro dato de la ficha que conviene leer es el uso previsto: continuo, de día y de noche, en pacientes adultos y pediátricos. No es un equipo pensado solo para la noche.\n\nLos modos, las presiones y las horas de uso los define el médico tratante, siempre. Lo que hacemos nosotros es leer tu prescripción antes de la compra y confirmarte que el equipo cubre lo indicado.',
            },
            {
                title: 'STELLAR 150 o BiPAP: cómo se decide',
                content: 'Es la pregunta que ordena la compra, porque entre las dos opciones hay una diferencia de precio grande: el [BiPAP BMC G3](/bipap-cordoba) está en $1.300.000 y el STELLAR 150 en U$S 7.342.\n\nEn números: el G3 trabaja con modos CPAP, S, T y S/T, llega hasta 25 cm H₂O de IPAP y 20 de EPAP, con frecuencia respiratoria de respaldo de 4 a 40 rpm, y está indicado en EPOC, enfermedades neuromusculares e hipoventilación. El STELLAR 150 suma modos (PAC e iVAPS además de CPAP, S, ST y T), llega hasta 40 cm H₂O, trae humidificador H4i y batería interna, y su uso previsto es continuo, de día y de noche, en adultos y pediátricos, con indicación en ELA, AME, fibrosis y EPOC severa.\n\nLa diferencia de fondo no es solo de números. El BiPAP es un equipo de ventilación no invasiva; el STELLAR 150 soporta además ventilación invasiva por traqueostomía, con alarmas clínicas completas. Por eso lo describimos como el paso siguiente cuando un BiPAP ya no alcanza.\n\nEn ELA, por ejemplo, la ventilación no invasiva suele indicarse primero solo durante el sueño (8 a 10 horas) y, a medida que la enfermedad avanza, el médico puede indicar uso diurno parcial o continuo. Cuál de los dos equipos corresponde lo define tu médico tratante: pasanos la prescripción y te confirmamos cuál cubre los modos y las presiones indicadas antes de que gastes de más.',
            },
            {
                title: 'La batería: cuánto dura y para qué sirve',
                content: 'La batería interna del STELLAR 150 da hasta 2 horas de autonomía y viene incluida con el equipo, junto con el humidificador. Con la batería externa Power Station II, la ficha declara hasta 8 horas.\n\nEsa autonomía está pensada para dos situaciones concretas: los cortes de luz y los traslados, para mover al paciente sin desconectar el equipo. En un ventilador cuyo uso previsto es continuo, de día y de noche, no es un accesorio: es parte de lo que estás comprando.\n\nUna aclaración para que no te lleves una sorpresa. Dos horas son una autonomía de contingencia, no un plan de respaldo para un corte largo: si vivís en una zona con cortes frecuentes, planteánoslo antes de comprar. Y si buscás la autonomía de 8 horas, consultanos por WhatsApp disponibilidad y precio de la Power Station II antes de contar con ella.',
            },
            {
                title: 'Qué máscara corresponde: ventilada o sin fuga',
                content: 'Con un ventilador la interfaz no es un detalle de confort, es parte del circuito. Hay dos familias de máscaras y no son intercambiables.\n\nLas máscaras ventiladas tienen orificios de fuga controlada (puertos de exhalación) y son las que corresponden a un CPAP o BiPAP domiciliario estándar: la BMC F6 multitalle a U$S 124 o las DreamWear de Philips, entre otras.\n\nLas máscaras no ventiladas no tienen puertos de exhalación y se reconocen por el codo azul. Son la interfaz correcta para respiradores de terapia intensiva y para ventilación no invasiva con circuito de doble rama o válvula espiratoria, donde la exhalación se maneja por el circuito y no por la máscara. En nuestro catálogo es la BMC F2 codo azul, a $68.000, con conexión estándar de 22 mm.\n\nCuál de las dos corresponde depende del circuito con el que se configure el equipo, y eso lo define el equipo médico tratante. Mandanos la indicación y te decimos qué modelo y qué talle pedir: la máscara no se prueba, se asesora. Podés ver todos los modelos y talles en [máscaras para CPAP y BiPAP](/mascaras-cpap).',
            },
        ],
        products: [
            { name: 'Ventilador ResMed STELLAR 150 (humidificador + batería)', price: 'U$S 7.342' },
            { name: 'Cough Assist — asistente de tos (complemento ELA/AME)', price: 'U$S 9.084' },
            { name: 'BiPAP BMC G3 con frecuencia respiratoria (alternativa no invasiva)', price: '$1.300.000' },
            { name: 'Máscaras de ventilación no invasiva', price: 'desde U$S 35' },
        ],
        faq: [
            { q: '¿Cuánto tarda y cuánto cuesta el envío?', a: 'En Córdoba Capital la entrega es sin cargo y en el día. Al resto del país el envío tiene costo y tarda de 3 a 7 días hábiles; te confirmamos el valor para tu destino por WhatsApp.' },
            { q: '¿El STELLAR 150 sirve para ventilación invasiva y no invasiva?', a: 'Sí, soporta ambas: por traqueostomía (invasiva) y por máscara (no invasiva), en pacientes adultos y pediátricos, con alarmas clínicas y batería interna.' },
            { q: '¿Cuánto cuesta el STELLAR 150 en Argentina?', a: 'Precio de referencia U$S 7.342, con humidificador y batería interna incluidos. Confirmá la cotización del día por WhatsApp. Aprobado por ANMAT, con garantía oficial del fabricante.' },
            { q: '¿Necesito prescripción médica?', a: 'Sí. Es un equipo de soporte vital: la indicación y la configuración las define el médico tratante. Nosotros proveemos el equipo y el soporte técnico.' },
            { q: '¿Qué diferencia hay con un BiPAP?', a: 'El BiPAP es para ventilación no invasiva de soporte. El STELLAR 150 agrega ventilación invasiva, más modos ventilatorios, alarmas clínicas completas y batería interna: es para dependencia ventilatoria de mayor complejidad.' },
            { q: '¿Cuánta autonomía tiene la batería del STELLAR 150?', a: 'La batería interna da hasta 2 horas de autonomía y viene incluida con el equipo, junto con el humidificador. Con la batería externa Power Station II la ficha declara hasta 8 horas: consultanos por WhatsApp disponibilidad y precio de esa batería externa antes de contar con ella. Las 2 horas de la interna son una autonomía de contingencia para cortes de luz y traslados, no un respaldo para un corte largo.' },
            { q: '¿Qué modos ventilatorios y qué presiones maneja el STELLAR 150?', a: 'Los modos disponibles son CPAP, S, ST, T, PAC e iVAPS, con un rango de presión de 2 a 40 cm H₂O. El modo S/T es el que suma frecuencia respiratoria de respaldo, es decir, el que asegura un mínimo de respiraciones por minuto aunque el paciente no inicie el ciclo. Los modos y las presiones los define tu médico tratante: pasanos la prescripción y te confirmamos que el equipo cubra lo indicado antes de que compres.' },
            { q: '¿Se puede alquilar en lugar de comprarlo?', a: 'En Córdoba alquilamos ventiladores domiciliarios, con entrega e instalación a domicilio. El alquiler se cotiza según el equipo y el plazo: escribinos por WhatsApp con la indicación de tu médico y te pasamos la cotización el mismo día. Fuera de Córdoba trabajamos con venta y envío a todo el país.' },
        ],
        related: [
            { label: 'ELA (Esclerosis Lateral Amiotrófica)', href: '/patologia/esclerosis-lateral-amiotrofica' },
            { label: 'BiPAP en Córdoba', href: '/bipap-cordoba' },
            { label: 'Equipamiento para centros de rehabilitación', href: '/equipamiento-rehabilitacion-pulmonar' },
            { label: 'Curso gratuito (ebook): Ventilación mecánica, de la perilla a la curva', href: '/academia/ebook/ventilacion-mecanica' },
            { label: 'Curso gratuito (guía interactiva): Extubación, decanulación y deglución', href: '/academia/ebook/extubacion-decanulacion-deglucion' },
            { label: 'Ventilación no invasiva (VNI) domiciliaria en Córdoba', href: '/ventilacion-no-invasiva-domiciliaria-cordoba' },
        ],
    },
    {
        slug: 'comprar-poligrafo-argentina',
        waPrecio: 'Hola, quiero hacerme la poligrafía respiratoria a domicilio en Córdoba. ¿Me pasan el precio y los turnos?',
        waPrecioLabel: 'Soy paciente: quiero hacerme el estudio',
        national: true,
        aviso: { texto: '¿Sos paciente y querés hacerte el estudio? Hacemos la poligrafía a domicilio en Córdoba', href: '/estudio-del-sueno-cordoba' },
        h1: 'Polígrafo respiratorio BMC YH-600B PRO: precio y venta a profesionales',
        metaTitle: 'Polígrafo respiratorio: precio U$S 1.570 y venta a profesionales | INSER',
        metaTitleSalud: 'Polígrafo Respiratorio: precio U$S 1.570 | INSER SALUD',
        description: 'Polígrafo respiratorio BMC YH-600B PRO a U$S 1.570 para profesionales, con ANMAT y envío. ¿Sos paciente? Hacemos la poligrafía a domicilio en Córdoba.',
        heroImg: '/artifacts/products/1752508033704-poligrafobmc.jpg',
        intro: 'El polígrafo respiratorio permite estudiar la apnea del sueño en el domicilio del paciente, sin laboratorio. En INSER SALUD vendemos el BMC YH-600B PRO a profesionales de la salud (neumonólogos, clínicas del sueño, kinesiólogos y centros de diagnóstico) con envío a todo el país, capacitación de uso y soporte técnico.',
        ctaSanti: 'Hola Santi, soy profesional de la salud y me interesa comprar el polígrafo BMC YH-600B PRO. ¿Me pasás precio, qué incluye y disponibilidad?',
        sections: [
            {
                title: 'Para quién es este equipo',
                content: 'Para profesionales e instituciones que quieren ofrecer estudios del sueño domiciliarios: neumonólogos, clínicas del sueño, centros de diagnóstico y consultorios de kinesiología respiratoria.\n\nLa poligrafía respiratoria domiciliaria es hoy la vía más accesible para diagnosticar la apnea obstructiva del sueño: el paciente duerme en su casa con el equipo colocado y el profesional analiza el registro al día siguiente. Sumar el estudio al consultorio acorta el circuito diagnóstico y fideliza al paciente que después necesita su CPAP.',
            },
            {
                title: 'El equipo: BMC YH-600B PRO',
                content: 'Polígrafo respiratorio de 4 canales: flujo aéreo nasal, ronquido, saturación de oxígeno (SpO2) y frecuencia cardíaca (oximetría de pulso). Portátil y sencillo de colocar, con software de descarga y análisis para el informe profesional.\n\nEs un equipo robusto pensado para rotar entre pacientes: se entrega a la noche, se retira a la mañana y queda listo para el siguiente estudio.',
            },
            {
                title: 'Precio y compra',
                content: 'Precio de referencia: U$S 1.570 (consultá la cotización del día por WhatsApp). Aprobado por ANMAT, con garantía oficial del fabricante.\n\nEnviamos a todo el país, con capacitación de uso y del software incluida (presencial en Córdoba, guiada a distancia en el resto del país), y quedamos como soporte técnico permanente. Emitimos factura y presupuesto formal para instituciones.',
            },
            {
                title: '¿Buscás hacerte un estudio del sueño?',
                content: 'El precio de esta página es el del equipo, para profesionales que lo compran. Si sos paciente y querés hacerte una poligrafía en Córdoba, la hacemos nosotros en tu casa: dormís una noche con el polígrafo y te entregamos el informe para tu médico. El precio del estudio te lo pasamos por WhatsApp. Mirá [poligrafía respiratoria domiciliaria en Córdoba](/estudio-del-sueno-cordoba), donde te explicamos cómo es y cómo seguir si el resultado da apnea.',
            },
            {
                title: 'Opción con 30 cánulas Luer Lock incluidas',
                content: 'El polígrafo se puede comprar solo o con 30 cánulas Luer Lock incluidas.\n\nLa cánula es el insumo descartable que va en cada estudio: se cambia por paciente, así que si vas a empezar a hacer estudios de entrada, la opción con 30 unidades te evita tener que conseguirlas por separado en las primeras semanas.\n\nEl equipo solo cuesta U$S 1.570. La versión con las 30 cánulas Luer Lock incluidas cuesta U$S 1.794. Consultanos por WhatsApp y te confirmamos el valor en pesos del día.',
            },
        ],
        products: [
            { name: 'Polígrafo BMC YH-600B PRO (4 canales + software)', price: 'U$S 1.570', ficha: '/producto/poligrafo-bmc-yh-600b-pro' },
            { name: 'CPAP BMC G2S (tratamiento post-diagnóstico)', price: '$520.000' },
            { name: 'CPAP ResMed AirSense 10 (equipo completo)', price: '$974.000' },
            { name: 'Polígrafo BMC YH-600B PRO + 30 cánulas Luer Lock', price: 'U$S 1.794' },
        ],
        faq: [
            { q: '¿Cuánto tarda y cuánto cuesta el envío?', a: 'En Córdoba Capital la entrega es sin cargo y en el día. Al resto del país el envío tiene costo y tarda de 3 a 7 días hábiles; te confirmamos el valor para tu destino por WhatsApp.' },
            { q: '¿Quién puede comprar y usar el polígrafo?', a: 'Está orientado a profesionales e instituciones de salud (neumonólogos, clínicas del sueño, kinesiólogos, centros de diagnóstico). La interpretación del estudio la realiza el médico.' },
            { q: '¿Qué registra el BMC YH-600B PRO?', a: 'Es un polígrafo respiratorio de 4 canales: flujo aéreo nasal, ronquido, saturación de oxígeno y frecuencia cardíaca. Incluye software de descarga y análisis para el informe.' },
            { q: '¿Busco hacerme la poligrafía, no comprar el equipo?', a: 'En esta página vendemos el equipo, para profesionales y centros. Si lo que buscás es hacerte el estudio del sueño, en Córdoba lo hacemos nosotros: mirá [poligrafía respiratoria domiciliaria en Córdoba](/estudio-del-sueno-cordoba) y escribinos por WhatsApp.' },
            { q: '¿Cuánto cuesta el polígrafo?', a: 'Precio de referencia U$S 1.570, aprobado por ANMAT y con garantía oficial del fabricante. Confirmá la cotización del día por WhatsApp. Emitimos factura para instituciones.' },
            { q: '¿Incluye capacitación?', a: 'Sí: capacitación de uso del equipo y del software, presencial en Córdoba o guiada a distancia en el resto del país, más soporte técnico permanente.' },
            { q: '¿El polígrafo viene con cánulas?', a: 'Hay dos opciones: el equipo solo, o el equipo con 30 cánulas Luer Lock incluidas por U$S 1.794. La cánula es descartable y se cambia en cada estudio, así que la versión con insumos sirve para arrancar sin depender de otra compra.' },
        ],
        related: [
            { label: 'Poligrafía respiratoria domiciliaria en Córdoba', href: '/estudio-del-sueno-cordoba' },
            { label: 'Precio de CPAP en Argentina (envío a todo el país)', href: '/comprar-cpap-argentina' },
            { label: 'Apnea del sueño', href: '/patologia/apnea-del-sueno' },
            { label: 'Curso gratuito (ebook): Apnea del sueño, de la sospecha al CPAP', href: '/academia/ebook/apnea-del-sueno' },
        ],
    },
    {
        slug: 'cough-assist-asistente-de-tos',
        national: true,
        h1: 'Cough Assist (asistente de tos mecánico): precio y venta en Argentina',
        metaTitle: 'Cough Assist (asistente de tos): precio U$S 9.084 | INSER',
        metaTitleSalud: 'Cough Assist (asistente de tos): precio U$S 9.084 | INSER',
        description: 'Cough Assist a U$S 9.084: asistente de tos mecánico (insuflación-exuflación) para ELA, AME y neuromusculares. ANMAT, envío y capacitación familiar.',
        heroImg: '/artifacts/products/a44d34ae-c159-4f83-8c8d-41c2fcfc4e49.jpg',
        intro: 'El Cough Assist es un asistente de tos mecánico: mediante insuflación-exuflación reproduce una tos eficaz en pacientes que perdieron la fuerza para toser, ayudando a eliminar secreciones y prevenir infecciones respiratorias. Es un equipo clave en ELA, AME y otras enfermedades neuromusculares. Lo vendemos con envío a todo el país y capacitación para la familia.',
        ctaSanti: 'Hola Santi, me interesa el Cough Assist (asistente de tos). ¿Me pasás precio, disponibilidad y cómo es la capacitación?',
        sections: [
            {
                title: 'Qué es el Cough Assist y cómo funciona',
                content: 'El asistente de tos aplica una presión positiva (insuflación) que llena los pulmones y de inmediato una presión negativa (exuflación) que genera un flujo espiratorio alto, imitando la mecánica de una tos eficaz.\n\nEso permite movilizar y eliminar las secreciones bronquiales en pacientes cuya musculatura respiratoria está debilitada, de forma no invasiva, a través de una máscara o boquilla, o por traqueostomía.',
            },
            {
                title: 'Para quién está indicado',
                content: 'Para pacientes con tos débil o ineficaz por enfermedades neuromusculares: ELA (Esclerosis Lateral Amiotrófica), AME (Atrofia Muscular Espinal), distrofias musculares, lesiones medulares altas y cuadros similares.\n\nLos consensos internacionales de cuidado respiratorio en enfermedades neuromusculares recomiendan la asistencia mecánica de la tos cuando la tos espontánea deja de ser eficaz, como complemento de la ventilación no invasiva. La indicación y los parámetros los define siempre el equipo médico tratante.',
            },
            {
                title: 'Precio del Cough Assist y compra',
                content: 'Precio de referencia: U$S 9.084 (consultá la cotización del día por WhatsApp). Aprobado por ANMAT, con garantía oficial del fabricante.\n\nEnviamos a todo el país y capacitamos a la familia y a los cuidadores en el uso seguro del equipo (presencial en Córdoba, guiada a distancia en el resto del país). Entregamos presupuesto formal y factura para gestionar el reintegro o la cobertura con la obra social.',
            },
            {
                title: 'El circuito completo para el paciente neuromuscular',
                content: 'El Cough Assist suele combinarse con ventilación no invasiva: BiPAP con frecuencia respiratoria de respaldo ($1.300.000) en etapas iniciales, o ventilador ResMed STELLAR 150 (U$S 7.342) cuando la dependencia ventilatoria es mayor, más las máscaras adecuadas en cada etapa, incluida la línea pediátrica para AME. Podemos equipar el cuidado respiratorio completo con un solo proveedor.',
            },
            {
                title: 'Cuándo se indica: los valores que mira el equipo médico',
                content: 'La indicación de un asistente de tos se apoya en la evaluación funcional respiratoria. El valor que se usa para decidir sobre este equipo es el pico de flujo de tos (PCF), que refleja la capacidad de eliminar secreciones.\n\nPor encima de 270 L/min la tos se considera efectiva. Entre 160 y 270 L/min es zona de riesgo, sobre todo durante una infección respiratoria. Por debajo de 160 L/min hay indicación de asistencia mecánica de la tos.\n\nTambién pesan las presiones respiratorias máximas: una PEMAX por debajo de 80 cmH₂O indica tos ineficaz y una PIMAX por debajo de 60 cmH₂O, debilidad inspiratoria significativa. A esos números se suman criterios clínicos que ya usa el equipo tratante, como una tos débil, húmeda o ineficaz y la historia de internaciones por neumonía. Una capacidad vital forzada por debajo del 50% del valor predicho apunta a la necesidad de asistencia ventilatoria, sobre todo durante el sueño, aunque eso se refiere a la ventilación y no a la tos.\n\nEstos valores los mide e interpreta el equipo médico tratante: la indicación y los parámetros los define siempre él. Nosotros vendemos el equipo y te asesoramos. Si ya tenés el estudio funcional y el pedido médico, escribinos por WhatsApp y te pasamos precio, disponibilidad y cómo es el envío a tu provincia. El detalle clínico por patología está en [ELA](/patologia/esclerosis-lateral-amiotrofica), [AME](/patologia/atrofia-muscular-espinal) y [parálisis cerebral](/patologia/paralisis-cerebral).',
            },
            {
                title: 'Qué mirar en la ficha técnica antes de comprar',
                content: 'A un asistente de tos lo definen las presiones que alcanza y cómo se controla el ciclo. Este equipo llega hasta +70 cm H₂O en la insuflación y hasta −70 cm H₂O en la exuflación, y trabaja en modo manual y en modo automático. Con qué valores y en qué modo se usa lo define la indicación médica, no el equipo.\n\nEstá previsto para uso adulto y pediátrico, con interfaces específicas según el caso, y sus indicaciones declaradas son ELA, AME, Duchenne y parálisis cerebral. La garantía declarada es de 2 años.\n\nAntes de cerrar una compra de este monto conviene tener resueltas tres cosas: el pedido médico con los parámetros de presión, con qué interfaz se va a aplicar (máscara, boquilla o traqueostomía) y quién va a operar el equipo en casa, porque la capacitación se hace con esa persona.\n\nSi el paciente ya usa ventilación no invasiva o está por empezarla, contanos qué equipo tiene. Podemos equipar el cuidado respiratorio completo con un solo proveedor y mirar los dos esquemas juntos.',
            },
            {
                title: 'Cómo se usa en casa, día a día',
                content: 'No es un equipo de uso continuo como un concentrador de oxígeno, que está preparado para funcionar de día y de noche: el asistente de tos se usa en sesiones. La pauta habitual es de 2 a 3 sesiones por día, de alrededor de 5 ciclos cada una, y durante una infección respiratoria el médico puede indicar aumentar la frecuencia.\n\nLo puede usar la familia en el domicilio con entrenamiento previo. Esa capacitación es parte de la entrega: formamos a familiares y cuidadores en el uso seguro del equipo, presencial en Córdoba y guiada a distancia en el resto del país, y después quedamos como soporte.\n\nLa frecuencia y los valores de cada sesión salen de la indicación médica o kinésica de cada paciente, así que no hay una pauta única. Si te queda una duda sobre el uso, escribinos por WhatsApp: respondemos todos los días de 8 a 20 hs.\n\nEs habitual que el asistente de tos se combine con ventilación no invasiva. Si el médico también indicó VNI, podés ver los equipos en [BiPAP con frecuencia respiratoria de respaldo](/bipap-cordoba) y en el [ventilador ResMed STELLAR 150](/ventilador-stellar-150).',
            },
        ],
        products: [
            { name: 'Cough Assist — asistente de tos mecánico', price: 'U$S 9.084' },
            { name: 'BiPAP BMC G3 con frecuencia respiratoria', price: '$1.300.000' },
            { name: 'Ventilador ResMed STELLAR 150', price: 'U$S 7.342' },
            { name: 'Máscaras de ventilación (adultos y pediátricas)', price: 'desde U$S 35' },
        ],
        faq: [
            { q: '¿Cuánto tarda y cuánto cuesta el envío?', a: 'En Córdoba Capital la entrega es sin cargo y en el día. Al resto del país el envío tiene costo y tarda de 3 a 7 días hábiles; te confirmamos el valor para tu destino por WhatsApp.' },
            { q: '¿Qué hace exactamente un Cough Assist?', a: 'Reproduce una tos eficaz mediante insuflación-exuflación mecánica: llena los pulmones con presión positiva y de inmediato aplica presión negativa, generando el flujo que arrastra las secreciones. Es no invasivo.' },
            { q: '¿Para qué pacientes está indicado?', a: 'Para tos débil o ineficaz por enfermedades neuromusculares: ELA, AME, distrofias musculares y lesiones medulares, entre otras. La indicación la define el equipo médico tratante.' },
            { q: '¿Cuánto cuesta el Cough Assist en Argentina?', a: 'Precio de referencia U$S 9.084, aprobado por ANMAT, con garantía oficial del fabricante. Confirmá la cotización del día por WhatsApp. Entregamos presupuesto y factura para el reintegro de la obra social.' },
            { q: '¿La familia puede aprender a usarlo?', a: 'Sí, es parte de la entrega: capacitamos a familiares y cuidadores en el uso seguro (presencial en Córdoba, a distancia en el resto del país) y quedamos como soporte permanente.' },
            { q: '¿Cuántas veces por día se usa el Cough Assist?', a: 'Se usa en sesiones, no de forma continua. La pauta habitual es de 2 a 3 sesiones por día de alrededor de 5 ciclos cada una, y durante una infección respiratoria el médico puede indicar aumentar la frecuencia. La pauta definitiva sale de la indicación médica o kinésica de cada paciente.' },
            { q: '¿Sirve para un paciente pediátrico?', a: 'Sí: está previsto para uso adulto y pediátrico, con interfaces específicas según el caso. Entre sus indicaciones declaradas están la AME, la distrofia de Duchenne y la parálisis cerebral. Contanos la edad del paciente y qué indicó el médico y te pasamos precio, disponibilidad y el envío a tu provincia.' },
            { q: '¿Qué presiones alcanza y qué modos tiene?', a: 'Llega hasta +70 cm H₂O de presión positiva en la insuflación y hasta −70 cm H₂O de presión negativa en la exuflación, y tiene modo manual y modo automático. Los valores de cada sesión los define la indicación médica. La garantía declarada es de 2 años.' },
        ],
        related: [
            { label: 'ELA (Esclerosis Lateral Amiotrófica)', href: '/patologia/esclerosis-lateral-amiotrofica' },
            { label: 'Atrofia Muscular Espinal (AME)', href: '/patologia/atrofia-muscular-espinal' },
            { label: 'Ventilador STELLAR 150', href: '/ventilador-stellar-150' },
            { label: 'Curso gratuito (ebook): Ventilación no invasiva (CPAP y BiPAP)', href: '/academia/ebook/ventilacion-no-invasiva' },
            { label: 'Curso gratuito (ebook): Ventilación en enfermedades neuromusculares, con simulador', href: '/academia/ebook/ventilacion-neuromuscular' },
        ],
    },
    {
        slug: 'ventilacion-no-invasiva-domiciliaria-cordoba',
        waPrecio: 'Hola, quiero saber el precio del alquiler de un equipo de ventilación no invasiva (VNI) en Córdoba.',
        waPrecioLabel: 'Pedir precio de alquiler por WhatsApp',
        sinRevision: true,
        h1: 'Ventilación no invasiva (VNI) domiciliaria en Córdoba',
        metaTitle: 'VNI domiciliaria en Córdoba: venta y alquiler | INSER SALUD',
        metaTitleSalud: 'VNI domiciliaria en Córdoba: ventilación no invasiva | INSER',
        description: 'Ventilación no invasiva en Córdoba: BiPAP o ventilador configurado según tu médico e instalado en tu casa. Te asesoramos con la máscara. Venta y alquiler.',
        heroImg: '/artifacts/products/b3205a47-2021-4f73-b11a-a48ac33e29ce.jpg',
        intro: 'Si tu médico indicó ventilación no invasiva (VNI) para seguir el tratamiento en casa, en INSER SALUD te llevamos el equipo en Córdoba (BiPAP o ventilador), configurado según la indicación médica e instalado en tu domicilio por personal especializado, y te asesoramos para elegir la máscara que corresponde. Venta y alquiler, con cotización en el día por WhatsApp.',
        ctaSanti: 'Hola Santi, mi médico indicó ventilación no invasiva (VNI) en casa, en Córdoba. ¿Qué equipo necesito y cómo es el alquiler o la compra?',
        sections: [
            {
                title: 'Qué es la VNI y para qué sirve en casa',
                content: 'La ventilación no invasiva es una ayuda para respirar que se da a través de una máscara, sin intubación ni traqueostomía. Un equipo empuja aire con una presión mayor al inhalar y otra menor al exhalar, y así descansan los músculos respiratorios y ayuda a sacar el dióxido de carbono.\n\nEn casa se usa sobre todo durante la noche. Se indica en EPOC con dióxido de carbono alto, en enfermedades neuromusculares como la ELA o la AME, en la hipoventilación por obesidad o por deformidades del tórax, y cuando el dióxido de carbono sigue alto semanas después de una internación por una descompensación. La indicación, el modo y las presiones los define siempre el médico tratante.',
            },
            {
                title: 'Cómo se siente cuando la VNI está bien puesta',
                content: 'Lo que busca la mayoría de los pacientes es simple: dormir de corrido, despertarse sin dolor de cabeza y con más energía durante el día. Para acercarse a eso, el equipo tiene que estar bien configurado y la máscara tiene que sellar sin lastimar.\n\nPor eso no te dejamos solo con el aparato. Elegimos con vos la máscara y el talle, te mostramos cómo ponértela y sacártela, y ajustamos el arnés hasta que quede cómoda. Las primeras noches son de adaptación: es normal, y te acompañamos por WhatsApp de 8 a 20 todos los días.',
            },
            {
                title: 'Qué equipo corresponde: BiPAP o ventilador',
                content: 'Según lo que indique tu médico, en la mayoría de los tratamientos de VNI en casa alcanza con un [BiPAP con frecuencia respiratoria de respaldo](/bipap-cordoba) (modo S/T), como el BiPAP BMC G3, que asegura un mínimo de respiraciones por minuto si el paciente no las inicia.\n\nCuando el paciente depende más del equipo, el médico puede indicar un ventilador domiciliario como el [ResMed STELLAR 150](/ventilador-stellar-150): suma más modos ventilatorios, alarmas clínicas y batería interna para cortes de luz y traslados dentro de la casa.\n\nSi no sabés cuál te corresponde, mandanos la indicación médica por WhatsApp y te decimos qué equipo cumple con lo que pidió tu médico.',
            },
            {
                title: 'La máscara es la mitad del tratamiento',
                content: 'En VNI la máscara más usada es la [buconasal o nasobucal](/mascaras-buconasales-cpap), que cubre nariz y boca y ayuda a evitar que el aire se escape por la boca durante el sueño. En algunos pacientes alcanza con una nasal.\n\nCon un BiPAP se usa una máscara ventilada (con orificios de fuga controlada). Con un ventilador domiciliario, el tipo de máscara depende del circuito, y te lo indicamos según la indicación médica. La BMC F2 codo azul (sin fuga) es solo para respiradores de terapia intensiva: no se usa con un BiPAP ni con un ventilador domiciliario, y te asesoramos para que no haya errores. Todas las máscaras y precios están en [máscaras para CPAP y BiPAP](/mascaras-cpap).',
            },
            {
                title: 'La primera noche con la VNI ya en marcha',
                content: 'El modo, las presiones y la frecuencia de respaldo que escribió tu médico quedan cargados en el equipo antes de que llegue a tu casa. Esa noche, con la máscara elegida y ajustada, solo tenés que ponértela y encenderlo.\n\nLa instalación la hace personal profesional especializado. Te muestra cómo colocar la máscara, cómo cargar el agua del humidificador y cómo lavar la máscara y la tubuladura, y te cuenta qué es normal sentir mientras te adaptás. Si algo no te cierra en los días siguientes, nos escribís por WhatsApp.',
            },
            {
                title: 'Alquiler o compra',
                content: 'Alquilar conviene al salir de una internación, mientras la obra social gestiona su propio equipo, o cuando el médico todavía está definiendo el tratamiento. En el alquiler en Córdoba el soporte técnico está incluido durante todo el período. En el alquiler, la máscara se cobra aparte, sea BiPAP o ventilador.\n\nComprar conviene cuando la VNI es un tratamiento de largo plazo. El BiPAP BMC G3 con frecuencia respiratoria está en $1.300.000, con cuotas fijas con Banco Galicia. La máscara se compra aparte: las buconasales arrancan en U$S 52. Si estás fuera de Córdoba, [comprá tu BiPAP con envío a todo el país](/comprar-bipap-argentina).\n\nAtendemos de 8 a 20 todos los días. No somos un servicio de emergencias: ante una falta de aire grave o una urgencia, llamá al servicio de emergencias de tu zona.',
            },
        ],
        products: [
            { name: 'BiPAP BMC G3 con frecuencia respiratoria y humidificador', price: '$1.300.000', ficha: '/producto/bipap-bmc-g3' },
            { name: 'Ventilador ResMed STELLAR 150 con humidificador y batería', price: 'U$S 7.342' },
            { name: 'Máscaras buconasales para VNI', price: 'desde U$S 52' },
            { name: 'Alquiler de BiPAP o ventilador en Córdoba', price: 'consultar alquiler' },
        ],
        faq: [
            { q: '¿Alquilan equipos de ventilación no invasiva en Córdoba?', a: 'Sí. Alquilamos BiPAP y ventiladores domiciliarios en Córdoba, con entrega e instalación a domicilio. El alquiler se cotiza según el equipo y el plazo: escribinos por WhatsApp con la indicación médica y te pasamos la cotización en el día.' },
            { q: '¿Qué necesito para empezar la VNI en casa?', a: 'La indicación de tu médico con el modo y las presiones. Con eso te llevamos el equipo configurado, te ayudamos a elegir la máscara del talle correcto y te enseñamos a usarlo. Tanto si comprás como si alquilás el equipo, la máscara se cobra aparte.' },
            { q: '¿La VNI es lo mismo que un CPAP?', a: 'No exactamente. El CPAP da una sola presión continua y se usa sobre todo en la apnea del sueño. En casa, cuando se habla de VNI se usa un equipo de dos presiones (más alta al inhalar y más baja al exhalar) y ayuda a ventilar: se indica en EPOC con dióxido de carbono alto, enfermedades neuromusculares e hipoventilación.' },
            { q: '¿Cuánto cuesta un equipo de VNI?', a: 'Para comprar, el BiPAP BMC G3 con frecuencia respiratoria está en $1.300.000 y el ventilador ResMed STELLAR 150 en U$S 7.342. El alquiler se cotiza por WhatsApp según el equipo y el plazo.' },
            { q: '¿En cuánto tiempo lo instalan?', a: 'En Córdoba coordinamos la entrega e instalación a domicilio, normalmente en el día. La hace personal profesional especializado.' },
            { q: '¿Atienden urgencias?', a: 'No. Atendemos consultas y soporte de 8 a 20 todos los días, sin guardia. Ante una falta de aire grave o cualquier urgencia, llamá al servicio de emergencias de tu zona.' },
        ],
        related: [
            { label: 'BiPAP en Córdoba: venta y alquiler', href: '/bipap-cordoba' },
            { label: 'Ventilador ResMed STELLAR 150', href: '/ventilador-stellar-150' },
            { label: 'Máscaras buconasales para CPAP y BiPAP', href: '/mascaras-buconasales-cpap' },
            { label: 'Precio de BiPAP y compra con envío a todo el país', href: '/comprar-bipap-argentina' },
            { label: 'Cough Assist (asistente de tos)', href: '/cough-assist-asistente-de-tos' },
            { label: 'EPOC', href: '/patologia/epoc' },
            { label: 'ELA (Esclerosis Lateral Amiotrófica)', href: '/patologia/esclerosis-lateral-amiotrofica' },
            { label: 'Todo el alquiler de equipos respiratorios en Córdoba', href: '/alquiler-equipos-respiratorios-cordoba' },
            { label: 'Curso gratuito (ebook): Ventilación no invasiva (CPAP y BiPAP)', href: '/academia/ebook/ventilacion-no-invasiva' },
        ],
    },
    {
        slug: 'mascaras-buconasales-cpap',
        garantia: 'Garantía oficial del fabricante',
        national: true,
        sinRevision: true,
        h1: 'Máscaras buconasales (nasobucales) para CPAP y BiPAP',
        metaTitle: 'Máscaras buconasales para CPAP y BiPAP: precios | INSER SALUD',
        metaTitleSalud: 'Máscaras buconasales para CPAP y BiPAP: precios | INSER',
        description: 'Máscaras buconasales (nasobucales u oronasales) para CPAP y BiPAP con precio a la vista: BMC, Yuwell, Philips DreamWear y ResMed AirFit. Envío a todo el país.',
        heroImg: '/artifacts/products/1752247435824-666541bd-3849-490c-bb8b-efd84470de78.jpg',
        intro: 'La máscara buconasal, también llamada nasobucal, oronasal o full face, cubre la nariz y la boca. Suele indicarse si respirás por la boca al dormir, si tenés la nariz tapada seguido o si usás presiones altas, y es la más usada en ventilación no invasiva con BiPAP. En INSER SALUD tenés los modelos de BMC, Yuwell, Philips y ResMed con precio publicado, envío a todo el país y asesoramiento para elegir el talle.',
        ctaSanti: 'Hola Santi, necesito una máscara buconasal para mi CPAP/BiPAP. ¿Me ayudás a elegir el modelo y el talle?',
        sections: [
            {
                title: 'Dormir sin que se escape el aire',
                content: 'Cuando alguien que respira por la boca usa una máscara nasal, el aire se escapa por la boca: la boca se seca, la presión no llega y el tratamiento rinde menos. La buconasal ayuda a evitarlo porque sella nariz y boca a la vez.\n\nLo que se busca es menos boca seca y menos despertares por fugas a la mañana, y más horas de uso por noche, que es de lo que depende buena parte del resultado del CPAP o el BiPAP.',
            },
            {
                title: 'Precios de máscaras buconasales',
                content: 'Económicas: [BMC F5A sin apoya frente](/producto/mascara-buconasal-bmc-f5a) U$S 52 · [Yuwell con apoya frente](/producto/mascara-buconasal-yuwell-apoya-frente) U$S 52 · [Yuwell YF02 sin apoya frente](/producto/mascara-buconasal-yuwell-yf02) U$S 55.\n\nMultitalle: [BMC F6](/producto/mascara-nasobucal-bmc-f6), en oferta, U$S 124. No tiene apoya frente y la caja trae las tres almohadillas, S, M y L, así que no hace falta adivinar el talle.\n\nMínimo contacto: [Philips DreamWear Full Face](/producto/mascara-nasobucal-philips-dreamwear) U$S 157 · [ResMed AirFit F30](/producto/mascara-nasobucal-resmed-airfit-f30) U$S 212.\n\nClásica ResMed: [ResMed AirFit F20](/producto/mascara-nasobucal-resmed-airfit-f20) U$S 189,50.\n\nPara terapia intensiva: [BMC F2 codo azul](/producto/mascara-buconasal-bmc-f2-codo-azul) $68.000 (oferta). Es SIN FUGA, solo para respiradores de terapia intensiva: no sirve para un CPAP, un BiPAP ni un ventilador domiciliario.\n\nLos precios en dólares se pasan a pesos al dólar oficial del día; confirmá el valor por WhatsApp.',
            },
            {
                title: 'Con apoya frente o sin apoya frente',
                content: 'El apoya frente es un soporte que descansa sobre la frente y estabiliza la máscara: ayuda a que no se corra si te movés mucho al dormir o si usás presiones altas.\n\nLos modelos sin apoya frente, como la BMC F5A, la Yuwell YF02 o la BMC F6, dejan la vista libre y molestan menos si te gusta leer o mirar televisión con la máscara puesta. Las de mínimo contacto, como la DreamWear Full Face o la AirFit F30, apoyan por debajo de la nariz y dejan el puente nasal libre, que es donde suelen aparecer las marcas.',
            },
            {
                title: 'Cómo elegir el talle',
                content: 'La mayoría viene en S, M y L. El talle se elige por el ancho de la nariz y la distancia entre el puente nasal y debajo del labio inferior. Una máscara demasiado grande fuga hacia los ojos; una demasiado chica aprieta la nariz.\n\nSi dudás entre dos talles, la BMC F6 trae las tres almohadillas en la caja. Por WhatsApp te guiamos para medir y elegir antes de comprar.',
            },
            {
                title: 'Compatibilidad, reposición y envío',
                content: 'Todas usan la conexión estándar de 22 mm. Salvo la BMC F2 codo azul, que es sin fuga y solo para terapia intensiva, todas son ventiladas y sirven para CPAP, AutoCPAP y BiPAP de cualquier marca (BMC, ResMed, Philips, Yuwell y otras). Tené en cuenta que la máscara se cobra aparte, tanto si comprás como si alquilás el equipo.\n\nLa almohadilla conviene renovarla cada 2 a 4 semanas y la máscara completa cada 6 a 12 meses, según uso e higiene. En Córdoba Capital la entrega es sin cargo y en el día; al resto del país el envío tiene costo y tarda de 3 a 7 días hábiles.',
            },
        ],
        products: [
            { name: 'Buconasal BMC F5A sin Apoya Frente (S/M/L)', price: 'U$S 52', ficha: '/producto/mascara-buconasal-bmc-f5a' },
            { name: 'Buconasal YUWELL con Apoya Frente CPAP/BiPAP', price: 'U$S 52', ficha: '/producto/mascara-buconasal-yuwell-apoya-frente' },
            { name: 'Buconasal YUWELL YF02 sin Apoya Frente', price: 'U$S 55', ficha: '/producto/mascara-buconasal-yuwell-yf02' },
            { name: 'Máscara Nasobucal BMC F6 Multitalle (oferta)', price: 'U$S 124', ficha: '/producto/mascara-nasobucal-bmc-f6' },
            { name: 'Mascarilla Nasobucal DreamWear Philips CPAP (Full Face)', price: 'U$S 157', ficha: '/producto/mascara-nasobucal-philips-dreamwear' },
            { name: 'Nasobucal AirFit F20 RESMED (S/M/L)', price: 'U$S 189,50', ficha: '/producto/mascara-nasobucal-resmed-airfit-f20' },
            { name: 'Nasobucal AirFit F30 RESMED CPAP/BiPAP', price: 'U$S 212', ficha: '/producto/mascara-nasobucal-resmed-airfit-f30' },
            { name: 'Máscara Buconasal BMC F2 Codo Azul (SIN FUGA, para respiradores de terapia intensiva)', price: '$68.000', ficha: '/producto/mascara-buconasal-bmc-f2-codo-azul' },
        ],
        faq: [
            { q: '¿Qué es una máscara buconasal?', a: 'Es la máscara que cubre nariz y boca. También se la llama nasobucal, oronasal o full face. Se usa con CPAP, AutoCPAP y BiPAP cuando el paciente respira por la boca, tiene congestión nasal frecuente o usa presiones altas.' },
            { q: '¿Cuánto cuesta una máscara buconasal?', a: 'Desde U$S 52, con la BMC F5A o la Yuwell con apoya frente. La BMC F6 multitalle está en oferta a U$S 124, la Philips DreamWear Full Face a U$S 157 y las ResMed AirFit F20 y F30 a U$S 189,50 y U$S 212. Los dólares se pasan a pesos al dólar oficial del día.' },
            { q: '¿Buconasal o nasal?', a: 'Si respirás por la nariz al dormir, una nasal alcanza y es más liviana. Si respirás por la boca, se te seca la boca con el CPAP o usás presiones altas, la buconasal ayuda a evitar las fugas por la boca.' },
            { q: '¿Sirve para cualquier CPAP o BiPAP?', a: 'Sí, todas usan la conexión estándar de 22 mm y son ventiladas. La única excepción es la BMC F2 codo azul, que es sin fuga y está pensada para respiradores de terapia intensiva, no para equipos domiciliarios.' },
            { q: '¿Cuánto tarda el envío?', a: 'En Córdoba Capital la entrega es sin cargo y en el día. Al resto del país el envío tiene costo y tarda de 3 a 7 días hábiles; te confirmamos el valor por WhatsApp.' },
        ],
        related: [
            { label: 'Todas las máscaras para CPAP y BiPAP (nasales y almohadillas)', href: '/mascaras-cpap' },
            { label: 'Máscaras pediátricas', href: '/mascaras-pediatricas' },
            { label: 'Ventilación no invasiva (VNI) domiciliaria en Córdoba', href: '/ventilacion-no-invasiva-domiciliaria-cordoba' },
            { label: 'Precio de CPAP en Argentina (envío a todo el país)', href: '/comprar-cpap-argentina' },
            { label: 'Precio de BiPAP y compra con envío a todo el país', href: '/comprar-bipap-argentina' },
            { label: 'Apnea del sueño', href: '/patologia/apnea-del-sueno' },
        ],
    },
    // ──────────────────────────────────────────────────────────────────────────
    // GUIAS PARA PACIENTES (dic 2026). Contenido informativo, no comercial: llevan guia: true,
    // no reciben las FAQ compartidas de cuotas/obra social y NO declaran revision clinica
    // (reviewedBy/lastReviewed) hasta que el Lic. Giorda las revise: ahi se les agrega `reviewed`.
    // ──────────────────────────────────────────────────────────────────────────
    {
        "slug": "reintegro-obra-social-cpap-oxigeno",
        "guia": true,
        "h1": "Obra social y prepaga: cómo pedir el reintegro de un CPAP, BiPAP o concentrador de oxígeno",
        "metaTitle": "Reintegro de CPAP y oxígeno por obra social | INSER",
        "metaTitleSalud": "Reintegro de CPAP y oxígeno por obra social | INSER",
        "description": "Cómo pedir el reintegro de un CPAP, BiPAP o concentrador de oxígeno a tu obra social o prepaga: pasos, documentación y qué preguntar antes de comprar.",
        "heroImg": "/artifacts/products/autocpap_bmc_g2_2.jpg",
        "intro": "En INSER SALUD trabajamos de forma particular: no facturamos directo a la obra social ni a la prepaga. Lo que hacemos es entregarte presupuesto formal y factura oficial para que vos gestiones el reintegro. Acá te contamos cómo se pide, paso a paso, y qué conviene preguntar antes de comprar.",
        "ctaSanti": "Hola Santi, necesito un presupuesto formal para presentar en mi obra social. ¿Cómo lo pido?",
        "sections": [
            {
                "title": "Cómo trabajamos: venta particular, con factura para el reintegro",
                "content": "Comprás el equipo de forma particular y te damos la documentación para presentar en tu cobertura: presupuesto formal antes de comprar y factura oficial cuando comprás.\n\nEl reintegro lo gestionás vos ante tu obra social o prepaga: nosotros te damos la documentación y te orientamos sobre qué conviene presentar. Qué cubre, cuánto devuelve y en qué plazo lo define cada cobertura según tu plan."
            },
            {
                "title": "Paso a paso para pedir el reintegro",
                "content": "1. Pedile a tu médico la indicación del equipo: qué equipo y con qué parámetros (la presión en un CPAP o BiPAP; el flujo en litros por minuto y las horas de uso en el oxígeno), junto con el estudio que la respalda.\n2. Pedinos un presupuesto formal con esa indicación. Lo coordinamos por WhatsApp.\n3. Presentá el presupuesto en tu obra social o prepaga y preguntá qué parte cubre, qué documentación piden y si hace falta una autorización previa.\n4. Cuando comprás, te entregamos factura oficial para completar el trámite."
            },
            {
                "title": "Qué preguntarle a tu cobertura antes de comprar",
                "content": "Estas preguntas te ahorran sorpresas:\n¿Mi plan reintegra compras particulares, o solo entrega el equipo a través de sus prestadores?\n¿Necesito una autorización previa a la compra?\n¿Qué documentación piden? Lo habitual es la indicación médica, el estudio, el presupuesto y la factura.\n¿Qué porcentaje o qué tope reintegran, y en cuánto tiempo?\n¿A nombre de quién tiene que estar la factura?\n\nConviene tener las respuestas por escrito antes de pagar."
            },
            {
                "title": "PAMI, APROSS, obras sociales sindicales y prepagas",
                "content": "Seas afiliado de PAMI, de APROSS, de una obra social sindical o de una prepaga, con nosotros el mecanismo es el mismo: venta particular, con presupuesto formal y factura oficial. No facturamos a PAMI, a APROSS ni a ninguna obra social o prepaga.\n\nNo todas las coberturas funcionan igual. Algunas entregan el equipo a través de sus propios prestadores y no reintegran compras particulares; otras reintegran una parte con pedido médico. Por eso la consulta previa es el paso que no conviene saltear: confirmá por escrito si tu cobertura reintegra compras particulares antes de comprar."
            },
            {
                "title": "Si tu cobertura demora: alquiler en Córdoba mientras esperás",
                "content": "Muchas veces el equipo hace falta antes de que la cobertura lo entregue, sobre todo el oxígeno al volver de una internación. Si estás en Córdoba Capital y alrededores, podés [alquilar un concentrador de oxígeno](/alquiler-concentrador-oxigeno-cordoba) o [un CPAP](/alquiler-cpap-cordoba) con entrega e instalación a domicilio, normalmente en el día, y usarlo hasta que tu cobertura te provea el suyo.\n\nEl alquiler se cotiza por WhatsApp. Es solo en Córdoba: al resto del país vendemos con envío."
            },
            {
                "title": "Qué equipos vendemos con factura oficial",
                "content": "Todos los equipos de nuestro catálogo se venden con factura oficial y son aparatología aprobada por ANMAT. Los precios están publicados:\n[CPAP y AutoCPAP](/comprar-cpap-argentina) para la apnea del sueño.\n[BiPAP](/comprar-bipap-argentina) para EPOC, enfermedades neuromusculares e hipoventilación.\n[Concentradores de oxígeno](/comprar-concentrador-oxigeno-argentina) y [concentradores portátiles](/comprar-concentrador-oxigeno-portatil-argentina).\n[Máscaras para CPAP y BiPAP](/mascaras-cpap).\n\nEn Córdoba también facturamos la [poligrafía respiratoria a domicilio](/estudio-del-sueno-cordoba)."
            }
        ],
        "faq": [
            {
                "q": "¿INSER SALUD factura directo a la obra social o a la prepaga?",
                "a": "No. Trabajamos de forma particular. Te entregamos presupuesto formal y factura oficial para que gestiones el reintegro ante tu obra social o prepaga."
            },
            {
                "q": "¿Mi obra social me va a devolver lo que pagué?",
                "a": "Depende de tu cobertura y de tu plan. Consultalo con ellos antes de comprar: preguntá si reintegran compras particulares, qué porcentaje y qué documentación piden."
            },
            {
                "q": "¿Qué documentación me entregan?",
                "a": "Presupuesto formal antes de comprar y factura oficial al comprar. La indicación médica y los estudios los aporta tu médico."
            },
            {
                "q": "¿Puedo pedir el presupuesto antes de decidir la compra?",
                "a": "Sí. Mandanos la indicación médica por WhatsApp y te preparamos el presupuesto formal para presentar en tu cobertura."
            },
            {
                "q": "¿Y si necesito el equipo antes de que resuelva la obra social?",
                "a": "En Córdoba Capital y alrededores podés alquilarlo con entrega e instalación a domicilio mientras tu cobertura resuelve. No atendemos urgencias ni emergencias: ante una emergencia hay que llamar al servicio de emergencias."
            }
        ],
        "related": [
            {
                "label": "Precio de CPAP y AutoCPAP",
                "href": "/comprar-cpap-argentina"
            },
            {
                "label": "Comprar concentrador de oxígeno",
                "href": "/comprar-concentrador-oxigeno-argentina"
            },
            {
                "label": "Alquiler de concentrador de oxígeno en Córdoba",
                "href": "/alquiler-concentrador-oxigeno-cordoba"
            },
            {
                "label": "Alquiler de CPAP en Córdoba",
                "href": "/alquiler-cpap-cordoba"
            },
            {
                "label": "Contacto",
                "href": "/contacto"
            }
        ]
    },
    {
        "slug": "como-saber-si-tengo-apnea-del-sueno",
        "guia": true,
        "h1": "¿Cómo saber si tengo apnea del sueño? Señales, test y estudio",
        "metaTitle": "¿Tengo apnea del sueño? Señales, test y estudio | INSER",
        "metaTitleSalud": "¿Tengo apnea del sueño? Señales, test y estudio | INSER",
        "description": "Señales de la apnea del sueño, quiénes tienen más riesgo, el test STOP-Bang y cómo se confirma con un estudio del sueño. En Córdoba, poligrafía a domicilio.",
        "heroImg": "/artifacts/oximetria/poligrafia-respiratoria-domicilio.jpg",
        "intro": "Roncar fuerte, que te vean dejar de respirar mientras dormís y pasar el día con sueño son las señales más frecuentes de la apnea obstructiva del sueño. Ninguna alcanza para saberlo: la apnea se confirma con un estudio del sueño que indica un médico. Acá te contamos qué señales mirar, qué test orienta y cómo es el estudio.",
        "ctaSanti": "Hola Santi, creo que puedo tener apnea del sueño. ¿Cómo es el estudio a domicilio en Córdoba?",
        "sections": [
            {
                "title": "Las señales más frecuentes",
                "content": "De noche: ronquido fuerte y habitual, pausas en la respiración que nota quien duerme al lado, despertarte con sensación de ahogo o con la boca seca, levantarte varias veces a orinar y un sueño que no descansa.\n\nDe día: sueño o cansancio aunque hayas dormido las horas, dolor de cabeza al despertar, dificultad para concentrarte y cambios de humor.\n\nMuchas personas no notan nada: quien suele dar la alarma es la pareja o un familiar."
            },
            {
                "title": "Quiénes tienen más riesgo",
                "content": "El riesgo es mayor con sobrepeso, cuello ancho, presión arterial alta y a partir de los 50 años, y es más frecuente en varones; en las mujeres aumenta después de la menopausia. También influyen la forma de la mandíbula y de la vía aérea, el alcohol y algunos sedantes.\n\nTener factores de riesgo no es tener apnea, y hay personas delgadas que la tienen."
            },
            {
                "title": "El test STOP-Bang: ocho preguntas que orientan",
                "content": "Es un cuestionario de tamizaje que usan los médicos. Cada respuesta afirmativa suma un punto:\n¿Roncás fuerte?\n¿Te sentís cansado o con sueño durante el día?\n¿Alguien te vio dejar de respirar mientras dormías?\n¿Tenés presión arterial alta o tomás medicación para la presión?\n¿Tu índice de masa corporal es mayor a 35?\n¿Tenés más de 50 años?\n¿Tu cuello mide más de 40 cm de contorno?\n¿Sos varón?\n\nDe 0 a 2 respuestas afirmativas el riesgo es bajo, de 3 a 4 es intermedio y de 5 a 8 es alto. Con 3 o más conviene consultarlo con tu médico. El test orienta, no diagnostica: un puntaje bajo no la descarta y uno alto no la confirma."
            },
            {
                "title": "Cómo se confirma: el estudio del sueño",
                "content": "El diagnóstico lo hace un médico con un estudio del sueño. Hay dos: la polisomnografía, que habitualmente se hace en un laboratorio o clínica del sueño, y la poligrafía respiratoria, que se hace en tu casa. Cuál corresponde lo decide tu médico.\n\nEl estudio mide cuántas veces por hora se interrumpe o se reduce la respiración. Ese número es el índice de apnea-hipopnea (IAH), y con él tu médico define si hay apnea, de qué grado y qué tratamiento corresponde.\n\nEn Córdoba hacemos la [poligrafía respiratoria a domicilio](/estudio-del-sueno-cordoba): se entrega el polígrafo, dormís una noche con él en tu cama y se devuelve al día siguiente. Del registro sale el informe para tu médico. El precio y el turno se piden por WhatsApp."
            },
            {
                "title": "Por qué conviene no dejarlo pasar",
                "content": "La apnea no tratada se asocia a hipertensión arterial y, en los casos severos, a mayor riesgo de eventos cardiovasculares. La somnolencia de día además aumenta el riesgo de accidentes de tránsito y laborales.\n\nTiene tratamiento. En la apnea obstructiva moderada y severa el de referencia es el CPAP, según las guías de la Academia Americana de Medicina del Sueño (AASM). Podés leer más en [tratamiento de la apnea del sueño](/patologia/apnea-del-sueno)."
            },
            {
                "title": "Qué hacer si te reconocés en estas señales",
                "content": "Consultá con tu médico clínico, con un neumonólogo o con un especialista en sueño, y contale lo que notás vos y lo que nota quien duerme con vos. Si te indica una poligrafía respiratoria, en Córdoba la hacemos en tu casa.\n\nSi ya tenés el diagnóstico y la indicación del equipo, mirá los [CPAP y AutoCPAP con precio](/comprar-cpap-argentina) o, en Córdoba, el [alquiler de CPAP](/alquiler-cpap-cordoba).\n\nEsta guía es informativa y no reemplaza la consulta médica."
            }
        ],
        "faq": [
            {
                "q": "¿Roncar es tener apnea del sueño?",
                "a": "No siempre: mucha gente ronca sin tener apnea. El ronquido fuerte y habitual, sobre todo si viene con pausas en la respiración o con sueño de día, es motivo para consultar a un médico."
            },
            {
                "q": "¿Puedo saber si tengo apnea sin hacerme un estudio?",
                "a": "No. Las señales y los cuestionarios orientan, pero el diagnóstico se hace con un estudio del sueño indicado por un médico."
            },
            {
                "q": "¿El estudio del sueño se puede hacer en casa?",
                "a": "Sí. La poligrafía respiratoria se hace en tu casa, durmiendo una noche con el polígrafo. En Córdoba Capital y alrededores la hacemos a domicilio; el precio y el turno se piden por WhatsApp."
            },
            {
                "q": "¿Qué tratamiento tiene la apnea del sueño?",
                "a": "Lo define tu médico según el resultado del estudio. En la apnea obstructiva moderada y severa el tratamiento de referencia es el CPAP. Según el caso, el médico también puede indicar bajar de peso, evitar el alcohol de noche, no dormir boca arriba o un dispositivo oral."
            },
            {
                "q": "¿A qué médico tengo que consultar?",
                "a": "Podés empezar por tu médico clínico. Los especialistas que estudian y tratan la apnea son los neumonólogos y los médicos especialistas en sueño."
            }
        ],
        "related": [
            {
                "label": "Poligrafía respiratoria a domicilio en Córdoba",
                "href": "/estudio-del-sueno-cordoba"
            },
            {
                "label": "Oximetría nocturna a domicilio en Córdoba",
                "href": "/oximetria-nocturna-cordoba"
            },
            {
                "label": "Tratamiento de la apnea del sueño",
                "href": "/patologia/apnea-del-sueno"
            },
            {
                "label": "Precio de CPAP y AutoCPAP",
                "href": "/comprar-cpap-argentina"
            },
            {
                "label": "Curso gratuito (ebook): Apnea del sueño en adultos",
                "href": "/academia/ebook/apnea-del-sueno"
            }
        ]
    },
    {
        "slug": "diferencia-cpap-autocpap-bipap",
        "guia": true,
        "h1": "CPAP, AutoCPAP y BiPAP: diferencias y para qué sirve cada uno",
        "metaTitle": "CPAP, AutoCPAP y BiPAP: diferencias y usos | INSER",
        "metaTitleSalud": "CPAP, AutoCPAP y BiPAP: diferencias y usos | INSER",
        "description": "Diferencias entre CPAP, AutoCPAP (APAP) y BiPAP: cuántas presiones entrega cada uno, para qué se indica y qué tienen en común. Guía clara para pacientes.",
        "heroImg": "/artifacts/products/resmed_airsense10_1.jpg",
        "intro": "Los tres son equipos de presión positiva: envían aire a presión por una máscara para mantener abierta la vía aérea o para ayudar a respirar. La diferencia está en cuántas presiones entregan y cómo las ajustan. Cuál corresponde lo define tu médico; acá te explicamos qué hace cada uno.",
        "ctaSanti": "Hola Santi, me indicaron un equipo de presión positiva y quiero saber cuál es. ¿Me ayudás?",
        "sections": [
            {
                "title": "CPAP: una presión fija",
                "content": "El CPAP entrega toda la noche la misma presión: la que indicó tu médico a partir de tu estudio del sueño. Esa presión mantiene abierta la vía aérea mientras dormís.\n\nEs el tratamiento de referencia de la apnea obstructiva del sueño moderada y severa, según las guías de la Academia Americana de Medicina del Sueño (AASM)."
            },
            {
                "title": "AutoCPAP (APAP): la presión se ajusta sola",
                "content": "El AutoCPAP trabaja dentro de un rango: mide tu respiración y sube o baja la presión según lo que vas necesitando en cada momento de la noche. Si tu indicación dice AutoCPAP o dice APAP, es el mismo tipo de equipo con dos nombres.\n\nNinguno es mejor que el otro en abstracto. En la práctica el AutoCPAP se suele indicar cuando la presión que necesitás varía según la posición o la etapa del sueño, o cuando cuesta adaptarse a una presión fija."
            },
            {
                "title": "BiPAP: dos presiones",
                "content": "El BiPAP entrega una presión más alta al inhalar (IPAP) y otra más baja al exhalar (EPAP). Esa diferencia ayuda a mover el aire, por eso se usa cuando además de mantener abierta la vía aérea hace falta asistir la respiración.\n\nSe indica en EPOC con retención de dióxido de carbono (hipercapnia), en enfermedades neuromusculares como la ELA, en hipoventilación y en la apnea compleja. Los modelos S/T suman una frecuencia respiratoria de respaldo."
            },
            {
                "title": "Las diferencias, lado a lado",
                "content": "Presiones: el CPAP entrega una, fija. El AutoCPAP entrega una, que varía dentro de un rango. El BiPAP entrega dos, una para inhalar y otra para exhalar.\nPara qué se indica: CPAP y AutoCPAP, para la apnea obstructiva del sueño. BiPAP, cuando además hay que asistir la ventilación.\nQuién lo define: en los tres casos, tu médico, a partir de tus estudios."
            },
            {
                "title": "Lo que tienen en común",
                "content": "Los tres se usan con indicación médica y con una máscara, que se elige según cómo respirás al dormir y el talle de tu cara. En nuestro catálogo la [máscara](/mascaras-cpap) se compra aparte del equipo.\n\nLos equipos que vendemos llegan configurados según tu indicación médica. En Córdoba la instalación la hace personal profesional en tu domicilio; al resto del país los enviamos ya configurados y te guiamos la puesta en marcha por WhatsApp.\n\nEl resultado depende de la constancia: el equipo sirve si se usa todas las noches."
            },
            {
                "title": "Modelos y precios",
                "content": "Los precios de cada modelo están publicados en [CPAP y AutoCPAP](/comprar-cpap-argentina) y en [BiPAP](/comprar-bipap-argentina), con envío a todo el país.\n\nEn Córdoba también se alquilan, con entrega e instalación a domicilio: [alquiler de CPAP en Córdoba](/alquiler-cpap-cordoba) y [BiPAP en Córdoba](/bipap-cordoba)."
            }
        ],
        "faq": [
            {
                "q": "¿El BiPAP es mejor que el CPAP?",
                "a": "No es mejor ni peor: es otro equipo para otra indicación. El CPAP es el tratamiento estándar de la apnea obstructiva del sueño; el BiPAP se usa cuando además hace falta asistir la ventilación. Cuál corresponde lo define tu médico."
            },
            {
                "q": "¿Qué significa APAP?",
                "a": "Es otra forma de llamar al AutoCPAP: un equipo que ajusta la presión de forma automática dentro de un rango."
            },
            {
                "q": "¿Los tres usan la misma máscara?",
                "a": "Usan los mismos tipos de máscara (nasal, almohadillas nasales o nasobucal), con la conexión estándar de 22 mm. La que te corresponde depende de cómo respirás al dormir, de la presión indicada y del talle de tu cara."
            },
            {
                "q": "¿Necesito un estudio del sueño para saber cuál me corresponde?",
                "a": "El tipo de equipo y los valores salen de tus estudios y de la evaluación de tu médico. En la apnea del sueño, el punto de partida es el estudio del sueño."
            },
            {
                "q": "¿Puedo cambiar de CPAP a AutoCPAP por mi cuenta?",
                "a": "No conviene: el equipo, el modo y las presiones son parte de la indicación médica. Si no te adaptás a tu equipo, consultalo con tu médico."
            }
        ],
        "related": [
            {
                "label": "Precio de CPAP y AutoCPAP",
                "href": "/comprar-cpap-argentina"
            },
            {
                "label": "Comprar BiPAP en Argentina",
                "href": "/comprar-bipap-argentina"
            },
            {
                "label": "Máscaras para CPAP y BiPAP",
                "href": "/mascaras-cpap"
            },
            {
                "label": "¿Cómo saber si tengo apnea del sueño?",
                "href": "/como-saber-si-tengo-apnea-del-sueno"
            },
            {
                "label": "Curso gratuito (ebook): Ventilación no invasiva (CPAP y BiPAP)",
                "href": "/academia/ebook/ventilacion-no-invasiva"
            }
        ]
    },
    {
        "slug": "concentrador-o-tubo-de-oxigeno",
        "guia": true,
        "h1": "Concentrador o tubo de oxígeno: diferencias y cuál se usa en casa",
        "metaTitle": "Concentrador o tubo de oxígeno: diferencias | INSER",
        "metaTitleSalud": "Concentrador o tubo de oxígeno: diferencias | INSER",
        "description": "Concentrador o tubo de oxígeno: cómo funciona cada uno, cuándo se usa, qué pasa si se corta la luz y cuidados en casa. Guía clara para pacientes y familias.",
        "heroImg": "/artifacts/products/concentrador_bmc_1.jpg",
        "intro": "Los dos entregan oxígeno medicinal, pero funcionan distinto: el concentrador lo produce a partir del aire del ambiente mientras está enchufado; el tubo trae una carga fija y hay que recargarlo. Qué equipo, qué flujo y cuántas horas lo define tu médico; acá te explicamos las diferencias prácticas.",
        "ctaSanti": "Hola Santi, me indicaron oxígeno en casa y no sé si necesito concentrador o tubo. ¿Me ayudás?",
        "sections": [
            {
                "title": "Concentrador de oxígeno: produce oxígeno mientras está enchufado",
                "content": "El concentrador toma el aire del ambiente, le extrae el nitrógeno y entrega oxígeno concentrado. No se agota ni se recarga: funciona mientras tenga electricidad.\n\nLos concentradores estacionarios de uso en casa cubren hasta 5 litros por minuto, y hay equipos de alto flujo que llegan a 10 L/min. El mantenimiento es simple: el filtro externo se limpia con agua una vez por mes y se deja secar."
            },
            {
                "title": "Tubo de oxígeno: una carga fija, sin electricidad",
                "content": "El tubo guarda oxígeno comprimido. No necesita electricidad ni batería, pero la carga se termina: cuánto dura depende del tamaño del tubo y del flujo indicado, y después hay que recargarlo.\n\nLa versión para salir es la mochila de oxígeno: un tubo portátil con regulador y bolso de transporte, que rinde entre 1 y 3 horas según el flujo indicado."
            },
            {
                "title": "Cuándo se usa cada uno",
                "content": "Para muchas horas por día en casa, el concentrador suele ser la opción más práctica: no hay recargas ni que estar pendiente de que se termine.\nPara salir, las opciones son un [concentrador portátil](/comprar-concentrador-oxigeno-portatil-argentina) con batería, si pasás buena parte del día fuera de casa, o una mochila de oxígeno para salidas cortas o un turno médico.\nPara un corte de luz: el concentrador depende de la electricidad. Preguntale a tu médico si en tu caso corresponde tener un tubo de respaldo."
            },
            {
                "title": "El flujo y las horas los define tu médico",
                "content": "El oxígeno es un medicamento: el flujo, en litros por minuto, y las horas de uso salen de tu indicación médica, según tus estudios de saturación y gases en sangre. En oxigenoterapia domiciliaria las indicaciones suelen ser de muchas horas por día.\n\nNo cambies el flujo por tu cuenta. Si sentís que no te alcanza, consultalo con tu médico."
            },
            {
                "title": "Cuidados en casa",
                "content": "No se fuma ni se acerca una llama al equipo ni a quien lo está usando.\nEl concentrador va en un lugar ventilado, separado de cortinas, paredes y fuentes de calor.\nLos tubos se guardan sujetos y parados, para que no se caigan.\nTené a mano el teléfono de tu médico y el del servicio de emergencias."
            },
            {
                "title": "En Córdoba, a domicilio; al resto del país, con envío",
                "content": "En Córdoba Capital y alrededores llevamos el equipo a tu casa, normalmente en el día, lo instalamos y te explicamos el uso seguro. Está disponible en alquiler y en venta: mirá [alquiler de concentrador de oxígeno en Córdoba](/alquiler-concentrador-oxigeno-cordoba) y [oxígeno a domicilio en Córdoba](/oxigeno-a-domicilio-cordoba).\n\nAl resto del país vendemos con envío: [concentradores de oxígeno](/comprar-concentrador-oxigeno-argentina) con precio publicado.\n\nRespondemos por WhatsApp todos los días de 8 a 20 hs. No hay guardia técnica ni atención de urgencias."
            }
        ],
        "faq": [
            {
                "q": "¿El concentrador reemplaza al tubo de oxígeno?",
                "a": "Para el uso diario en casa, en muchas indicaciones sí: produce oxígeno mientras está enchufado, sin recargas. Si corresponde en tu caso y si conviene sumar un tubo de respaldo lo define tu médico."
            },
            {
                "q": "¿Qué pasa con el concentrador si se corta la luz?",
                "a": "Deja de funcionar, porque depende de la electricidad. Hablá con tu médico sobre si necesitás un tubo de respaldo. Ante una emergencia hay que llamar al servicio de emergencias: INSER SALUD no atiende urgencias."
            },
            {
                "q": "¿Cuánto dura un tubo de oxígeno?",
                "a": "Depende del tamaño del tubo y del flujo indicado. Una mochila de oxígeno portátil rinde entre 1 y 3 horas según el flujo."
            },
            {
                "q": "¿Se puede viajar con oxígeno?",
                "a": "Con un concentrador portátil con batería y la autorización de tu médico, sí. Los portátiles de nuestro catálogo son aptos para vuelos; las aerolíneas suelen pedir aviso previo y batería suficiente, así que consultá los requisitos de la tuya antes de viajar."
            },
            {
                "q": "¿Conviene alquilar o comprar el concentrador?",
                "a": "Depende de cuánto tiempo lo vas a usar y de si tu cobertura lo va a proveer. En Córdoba Capital y alrededores hay alquiler y venta; el alquiler se cotiza por WhatsApp. Al resto del país vendemos con envío."
            }
        ],
        "related": [
            {
                "label": "Alquiler de concentrador de oxígeno en Córdoba",
                "href": "/alquiler-concentrador-oxigeno-cordoba"
            },
            {
                "label": "Oxígeno a domicilio en Córdoba",
                "href": "/oxigeno-a-domicilio-cordoba"
            },
            {
                "label": "Comprar concentrador de oxígeno",
                "href": "/comprar-concentrador-oxigeno-argentina"
            },
            {
                "label": "Concentradores de oxígeno portátiles",
                "href": "/comprar-concentrador-oxigeno-portatil-argentina"
            },
            {
                "label": "Reintegro por obra social o prepaga",
                "href": "/reintegro-obra-social-cpap-oxigeno"
            }
        ]
    },
];

// FAQ compartida: reintegro por obra social (trabajamos particular, NO facturacion
// directa a la obra social). Se agrega a TODAS las landings (React + prerender la ven).
const FAQ_OBRA_SOCIAL = {
    q: '¿Trabajan con obras sociales o prepagas?',
    a: 'Trabajamos de forma particular y te ayudamos con el reintegro: te entregamos presupuesto formal y factura oficial para que gestiones el reembolso ante tu obra social o prepaga. Muchas coberturas reintegran total o parcialmente los equipos con pedido médico.',
};
// FAQ compartida: financiacion Banco Galicia (flyer jul 2026).
const FAQ_CUOTAS = {
    q: '¿Se puede pagar en cuotas?',
    a: 'Sí. Con Banco Galicia tenés cuotas fijas en todos los equipos: 3 cuotas (+17%), 6 cuotas (+29%) o 9 cuotas (+44%), con el recargo ya incluido en la cuota y sujeto a condiciones del banco. Hay una excepción: el concentrador estacionario Yuwell 7F-5B de 5 litros tiene una oferta puntual de 6 cuotas SIN interés de $195.000 y envío sin cargo a todo el país, hasta agotar stock; las 6 cuotas sin interés son solo de ese equipo. Por la oferta vigente, el CPAP BMC G2S y el AutoCPAP BMC G2S con humidificador también se envían sin cargo a todo el país. Además aceptamos efectivo, transferencia y tarjeta.',
};
for (const p of localPages) if (!p.guia) p.faq.push(FAQ_OBRA_SOCIAL, FAQ_CUOTAS);

export const getLocalPageBySlug = (slug) => localPages.find((p) => p.slug === slug);

export default localPages;
