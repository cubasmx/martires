// Fuente única de verdad para los datos de los museos.
// Editar aquí y se refleja en toda la página.
// verificar: true => el dato sale con marca "por confirmar" en el sitio.

export type Museo = {
  slug: string;
  nombre: string;
  santo: string;
  santoCompleto: string;
  ciudad: string;
  estado: string;
  region: string;
  resumen: string;
  historia: string[];
  direccion: string;
  horario: string;
  entrada: string;
  telefono?: string;
  mapasUrl?: string;
  color: string;
  verificar: string[]; // campos que falta confirmar con el museo
};

export const museos: Museo[] = [
  {
    slug: 'totatiche',
    nombre: 'Museo de San Cristóbal Magallanes',
    santo: 'San Cristóbal Magallanes',
    santoCompleto: 'San Cristóbal Magallanes Jara',
    ciudad: 'Totatiche',
    estado: 'Jalisco',
    region: 'Norte de Jalisco',
    resumen:
      'En el pueblo donde fue párroco y donde descansan sus restos, el museo recorre la vida del sacerdote que murió perdonando a sus verdugos.',
    historia: [
      'Cristóbal Magallanes Jara nació el 30 de julio de 1869 en San Agustín, comunidad del municipio de Totatiche, en el norte de Jalisco. Se ordenó sacerdote en 1899 y años después fue nombrado párroco de su tierra.',
      'Al cerrarse el seminario de Guadalajara durante la persecución, fundó en Totatiche un seminario auxiliar para que los futuros sacerdotes no quedaran sin formación. Durante la Cristiada (1926–1929) se mantuvo en su parroquia, atendiendo a su gente y predicando la reconciliación por encima de la violencia.',
      'En mayo de 1927 fue detenido y llevado a Colotlán, donde fue fusilado el 25 de mayo junto con su vicario, el padre Agustín Caloca. Según los relatos de quienes lo acompañaron, antes de morir perdonó a sus ejecutores y les dio la absolución. Fue canonizado por San Juan Pablo II el 21 de mayo de 2000.',
      'El museo conserva objetos personales, libros y documentos que reconstruyen su ministerio y el contexto de la Cristiada en el norte de Jalisco.',
    ],
    direccion: 'Hidalgo 32, Centro, 46170 Totatiche, Jalisco',
    horario: 'Jueves a martes, 10:00 a 16:00 h',
    entrada: 'Entrada libre',
    color: '#8a4b2a',
    verificar: ['Teléfono', 'Horario en temporada de fiestas'],
  },
  {
    slug: 'sahuayo',
    nombre: 'Museo de Joselito',
    santo: 'San José Sánchez del Río',
    santoCompleto: 'San José Sánchez del Río (Joselito)',
    ciudad: 'Sahuayo',
    estado: 'Michoacán',
    region: 'Ciénega de Chapala',
    resumen:
      'En su tierra natal, el museo cuenta la historia del niño de 14 años que gritó «¡Viva Cristo Rey!» frente al pelotón de fusilamiento.',
    historia: [
      'José Sánchez del Río nació en Sahuayo el 28 de marzo de 1918. Cuando estalló el conflicto cristero, en 1926, era un adolescente que seguía de cerca la persecución en su región, la Ciénega de Chapala.',
      'En 1928, con catorce años, se unió a las fuerzas cristeras contra la voluntad de sus padres. Fue capturado y, al negarse a renegar de su fe, torturado durante varios días antes de ser fusilado el 10 de febrero de 1928.',
      'Antes de morir escribió cartas a su madre pidiéndole que no se afligiera. Fue beatificado en Guadalajara el 20 de noviembre de 2005 y canonizado por el papa Francisco el 16 de octubre de 2016.',
      'El museo, en su ciudad natal, reúne fotografías, cartas y objetos personales, y conserva la memoria de la Sahuayo de los años veinte y del paso de la Cristiada por la Ciénega de Chapala.',
    ],
    direccion: 'Hidalgo 125, Col. Centro, Sahuayo, Michoacán',
    horario: 'Por confirmar con el museo',
    entrada: 'Entrada libre',
    color: '#7d1f24',
    verificar: ['Horario regular', 'Teléfono', 'Días de cierre'],
  },
  {
    slug: 'guadalajara',
    nombre: 'Museo de los Mártires Mexicanos',
    santo: 'Santos y beatos mártires mexicanos',
    santoCompleto: 'Museo Diocesano de los Santos y Beatos Mártires Mexicanos',
    ciudad: 'Guadalajara',
    estado: 'Jalisco',
    region: 'Zona Metropolitana de Guadalajara',
    resumen:
      'El museo diocesano que reúne el testimonio de conjunto de los santos y beatos mártires mexicanos: fotografías, ornamentos, objetos de época y reliquias.',
    historia: [
      'Este es el museo de conjunto de la red: no cuenta a un solo mártir, sino la historia de la persecución religiosa en México y la vida de los santos y beatos que dieron su vida, en su mayoría durante la Cristiada (1926–1929).',
      'Sus salas conservan fotografías originales, ornamentos litúrgicos, objetos de época y reliquias, además de materiales de los procesos de beatificación y canonización.',
      'Funciona como marco de la red: quien visita Totatiche o Sahuayo encuentra aquí la cronología y el contexto amplio que explica cómo aquellos casos locales llegaron a los altares. Se ubica junto al Santuario de los Mártires Mexicanos, en el cerro del Tesoro, en Tlaquepaque.',
    ],
    direccion: 'Av. del Tesoro, Santuario de los Mártires Mexicanos, 44840 Tlaquepaque, Jalisco',
    horario: 'Por confirmar con el museo',
    entrada: 'Por confirmar',
    color: '#3c3a44',
    verificar: ['Horario regular', 'Teléfono', 'Costo de entrada'],
  },
];

export const sitio = {
  nombre: 'Red de Museos de los Mártires Mexicanos',
  dominio: 'martiresmexicanos.com',
  descripcion:
    'Tres museos, una memoria. La red que conserva la historia y el legado de los mártires mexicanos en Totatiche, Sahuayo y Guadalajara.',
};
