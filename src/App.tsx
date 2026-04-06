import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Play, Pause, Youtube, Music, ChevronDown, ExternalLink, X, FileText, ArrowUp, Twitter, Facebook, Share2, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './assets/branding/logo.svg?react';

gsap.registerPlugin(ScrollTrigger);

interface Song {
  id: number;
  title: string;
  duration: string;
  color: string;
  image: string;
  illustration: string;
  youtubeUrl: string;
  audioUrl: string;
  lyrics: string;
}

const ALBUM_DATA: Song[] = [
  {
    id: 1,
    title: "Guerrero MechaMariachi",
    duration: "3:16",
    color: "#1a1a2e",
    image: "https://samuraidejalisco.netlify.app/covers/c1.webp",
    illustration: "https://samuraidejalisco.netlify.app/fondos/c1.webp",
    youtubeUrl: "https://youtu.be/CsK8zv0wdA0",
    audioUrl: "https://samuraidejalisco.netlify.app/audio/c1.mp3",
    lyrics: "¡Soy el rayo en la llanura! \n ¡Soy el grito de libertad! \n Cabalgo en mi armadura, \n buscando la verdad. \n Renegado por las leyes, \n de un imperio de traición, \n no me asustan esos reyes, \n ¡tengo fuego en el corazón!\n ¡El horizonte se incendia al pasar! \n ¡Mi alma de acero no sabe llorar! \n ¡Siente la fuerza... ¡Viene el Titán! \n ¡Bajo mis alas... se rendirán!\n ¡VUELA, SAMURAI DE JALISCO! \n ¡EN TU MECHA DE ACERO Y CANCIÓN! \n A LA VELOCIDAD DEL TRUENO, \n CON TODA TU PASIÓN. \n ¡HASTA EL SOL DE ORIENTE! \n ¡DUEÑO DE LA ETERNIDAD! \n ¡EL MUNDO ENTERO SIENTE TU GRITO DE LIBERTAD!\n El Shogun marca el destino, \n con su sombra de maldad. \n Pero yo abro mi camino, hacia la inmensidad. \n Con mi puño de obsidiana, \n y mi espada de cristal, \n venceré por la mañana, \n ¡en un vuelo celestial! \n ¡VUELA, SAMURAI DE JALISCO! \n ¡EN TU MECHA DE ACERO Y CANCIÓN! \n A LA VELOCIDAD DEL TRUENO, \n CON TODA TU PASIÓN. \n ¡MUERE, NARCO SHOGUN! \n ¡MI VOZ ES TU FINAL! \n ¡EL SAMURAI DE JALISCO VENCE A TODO EL MAL!"
  },
  {
    id: 2,
    title: "El Despertar del Rayo",
    duration: "3:53",
    color: "#16213e",
    image: "https://samuraidejalisco.netlify.app/covers/c2.webp",
    illustration: "https://samuraidejalisco.netlify.app/fondos/c2.webp",
    youtubeUrl: "https://youtu.be/Z8zJBVq9BBo",
    audioUrl: "https://samuraidejalisco.netlify.app/audio/c2.mp3", 
    lyrics: "Nació del fuego, del llanto y la sal, \n un niño huérfano con sed de final. \n Con ramas de agave empezó su lección, \n mientras el odio encendía su unión. \n Cuidando el nido de quien lo salvó, el Samurai su destino forjó.\n \n ¡Suda el pasado! \n ¡Quema el recuerdo! \n ¡Ya no eres niño!\n ¡YA NO ERES SIERVO! \n \n ¡ES EL FILO DEL RENCOR EN TU MIRADA! \n ¡EL SAMURAI QUE NACIÓ DE LA NADA! \n ENTRENANDO CADA DÍA, \n CON UNA SOLA MISIÓN. \n ¡CON EL OJO DEL JAGUAR EN LA BATALLA, \n VA BUSCANDO AL SHOGUN QUE NO SE CALLA! \n ¡VENGANZA EN EL CORAZÓN! \n \n Pasaron los años, la fuerza creció, \n el Mecha de acero su cuerpo cubrió. \n Golpe tras golpe, de noche y de luz, \n aprendiendo a cargar con su propia cruz. \n Ya no hay madera, ya no hay temor, \n solo la espera del Tren del Horror. \n \n Juró por su madre, juró por su fe, \n que aquel que lo hirió no se queda de pie. \n El plan está listo, la meta es el tren, ¡el rayo de Jalisco ya viene por cien! \n \n ¡ES EL FILO DEL RENCOR EN TU MIRADA! \n ¡EL SAMURAI QUE NACIÓ DE LA NADA! \n ENTRENANDO CADA DÍA, \n CON UNA SOLA MISIÓN. \n ¡CON EL OJO DEL JAGUAR EN LA BATALLA, \n VA BUSCANDO AL SHOGUN QUE NO SE CALLA! \n ¡VENGANZA EN EL CORAZÓN! \n ¡POR MI FAMILIA! \n ¡POR MI DESTINO! \n ¡VENGANZA!"
  },
  {
    id: 3,
    title: "El Nido de las Cenizas",
    duration: "4:53",
    color: "#0f3460",
    image: "https://samuraidejalisco.netlify.app/covers/c3.webp",
    illustration: "https://samuraidejalisco.netlify.app/fondos/c3.webp",
    youtubeUrl: "https://youtu.be/GY5VSxlxuRc",
    audioUrl: "https://samuraidejalisco.netlify.app/audio/c3.mp3",
    lyrics: "El camino se alarga bajo el frío del ayer, \n vuelvo al sitio sagrado que me vio nacer. \n Cierro los ojos y escucho el estruendo, \n el miedo de un niño que sigue viviendo. \n Llegaron los hombres del Narco Shogun, \n robando mi vida bajo el cielo azul. \n Ardió mi destino en aquella matanza, \n el fuego borró cualquier esperanza.Se llevaron a mi mamita, a mi papito, a mi abuelita,mi perrito, mi gatito y hasta mi pajarito... \n Me dejaron tirado, con el alma bendita, \n sangrando en la tierra que hoy me resucita. \n ¡AY, MI FIEL COMPAÑERO! \n ¡DAME UN ABRAZO DE LUZ! \n YA NO CARGO YO SOLO \n EL PESO DE ESTA CRUZ. \n EN TU MIRADA DE PATO \n VEO EL ALMA QUE PERDÍ, \n POR TI ESTOY DE REGRESO, \n ¡POR TI ESTOY OTRA VEZ AQUÍ! \n Desperté entre juncos, en el río del amor, \n donde una colonia calmó mi dolor. \n Tú me cuidaste con tanto cariño, \n le diste un hogar a este pobre niño. \n Pero hoy los recuerdos se vuelven acero, \n ya no soy la víctima, ¡soy el guerrero! \n ¡AY, MI FIEL COMPAÑERO! \n ¡DAME UN ABRAZO DE LUZ! \n YA NO CARGO YO SOLO \n EL PESO DE ESTA CRUZ. \n VAMOS AL TREN DEL TIRANO, \n VAMOS A HACERLO CAER, \n ¡EL SAMURAI DE JALISCO \n NADA TIENE QUE PERDER! \n Por los que ya no están... por ti, pequeña. \n"
  },
  {
    id: 4,
    title: "El Manso Tren",
    duration: "2:21",
    color: "#1b1b2f",
    image: "https://samuraidejalisco.netlify.app/covers/c4.webp",
    illustration: "https://samuraidejalisco.netlify.app/fondos/c4.webp",
    youtubeUrl: "https://youtube.com/watch?v=dQw4w9WgXcQ",
    audioUrl: "https://samuraidejalisco.netlify.app/audio/c4.mp3",
    lyrics: "¡Atención, caballeros de la perdición! \n Aquí llega el secreto de nuestra adicción. \n El tren ya descargó la blanca bendición, \n la harina de los sueños, nuestra religión. \n ¿Quieren saber qué llevan los pasteles? \n ¿Por qué nos ponen dulces y tan crueles? \n No es receta de abuela, ni de santidad, \n es la química pura de la impunidad. \n ¡Mezcla bien! ¡Bate ya! \n ¡Que el Shogun lo probará! \n ¡AZÚCAR DE NEÓN Y ESENCIA DE TRAICIÓN! \n ¡BRILLO DE CRISTAL PARA EL CORAZÓN! \n HARINA DE AGAVE QUE TE HACE VOLAR, \n ¡CON POLVO DE ESTRELLAS PARA NO DESCANSAR! \n SON LOS PASTELITOS DE SODOMA Y CAMORRA, \n ¡LA CARGA DEL TREN QUE NEVER SE BORRA! \n Dicen las malas lenguas, en voz muy bajita, \n que el Shogun compensa lo que le falta... ¡ahorita! \n Con cien vagones de acero cruzando la heredad, \n su orgullo es inmenso, pero es pura falsedad. \n Porque el largo del tren, por ley de la gravedad...¡Es inversamente proporcional a su virilidad! \n \n Lleva pizca de envidia y rímel de seda, \n ¡extracto de cactus que la mente enreda! \n Es el combustible de nuestras espadas, \n lo que nos mantiene siempre bien armadas. \n ¡AZÚCAR DE NEÓN Y ESENCIA DE TRAICIÓN! \n ¡BRILLO DE CRISTAL PARA EL CORAZÓN! \n HARINA DE AGAVE QUE TE HACE VOLAR, \n ¡CON POLVO DE ESTRELLAS PARA NO DESCANSAR! \n SON LOS PASTELITOS DE SODOMA Y CAMORRA, \n ¡LA CARGA DEL TREN QUE NUNCA SE BORRA! \n Mucho tren... poca máquina. \n ¡Y a bailar se ha dicho! \n"
  },
  {
    id: 5,
    title: "Asalto al tren del brillo",
    duration: "5:33",
    color: "#121212",
    image: "https://samuraidejalisco.netlify.app/covers/c5.webp",
    illustration: "https://samuraidejalisco.netlify.app/fondos/c5.webp",
    youtubeUrl: "https://youtu.be/zy8DPAbDZkA",
    audioUrl: "https://samuraidejalisco.netlify.app/audio/c5.mp3",
    lyrics: "Ruge el hierro por la vía, cruza el llano de metal, \n es el Tren de la Alegría con su carga criminal. \n El Shogun cuida su harina y su brillo de mujer, \n pero el rayo de Jalisco hoy los viene a detener. \n ¡Se escucha un trueno en el cielo, una sombra se acercó! \n ¡Es el Mecha-Mariachi que del sol descendió! \n \n ¡Freno seco en la pendiente! \n ¡Vapor blanco en el ambiente! \n ¡El acero va a chocar! \n ¡La leyenda va a empezar! \n ¡ASALTO AL TREN DEL DESTINO! \n ¡EL SAMURAI YA LLEGÓ! \n ENTRE EL POLVO Y EL CAMINO \n EL BOTÍN RECLAMÓ. \n ¡VUELA EL BRILLO POR EL AIRE! \n ¡EL MAQUILLAJE EXPLOTÓ! \n ¡Y EL ORGULLO DEL TIRANO \n EN EL DESIERTO QUEDÓ! \n Saltan las puertas de acero, vuela el polvo de hornear, \n una nube de alegría que comienza a despertar. \n Geishas tiran sus abanicos, los chihuahuas van atrás, \n pero el Mecha con sus alas no se detendrá jamás. \n Carga el charro los baúles, el tesoro ya es de él, \n ¡mientras deja tras de sí puro rastro de oropel! \n \n ¡ASALTO AL TREN DEL DESTINO! \n ¡EL SAMURAI YA LLEGÓ! \n ENTRE EL POLVO Y EL CAMINO \n EL BOTÍN RECLAMÓ. \n ¡NADIE FRENA ESTE RELÁMPAGO! \n ¡NADIE FRENA ESTA PASIÓN! \n ¡HA QUEDADO SIN SUS PASTELITOS \n EL MALDITO DEL SHOGUN! \n ¡JALISCO! \n ¡ACERO! \n ¡VICTORIA!"
  },
  {
    id: 6,
    title: "Polvos de Hornear y una venganza satánica",
    duration: "4:20",
    color: "#121212",
    image: "https://samuraidejalisco.netlify.app/covers/c6.webp",
    illustration: "https://samuraidejalisco.netlify.app/fondos/c6.webp",
    youtubeUrl: "https://youtu.be/-uHXQRBWIGg",
    audioUrl: "https://samuraidejalisco.netlify.app/audio/c6.mp3",
    lyrics: "Huele a pólvora y a miedo en el trono de maldad, \n el Shogun masca su rabia en la densa oscuridad. \n El Tren de la Alegría en la sierra se detuvo, \n el Samurai de Jalisco su cargamento sostuvo. \n Robó el polvo de hornear, la harina del dulce pastel, \n y el brillo de mis damas, su maquillaje y oropel. \n ¡Dejó mi reino a oscuras, sin su dosis de ilusión, \n y hoy clamo por su sangre en esta lúgubre canción! \n \n Sin el polvo... solo hay muerte. \n Sin el brillo... no hay honor. \n ¡Que las geishas y los perros \n huelan pronto su terror! \n ¡MALDITO SEA EL RENEGADO! \n ¡MALDITO SU CORAZÓN! \n ROBÓ MIS PASTELITOS \n Y MI CARGA DE AMBICIÓN. \n PERO NO QUIERO SU MUERTE, \n ¡QUIERO VERLO DE RODILLAS! \n ¡QUÍTENLE AL ORNITORRINCO, \n Y ARRANQUEN SUS PESADILLAS! \n \n \n Mis geishas asesinas, con la cara bien lavada, \n buscan rastro del proscrito con la daga bien afilada. \n Y mi guardia de chihuahuas, fieras de puro rencor, \n van aullando por la harina en un trance de pavor. \n Traigan al bicho con vida, ruge el jefe criminal, \n que vea a su mascota en mi jaula de cristal. \n ¡Que me ruegue, que me llore, que se rompa su valor, \n antes de que mi katana lo despache del dolor! \n ¡MALDITO SEA EL RENEGADO! \n ¡MALDITO SU CORAZÓN! \n ROBÓ MIS PASTELITOS \n Y MI CARGA DE AMBICIÓN. \n ¡TENDRÉ AL ORNITORRINCO! \n ¡MI TROFEO DE MALDAD! \n ¡Y AL SAMURAI DE JALISCO \n LO AHOGARÉ EN SU SOLEDAD! \n \n ¡Primero el pato... después el garrapato!"
  },
  {
    id: 7,
    title: "Carmín Blitzkrieg",
    duration: "4:55",
    color: "#121212",
    image: "https://samuraidejalisco.netlify.app/covers/c7.webp",
    illustration: "https://samuraidejalisco.netlify.app/fondos/c7.webp",
    youtubeUrl: "https://youtu.be/ewp3kSkbbcs",
    audioUrl: "https://samuraidejalisco.netlify.app/audio/c7.mp3",
    lyrics: "¡Relámpago de seda! ¡Trueno de metal! \n El Shogun ha mandado su juicio final. \n No hubo advertencia, no hubo señal, \n ¡Sodoma y Camorra en un asalto fatal! \n Mil geishas de acero saltan del cielo, \n ¡quemando la paz, rompiendo el consuelo! \n ¡Abanicos que cortan! \n ¡Katanas que brillan! \n ¡Los perros del odio \n ya no se arrodillan! \n ¡Cien mil chihuahuas sedientos de horror, \n ladrando el decreto de nuestro señor! \n ¡BLITZKRIEG DE ACERO! \n ¡TORMENTA EN EL RÍO! \n ¡EL SAMURAI SIENTE \n EL PULSO DEL FRÍO! \n NO HAY DÓNDE ESCONDERSE, \n NO HAY DÓNDE ESCAPAR, \n ¡EL MUNDO DE AGAVE \n EMPIEZA A SANGRAR! \n \n El charro pelea, el Mecha respondió, \n pero el mar de geishas lo rodeó. \n Cuchillas de plata, polvo de hornear, \n nubes de ceguera para no luchar. \n Siente las garras, siente el tirón, \n ¡se llevan al pato de su corazón! \n ¡BLITZKRIEG DE ACERO! \n ¡TORMENTA EN EL RÍO! \n ¡EL SAMURAI SIENTE \n EL PULSO DEL FRÍO! \n LO TIENEN ATADO, \n SIN FUERZA Y SIN FE, \n ¡EL REINO DEL SHOGUN \n SE QUEDA DE PIE! \n ¡SÁLVALO! ¡SÁLVALO!"
  },
  {
    id: 8,
    title: "Apisonadora Machine Shogun",
    duration: "4:47",
    color: "#121212",
    image: "https://samuraidejalisco.netlify.app/covers/c8.webp",
    illustration: "https://samuraidejalisco.netlify.app/fondos/c8.webp",
    youtubeUrl: "https://youtu.be/mA0utV7XLYM",
    audioUrl: "https://samuraidejalisco.netlify.app/audio/c8.mp3",
    lyrics: "Vienen las sombras... con olor a carmín, \n pasos de seda... marcando el fin. \n No hubo gritos, solo el crujir \n de la colonia... que vi morir. \n Geishas de acero, perros de sal, \n el paraíso... se vuelve un zarzal. \n Luché con rabia, luché con honor, \n pero el abismo... fue mi señor. \n Veo a mi amiga, en manos del mal, \n su pico brilla... bajo el metal. \n ¡Me quitan el alma, me quitan la fe! \n \n ¡MALDITO EL DÍA QUE EL CIELO SE ABRIÓ! \n ¡MALDITA LA MANO QUE NOS SEPARÓ! \n MI PECHO ES CENIZA, \n MI MUNDO ES DOLOR, \n ¡EL SAMURAI CAE \n BAJO EL OPRESOR! \n \n Maniatado en el lodo, viendo el rastro final, \n el carruaje se aleja... en un vuelo triunfal. \n Un captor se acerca, mi propia espada en su mano, \n la justicia ha muerto... el mundo es en vano. \n Siento el acero... frío y profundo... \n buscando el centro... de mi roto mundo... \n ¡MI CORAZÓN!"
  },
  {
    id: 9,
    title: "El Show de Sodoma y Camorra",
    duration: "2:53",
    color: "#121212",
    image: "https://samuraidejalisco.netlify.app/covers/c9.webp",
    illustration: "https://samuraidejalisco.netlify.app/fondos/c9.webp",
    youtubeUrl: "https://youtu.be/Lv5E7XVdwzo",
    audioUrl: "https://samuraidejalisco.netlify.app/audio/c9.mp3",
    lyrics: "Bienvenidos todos a Sodoma y Camorra, \n donde el honor se pierde y la piedad se borra. \n Bajo luces de neón y nubes de harina, \n celebro mi victoria, mi gloria divina. \n En el centro del salón, en su jaula de oro, \n tiembla el ornitorrinco, nuestro gran tesoro. \n Ya no tiene dueño, ya no tiene hogar, \n ¡hoy es el juguete que vamos a quebrar! \n ¡Miren sus patitas! ¡Miren su nariz! \n ¡En esta ciudad nadie es feliz! \n \n \n ¡DANCEN, GEISHAS, CON SU RÍMEL DE MUERTE! \n ¡BÚRLENSE DEL BICHO Y DE SU MALA SUERTE! \n ¡QUE EL ABANICO CORTE LA ESPERANZA, \n EN ESTA MALDITA Y CRUEL MATANZA! \n ¡SODOMA Y CAMORRA SE RÍE DEL DOLOR, \n PORQUE YA NO QUEDA NADA DEL VALOR! \n \n Las geishas giran en un torbellino, \n le soplan el polvo de olor mortecino. \n Se pintan los labios con sangre y rencor... \n ...mientras el cautivo suspira pavor. \n Tu charro es ceniza, le dicen al oído, \n tu Samurai de Jalisco ha fallecido. \n \n ¡DANCEN, GEISHAS, CON SU RÍMEL DE MUERTE! \n ¡BÚRLENSE DEL BICHO Y DE SU MALA SUERTE! \n ¡QUE EL GRITO SE PIERDA EN EL VINO Y EL GAS, \n PORQUE TU DUEÑO NO VUELVE JAMÁS! \n Sodoma y Camorra... \n Donde el brillo mata... \n \n ¡Que empiece el segundo acto!"
  },
  {
    id: 10,
    title: "El Rayo No Sabe Morir",
    duration: "3:00",
    color: "#121212",
    image: "https://samuraidejalisco.netlify.app/covers/c10.webp",
    illustration: "https://samuraidejalisco.netlify.app/fondos/c10.webp",
    youtubeUrl: "https://youtu.be/1e9Tb9jX76g",
    audioUrl: "https://samuraidejalisco.netlify.app/audio/c10.mp3",
    lyrics: "El acero no quiso... morder mi raíz, \n dejó solo un rastro... de sombra y matiz. \n La suerte es un asco... que sabe a metal, \n y el pecho me arde... en un rito mortal. \n \n ¡Maldito sea el fuego que cierra mi herida! \n ¡Maldita la furia que me dio la vida! \n \n Ya no hay mamita... ya no hay hogar, \n solo cenizas... en el paladar. \n El Shogun se ríe... pensando que morí, \n pero el rayo de acero... se queda aquí. \n ¡MIRA MI ROSTRO, CIELO DE AGAVE! \n ¡LA HORA DEL JUICIO... NADIE LA SABE! \n AÚN TENGO AL MECHA... AÚN TENGO EL PODER, \n ¡EL NARCO SHOGUN... HOY VA A PERDER! \n POR MI ORNITORRINCO... POR TODO MI MAL, \n ¡EL LLANO SERÁ... UN CAMPO DE SAL! \n \n No habrá piedad... \n Solo acero."
  },
  {
    id: 11,
    title: "AVE SHOGUN",
    duration: "3:04",
    color: "#121212",
    image: "https://samuraidejalisco.netlify.app/covers/c11.webp",
    illustration: "https://samuraidejalisco.netlify.app/fondos/c11.webp",
    youtubeUrl: "https://youtu.be/Ec90gCkCXNQ",
    audioUrl: "https://samuraidejalisco.netlify.app/audio/c11.mp3",
    lyrics: "Bajo el sol de obsidiana, camina el señor, \n dueño del rayo, del polvo y el dolor. \n Sodoma se inclina, Camorra es su altar, \n mil ojos de acero lo ven desfilar. \n No hay ley en la tierra, no hay cielo ni fe, \n que no se arrodille a la sombra de su pie. \n ¡Que suene el metal!  \n ¡Que calle el rival!  \n ¡El César de Agave reclama su lugar! \n ¡LOOR AL TIRANO, REY DEL CRISTAL! \n ¡TU NOMBRE ES LA GLORIA DEL REINO MORTAL! \n TU MANO ES DE HIERRO, TU ALMA ES DE SAL, \n ¡SODOMA Y CAMORRA TE RINDE EL FINAL! \n ¡QUE TIEMBLE EL JALISCO, que MUERA EL HONOR, \n ANTE EL PASO IMPERIAL DE NUESTRO SEÑOR! \n Él nos dio el brillo, él nos dio el gas... \n quien no lo siga, no vuelve jamás. \n ¡LOOR AL TIRANO, REY DEL CRISTAL! \n ¡TU NOMBRE ES LA GLORIA DEL REINO MORTAL! \n TU MANO ES DE HIERRO, TU ALMA ES DE SAL, \n ¡SODOMA Y CAMORRA TE RINDE EL FINAL! \n Sodoma... Camorra... Shogun."
  },
  {
    id: 12,
    title: "El Rayo sobre Sodoma",
    duration: "4:53",
    color: "#121212",
    image: "https://samuraidejalisco.netlify.app/covers/c12.webp",
    illustration: "https://samuraidejalisco.netlify.app/fondos/c12.webp",
    youtubeUrl: "https://youtu.be/4RjmnnoWB2Y",
    audioUrl: "https://samuraidejalisco.netlify.app/audio/c12.mp3",
    lyrics: "El cielo de neón se rompe en mil pedazos, \n el Samurai de Jalisco ya no acepta retrasos. \n Desde el Mecha-Mariachi lanza fuego de agave, \n ¡que el miedo en Sodoma por fin se desclave! \n Huyen las geishas, los ninjas y el chihuahua, \n el Rayo los quema con su lluvia de fragua. \n ¡Es el juicio de acero, la hora final, \n limpiando la tierra de todo este mal! \n \n ¡Dos titanes de metal se miran a la cara! \n ¡El Mecha-Shogun su deshonra prepara! \n ¡Katanas gigantes chocando en el viento! \n ¡ES EL FILO QUE BUSCA LA REDENCIÓN! ¡ES EL TRUENO QUE GRITA EN EL CORAZÓN! ¡EL RAYO DE JALISCO NO TIENE RIVAAAAAAAAL! ¡Sentenciando al Shogun a su fosa mortal! \n Chispas de cromo, aceite y rencor, \n un duelo de dioses bajo un sol de horror. \n El Mecha-Mariachi no cede un segundo, \n quiere borrar este vicio del mundo. \n Con un tajo de luz que desgarra la noche, \n decapita al coloso sin un solo reproche. \n ¡Cae la cabeza del Mecha-Shogun, \n mientras Sodoma se vuelve un común! \n \n ¡El cobarde escapa entre los escombros! \n ¡Llevando el pecado sobre sus hombros! \n ¡El Rayo no deja que huya la rata! \n ¡ES EL FILO QUE BUSCA LA REDENCIÓN! ¡ES EL TRUENO QUE GRITA EN EL CORAZÓN! ¡EL RAYO DE JALISCO NO TIENE RIVAAAAAAAAL! ¡Sentenciando al Shogun a su fosa mortal! \n \n \n El Rayo se lanza, del cielo eyectado, \n como un ángel de madera, con odio blindado. \n El Shogun suplica, temblando de miedo, \n pero el Samurai ya no tiene un enredo. \n ¡CLAVA SU ACERO EN EL PECHO DEL MAL! \n ¡Sintiendo el latido de un fin visceral! \n ¡El Narco ha muerto, pero el fuego no para, \n la sed de justicia su rostro le aclara! \n ¡ES EL FILO QUE BUSCA LA REDENCIÓN! ¡ES EL TRUENO QUE GRITA EN EL CORAZÓN! ¡EL RAYO DE JALISCO NO TIENE RIVAAAAAAAAL! ¡Sentenciando al Shogun a su fosa mortal! \n Mira al cuartel... donde el pico aún llora, \n la venganza es sudor que su piel atesora. \n A toda velocidad, entre llamas de gloria, \n ¡va a borrar de la tierra tan sucia memoria!"
  },
  {
    id: 13,
    title: "Samurai de Jalisco",
    duration: "4:40",
    color: "#121212",
    image: "https://samuraidejalisco.netlify.app/covers/c13.webp",
    illustration: "https://samuraidejalisco.netlify.app/fondos/c13.webp",
    youtubeUrl: "https://youtu.be/RhBs0V23TqQ",
    audioUrl: "https://samuraidejalisco.netlify.app/audio/c13.mp3",
    lyrics: "Con su sombrero de ala ancha y su katana al costado \n llegó el Samurai de Jalisco, de negro y muy bien bordado. \n Buscaba al Narco Shogun, un tirano sin piedad \n que le robó lo que amaba, su más dulce propiedad. \n No era oro, ni era plata, ni un terreno en el rincón \n era su fiel ornitorrinco, el dueño de su corazón. \n ¡Ay, ay, ay! Samurai del Mariachi \n entre balas y katanas va sembrando su huarachi. \n Contra el Narco Shogun, la batalla comenzó \n por el amor de su mascota, todo el cuartel incendió. \n Infiltró la fortaleza, el cuartel del gran malvado \n con un requinto de acero, dejó a todos degollados. \n Ni los ninjas ni los sicarios pudieron detener su mano \n limpió la mansión de sangre, como un rayo mexicano. \n Entró a la celda de seda, vio al pico de pato brillar \n “Vámonos, mi ornitorrinco, hoy te vuelvo a rescatar”. \n \n Frente al altar del destino, bajo la luna de oriente \n se juraron amor eterno, ante toda la poca gente. \n Él con su traje de charro, ella con velo y con pico \n un matrimonio bizarro, pero el amor es muy rico. \n Ya no hay Shogun que los separe, ni deuda que los detenga \n ¡Que vivan los nuevos novios, y que la fiesta se venga!"
  }
];

const PLAYLIST_URL = "https://youtube.com/playlist?list=PLnQqOzEJ-v2V61_KxE4PAvlx1q5rkqLav&si=yORWmk9C8lxlYh5F";
const ALBUM_URL = "https://www.youtube.com/playlist?list=PLnQqOzEJ-v2V61_KxE4PAvlx1q5rkqLav";
const SONGS_URL = "https://www.youtube.com/playlist?list=PLnQqOzEJ-v2V61_KxE4PAvlx1q5rkqLav";
const LABEL_URL = "https://www.youtube.com/@TransurfeanRecords";

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [playingId, setPlayingId] = useState<number | null>(null);
  const [lyricsSong, setLyricsSong] = useState<Song | null>(null);
  const [progress, setProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Parallax effects for each section
    const sections = gsap.utils.toArray<HTMLElement>('.song-section');
    sections.forEach((section) => {
      const bg = section.querySelector('.parallax-bg');
      const content = section.querySelector('.section-content');
      const illustration = section.querySelector('.illustration-container');

      gsap.fromTo(bg, 
        { y: '-20%' },
        {
          y: '20%',
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );

      gsap.fromTo(content,
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      if (illustration) {
        gsap.fromTo(illustration,
          { scale: 0.8, rotate: -5, opacity: 0 },
          {
            scale: 1,
            rotate: 0,
            opacity: 1,
            duration: 1.5,
            ease: 'elastic.out(1, 0.5)',
            scrollTrigger: {
              trigger: section,
              start: 'top 60%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    });

    // Back to top visibility
    ScrollTrigger.create({
      start: 'top -20%',
      onUpdate: (self) => {
        setShowBackToTop(self.direction === 1 && self.progress > 0.1);
      },
      onToggle: (self) => {
        setShowBackToTop(self.isActive);
      }
    });

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      if (playingId !== null) {
        const song = ALBUM_DATA.find(s => s.id === playingId);
        if (song && audioRef.current.src !== song.audioUrl) {
          audioRef.current.src = song.audioUrl;
        }
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [playingId]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p);
    }
  };

  const handleEnded = () => {
    setPlayingId(null);
    setProgress(0);
  };

  const togglePlay = (id: number) => {
    if (playingId === id) {
      setPlayingId(null);
    } else {
      setPlayingId(id);
      setProgress(0);
    }
  };

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    }
  };

  return (
    <div ref={containerRef} className="relative overflow-hidden">
      <audio 
        ref={audioRef} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center bg-[#0a0a0a]/40 backdrop-blur-xl border-b border-white/5">
        <div className="text-2xl font-display font-bold tracking-tighter text-white"><Logo width={150} height={45}/></div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest text-white/80">
          <a href={ALBUM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Album</a>
          <a href={SONGS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Songs</a>
          <a href={LABEL_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
            Label <ExternalLink size={14} />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden relative z-[110] p-2 text-white"
        >
          <div className="w-6 h-5 flex flex-col justify-between items-end">
            <motion.span 
              animate={isMobileMenuOpen ? { rotate: 45, y: 8, width: "100%" } : { rotate: 0, y: 0, width: "100%" }}
              className="w-full h-0.5 bg-white rounded-full origin-right transition-all"
            />
            <motion.span 
              animate={isMobileMenuOpen ? { opacity: 0, x: 20 } : { opacity: 1, x: 0 }}
              className="w-2/3 h-0.5 bg-white rounded-full transition-all"
            />
            <motion.span 
              animate={isMobileMenuOpen ? { rotate: -45, y: -8, width: "100%" } : { rotate: 0, y: 0, width: "100%" }}
              className="w-full h-0.5 bg-white rounded-full origin-right transition-all"
            />
          </div>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100] bg-[#0a0a0a] flex flex-col items-center justify-center p-12"
          >
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-8 right-8 p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
            >
              <X size={24} />
            </button>
            <div className="flex flex-col gap-8 text-center">
              {[
                { label: "Album", href: ALBUM_URL, external: true },
                { label: "Songs", href: SONGS_URL, external: true },
                { label: "Label", href: LABEL_URL, external: true }
              ].map((item, i) => (
                <motion.a
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="group relative text-4xl font-display font-black tracking-tighter text-white/40 hover:text-white transition-colors"
                >
                  <span className="relative z-10">{item.label}</span>
                  <motion.span 
                    className="absolute -bottom-2 left-0 w-0 h-1 bg-white group-hover:w-full transition-all duration-500"
                  />
                  <motion.span 
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    className="absolute inset-0 bg-white/5 -z-10 scale-y-150 scale-x-110 opacity-0 group-hover:opacity-100 transition-all rounded-xl"
                  />
                </motion.a>
              ))}
            </div>

            <div className="mt-20 flex gap-6 text-white/30">
              {/* <Twitter size={24} />
              <Facebook size={24} /> */}
              <Youtube size={24} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://samuraidejalisco.netlify.app/fondos/cover.webp" 
            alt="Background" 
            className="w-full h-full object-cover opacity-40 parallax-bg"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0a]/50 to-[#0a0a0a]" />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.03, y: -10 }}
            transition={{ 
              initial: { duration: 1.2, ease: "easeOut" },
              whileHover: { type: "spring", stiffness: 400, damping: 25 }
            }}
            className="mb-8 relative group cursor-pointer"
          >
            <div className="absolute -inset-4 bg-white/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <img 
              src="https://samuraidejalisco.netlify.app/covers/cover.webp" 
              alt="Album Cover" 
              className="w-64 h-64 md:w-96 md:h-96 object-cover rounded-2xl shadow-2xl relative z-10 border border-white/10 group-hover:border-white/30 transition-colors duration-500"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-6xl md:text-9xl font-display font-black mb-6 tracking-tighter"
          >
            <Logo className="w-full h-auto max-w-[600px] max-h-[180px]"/>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <a 
              href={PLAYLIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white text-black rounded-full font-bold flex items-center gap-2 hover:bg-white/90 transition-colors"
            >
              <Youtube size={20} /> Full Album
            </a>
            <a 
              href={LABEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-full font-bold border border-white/20 hover:bg-white/20 transition-colors"
            >
              Transurfean Records
            </a>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      {/* Song Sections */}
      <div id="songs">
        {ALBUM_DATA.map((song, index) => (
          <section 
            key={song.id} 
            className="song-section flex items-center justify-center px-6 md:px-20"
          >
            {/* Parallax Background */}
            <div className="absolute inset-0 z-0 overflow-hidden">
              <img 
                src={song.image} 
                alt={song.title} 
                className="w-full h-full object-cover opacity-20 parallax-bg scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent" />
            </div>

            <div className="relative z-10 w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Content Column */}
              <div className={`section-content ${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}>
                <span className="text-white/40 font-mono tracking-widest uppercase mb-4 block">Track 0{song.id}</span>
                <h2 className="text-4xl md:text-8xl font-display font-black mb-8 tracking-tighter leading-none">
                  {song.title}
                </h2>

                <div className="flex flex-col gap-8">
                  {/* Player UI */}
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-3xl max-w-md">
                    <div className="flex items-center gap-6 mb-6">
                      <button 
                        onClick={() => togglePlay(song.id)}
                        className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform"
                      >
                        {playingId === song.id ? <Pause fill="currentColor" /> : <Play fill="currentColor" className="ml-1" />}
                      </button>
                      <div>
                        <div className="font-bold text-xl">{song.title}</div>
                        <div className="text-white/50 text-sm">Samurai de Jalisco • {song.duration}</div>
                      </div>
                    </div>
                    <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: playingId === song.id ? `${progress}%` : "0%" }}
                        transition={{ duration: 0.1, ease: "linear" }}
                        className="h-full bg-white"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4">
                    <button 
                      onClick={() => setLyricsSong(song)}
                      className="p-4 bg-white text-black rounded-2xl hover:bg-white/90 transition-colors flex items-center gap-2 font-bold"
                    >
                      <FileText size={20} /> View Lyrics
                    </button>
                    <a 
                      href={song.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 bg-white/10 rounded-2xl hover:bg-white/20 transition-colors flex items-center gap-2 font-medium"
                    >
                      <Youtube size={20} /> Watch Video
                    </a>
                    <a 
                      href={PLAYLIST_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 bg-white/10 rounded-2xl hover:bg-white/20 transition-colors flex items-center gap-2 font-medium"
                    >
                      <Music size={20} /> Full Album
                    </a>
                  </div>

                  {/* Social Sharing */}
                  <div className="flex items-center gap-4 pt-2 border-t border-white/5">
                    <span className="text-xs font-mono uppercase tracking-widest text-white/30">Share Track</span>
                    <div className="flex gap-2">
                      <a 
                        href={`https://twitter.com/intent/tweet?text=Check out ${song.title} from Samurai de Jalisco!&url=${encodeURIComponent(song.youtubeUrl)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 hover:text-[#1DA1F2] transition-all"
                        title="Share on X"
                      >
                        <Twitter size={18} />
                      </a>
                      <a 
                        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(song.youtubeUrl)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 hover:text-[#4267B2] transition-all"
                        title="Share on Facebook"
                      >
                        <Facebook size={18} />
                      </a>
                      <button 
                        onClick={(e) => {
                          navigator.clipboard.writeText(song.youtubeUrl);
                          const btn = e.currentTarget;
                          const originalContent = btn.innerHTML;
                          btn.innerHTML = '<span class="text-[10px] font-bold">COPIED</span>';
                          setTimeout(() => {
                            btn.innerHTML = originalContent;
                          }, 2000);
                        }}
                        className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all"
                        title="Copy Link"
                      >
                        <Share2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Illustration Column */}
              <div className={`illustration-container flex justify-center ${index % 2 === 0 ? 'lg:justify-end lg:order-2' : 'lg:justify-start lg:order-1'}`}>
                <div className="relative">
                  <div className="absolute -inset-10 bg-white/5 blur-3xl rounded-full animate-pulse" />
                  <img 
                    src={song.illustration} 
                    alt="Song Illustration" 
                    className="w-64 h-64 md:w-[450px] md:h-[450px] object-cover rounded-3xl shadow-2xl relative z-10 border border-white/10 rotate-3 hover:rotate-0 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Small floating animation elements */}
                  <motion.div 
                    animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-6 -right-6 z-20 w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 flex items-center justify-center"
                  >
                    <Music className="text-white/50" />
                  </motion.div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Lyrics Overlay */}
      <AnimatePresence>
        {lyricsSong && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 md:p-12"
          >
            <div 
              className="absolute inset-0 bg-black/60 backdrop-blur-2xl"
              onClick={() => setLyricsSong(null)}
            />
            <motion.div 
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              className="relative w-full max-w-2xl bg-white/5 border border-white/10 rounded-[40px] p-8 md:p-12 overflow-hidden"
            >
              <button 
                onClick={() => setLyricsSong(null)}
                className="absolute top-8 right-8 p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
              >
                <X size={24} />
              </button>
              
              <div className="mb-8">
                <span className="text-white/40 font-mono tracking-widest uppercase block mb-2">Lyrics</span>
                <h3 className="text-4xl md:text-6xl font-display font-black tracking-tighter">{lyricsSong.title}</h3>
              </div>

              <div className="max-h-[50vh] overflow-y-auto pr-4 custom-scrollbar">
                <p className="text-xl md:text-2xl leading-relaxed text-white/80 whitespace-pre-line font-medium">
                  {lyricsSong.lyrics}
                </p>
              </div>

              <div className="mt-12 flex items-center gap-4">
                <img 
                  src={lyricsSong.illustration} 
                  alt="Small cover" 
                  className="w-16 h-16 object-cover rounded-xl border border-white/10"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="font-bold">Samurai de Jalisco</div>
                  <div className="text-white/40 text-sm">Released 2026</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 p-4 bg-white text-black rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-transform flex items-center justify-center group"
          >
            <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="py-20 px-6 text-center border-t border-white/5">
        <div className="text-4xl font-display font-black mb-8 opacity-20">Samurai de Jalisco</div>
        <div className="flex justify-center gap-8 mb-12 hidden">
          <a href="#" className="hover:text-white/50 transition-colors">Instagram</a>
          <a href="#" className="hover:text-white/50 transition-colors">Twitter</a>
          <a href="#" className="hover:text-white/50 transition-colors">Spotify</a>
          <a href="#" className="hover:text-white/50 transition-colors">Apple Music</a>
        </div>
        <p className="text-white/30 text-sm">© 2026 Transurfean Records</p>
      </footer>
    </div>
  );
}
