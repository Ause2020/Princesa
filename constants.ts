import { Track, SectionContent } from './types';

export const ALBUM_TITLE = "Princesa de Piel Tostada";
export const ALBUM_SUBTITLE = "Un disco sobre la luz que compartimos";

export const TRACKS: Track[] = [
  { id: 1, title: "Tu luz", duration: "3:12", src: "/canciones/Tu luz.mpeg" },
  { id: 2, title: "Arquitectura de dos", duration: "4:20", src: "/canciones/Arquitectura de dos.mpeg" },
  { id: 3, title: "Creo en tí", duration: "4:05", src: "/canciones/Creo en tí.mpeg" },
  { id: 4, title: "Dulce vértigo", duration: "3:30", src: "/canciones/Dulce vértigo.mpeg" },
  { id: 5, title: "Sorpresa 1", duration: "4:15", src: "/canciones/Sorpresa 1.mpeg" },
  { id: 6, title: "Sorpresa 2", duration: "4:20", src: "/canciones/Sorpresa 2.mpeg" },
];

export const NARRATIVE_SECTIONS: SectionContent[] = [
  {
    id: "la-luz",
    title: "La Luz",
    body: [
      "Hay personas que brillan, no por querer ser vistas, sino porque no saben existir de otra manera. Tu luz no deslumbra, acoge. Es esa claridad que entra por la ventana y calienta la madera del suelo.",
      "Es una luz cotidiana, real y humana que transforma todo lo que toca, incluyéndome a mí."
    ],
    alignment: 'center'
  },
  {
    id: "el-hogar",
    title: "El Hogar",
    body: [
      "Juntos hemos aprendido que el hogar no es un sitio, es un ritmo. Es la paz que construimos con buenos hábitos, el cuidado mutuo y ese silencio cómodo que solo existe cuando hay certeza.",
      "Es nuestro refugio. Un espacio contenido y seguro donde el mundo de fuera se detiene y solo importamos nosotros."
    ],
    alignment: 'left'
  },
  {
    id: "elegirnos",
    title: "Elegirnos",
    body: [
      "Lejos de nuestras familias, nos convertimos en la del otro. Somos equipo, compañía y presencia.",
      "No necesitamos grandes gestos para saber que estamos aquí. En cada decisión, en cada obstáculo superado, nos reafirmamos. Nos tenemos. Y eso es suficiente."
    ],
    alignment: 'right'
  },
  {
    id: "lo-que-viene",
    title: "Lo Que Viene",
    body: [
      "Miramos adelante con curiosidad y calma. Anhelamos crecer, atravesar nuevas etapas y ver cómo nuestra familia se expande.",
      "El deseo de ser padres no es una meta, es la continuación natural de este amor. Una espera serena, caminando juntos hacia lo que la vida nos tiene guardado."
    ],
    alignment: 'center'
  }
];