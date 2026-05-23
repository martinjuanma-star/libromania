// LibroMania — Base de preguntas
// Dificultad 1-10 | lang: "es" | "en" | "both"

const QUESTIONS = [

  // ═══════════════════════════════════════
  // MUNDO 1 — Completar el título (Fácil)
  // ═══════════════════════════════════════
  { id:1, world:1, book:"Cien años de soledad", author:"García Márquez", lang:"es", diff:1,
    q:"Completá el título: 'Cien ___ de soledad'",
    opts:["años","días","siglos","meses"], correct:0 },

  { id:2, world:1, book:"Rayuela", author:"Cortázar", lang:"es", diff:1,
    q:"¿Cuál es el título completo de la novela de Cortázar donde se juega con el orden de los capítulos?",
    opts:["Rayuela","La Maga","El Tablero","Hopscotch"], correct:0 },

  { id:3, world:1, book:"Fahrenheit 451", author:"Ray Bradbury", lang:"es", diff:1,
    q:"Fahrenheit 451 es la temperatura a la que arde el ___",
    opts:["papel","madera","plástico","metal"], correct:0 },

  { id:4, world:1, book:"Demian", author:"Hermann Hesse", lang:"es", diff:1,
    q:"'Demian' fue escrita por:",
    opts:["Hermann Hesse","Thomas Mann","Franz Kafka","Stefan Zweig"], correct:0 },

  { id:5, world:1, book:"Tokio Blues", author:"Murakami", lang:"es", diff:1,
    q:"Completá: 'Tokio ___' de Haruki Murakami",
    opts:["Blues","Nights","Dreams","Rain"], correct:0 },

  { id:6, world:1, book:"La Naranja Mecánica", author:"Anthony Burgess", lang:"es", diff:1,
    q:"'La Naranja Mecánica' fue escrita por:",
    opts:["Anthony Burgess","George Orwell","Aldous Huxley","Ray Bradbury"], correct:0 },

  { id:7, world:1, book:"Madame Bovary", author:"Flaubert", lang:"es", diff:1,
    q:"¿De qué país es Gustave Flaubert, autor de 'Madame Bovary'?",
    opts:["Francia","Inglaterra","Alemania","Bélgica"], correct:0 },

  { id:8, world:1, book:"101 American English Idioms", lang:"en", diff:1,
    q:"Complete the idiom: 'It's raining ___ and ___'",
    opts:["cats and dogs","fish and chips","salt and pepper","bread and butter"], correct:0 },

  { id:9, world:1, book:"Twelfth Night", author:"Shakespeare", lang:"en", diff:1,
    q:"'Twelfth Night' was written by:",
    opts:["William Shakespeare","Christopher Marlowe","Ben Jonson","John Milton"], correct:0 },

  { id:10, world:1, book:"1Q84", author:"Murakami", lang:"es", diff:1,
    q:"Completá el título: '___84' de Haruki Murakami",
    opts:["1Q","1A","IQ","1K"], correct:0 },

  { id:11, world:1, book:"Dime quién soy", author:"Julia Navarro", lang:"es", diff:1,
    q:"'Dime quién soy' es una novela de:",
    opts:["Julia Navarro","Isabel Allende","Almudena Grandes","Rosa Montero"], correct:0 },

  { id:12, world:1, book:"La dependienta", author:"Sayaka Murata", lang:"es", diff:1,
    q:"'La dependienta' es una novela de origen:",
    opts:["Japonés","Coreano","Chino","Vietnamita"], correct:0 },

  { id:13, world:1, book:"Dos chicas de Shanghai", author:"Lisa See", lang:"es", diff:1,
    q:"'Dos chicas de Shanghai' fue escrita por:",
    opts:["Lisa See","Amy Tan","Anchee Min","Xinran"], correct:0 },

  { id:14, world:1, book:"La Casa de los Espíritus", author:"Isabel Allende", lang:"es", diff:1,
    q:"Completá: 'La Casa de los ___' de Isabel Allende",
    opts:["Espíritus","Secretos","Sueños","Muertos"], correct:0 },

  { id:15, world:1, book:"OUT", author:"Natsuo Kirino", lang:"es", diff:1,
    q:"'OUT' es una novela de crimen escrita por una autora:",
    opts:["Japonesa","Coreana","China","Tailandesa"], correct:0 },

  { id:16, world:1, book:"El caso Alaska Sanders", author:"Joël Dicker", lang:"es", diff:1,
    q:"Joël Dicker, autor de 'El caso Alaska Sanders', es de:",
    opts:["Suiza","Francia","Bélgica","Canadá"], correct:0 },

  { id:17, world:1, book:"Hamnet", author:"Maggie O'Farrell", lang:"en", diff:1,
    q:"'Hamnet' by Maggie O'Farrell is about the son of which famous writer?",
    opts:["William Shakespeare","John Milton","Christopher Marlowe","Ben Jonson"], correct:0 },

  { id:18, world:1, book:"Un Caballero en Moscú", author:"Amor Towles", lang:"es", diff:1,
    q:"'Un Caballero en Moscú' transcurre principalmente en:",
    opts:["Un hotel","Una prisión","Una mansión","Un tren"], correct:0 },

  { id:19, world:1, book:"Kama-sutra", lang:"es", diff:1,
    q:"El Kama Sutra original fue escrito por:",
    opts:["Vatsyayana","Chanakya","Kalidasa","Ashoka"], correct:0 },

  { id:20, world:1, book:"The Origins of the Second World War", author:"A.J.P. Taylor", lang:"en", diff:1,
    q:"'The Origins of the Second World War' was published in:",
    opts:["1961","1945","1955","1970"], correct:0 },

  // ═══════════════════════════════════════
  // MUNDO 2 — Autor y origen
  // ═══════════════════════════════════════
  { id:21, world:2, book:"Cien años de soledad", author:"García Márquez", lang:"es", diff:2,
    q:"¿En qué ciudad imaginaria transcurre 'Cien años de soledad'?",
    opts:["Macondo","Comala","Santa María","Yoknapatawpha"], correct:0 },

  { id:22, world:2, book:"Rayuela", author:"Cortázar", lang:"es", diff:2,
    q:"En 'Rayuela', ¿en qué dos ciudades transcurre la historia?",
    opts:["París y Buenos Aires","Madrid y Montevideo","París y Roma","Nueva York y Buenos Aires"], correct:0 },

  { id:23, world:2, book:"La Naranja Mecánica", author:"Burgess", lang:"es", diff:2,
    q:"¿Cómo se llama el lenguaje inventado que usa Alex en 'La Naranja Mecánica'?",
    opts:["Nadsat","Newspeak","Slang","Cockney"], correct:0 },

  { id:24, world:2, book:"Madame Bovary", author:"Flaubert", lang:"es", diff:2,
    q:"¿Cuál es el nombre completo de Madame Bovary?",
    opts:["Emma Bovary","Anna Bovary","Marie Bovary","Claire Bovary"], correct:0 },

  { id:25, world:2, book:"Demian", author:"Hesse", lang:"es", diff:2,
    q:"En 'Demian', ¿cómo se llama el protagonista narrador?",
    opts:["Emil Sinclair","Max Demian","Franz Kromer","Pistorius"], correct:0 },

  { id:26, world:2, book:"Fahrenheit 451", author:"Bradbury", lang:"es", diff:2,
    q:"En 'Fahrenheit 451', ¿cuál es el trabajo de Guy Montag?",
    opts:["Bombero (quema libros)","Policía","Bibliotecario","Soldado"], correct:0 },

  { id:27, world:2, book:"1Q84", author:"Murakami", lang:"es", diff:2,
    q:"En '1Q84', ¿cuántas lunas tiene el cielo del mundo alternativo?",
    opts:["Dos","Una","Tres","Ninguna"], correct:0 },

  { id:28, world:2, book:"Tokio Blues", author:"Murakami", lang:"es", diff:2,
    q:"En 'Tokio Blues', ¿cómo se llama la chica de la que Watanabe está enamorado desde joven?",
    opts:["Naoko","Midori","Reiko","Hatsumi"], correct:0 },

  { id:29, world:2, book:"Los hombres que no amaban a las mujeres", author:"Larsson", lang:"es", diff:2,
    q:"¿Cómo se llama la protagonista hacker de la saga Millennium?",
    opts:["Lisbeth Salander","Erika Berger","Harriet Vanger","Annika Giannini"], correct:0 },

  { id:30, world:2, book:"La Casa de los Espíritus", author:"Allende", lang:"es", diff:2,
    q:"En 'La Casa de los Espíritus', ¿qué don sobrenatural tiene Clara?",
    opts:["Clarividencia y telekinesis","Invisibilidad","Curar enfermos","Hablar con animales"], correct:0 },

  { id:31, world:2, book:"La Ciudad y los Perros", author:"Vargas Llosa", lang:"es", diff:2,
    q:"'La Ciudad y los Perros' transcurre en un colegio militar de:",
    opts:["Lima, Perú","Bogotá, Colombia","Santiago, Chile","Buenos Aires, Argentina"], correct:0 },

  { id:32, world:2, book:"El juego del ángel", author:"Ruiz Zafón", lang:"es", diff:2,
    q:"'El juego del ángel' transcurre principalmente en:",
    opts:["Barcelona","Madrid","Sevilla","Valencia"], correct:0 },

  { id:33, world:2, book:"Dos chicas de Shanghai", author:"Lisa See", lang:"es", diff:2,
    q:"En 'Dos chicas de Shanghai', ¿cuáles son los nombres de las dos hermanas protagonistas?",
    opts:["Pearl y May","Ling y Mei","Jade y Lotus","Anna y Lily"], correct:0 },

  { id:34, world:2, book:"Dime quién soy", author:"Julia Navarro", lang:"es", diff:2,
    q:"La protagonista de 'Dime quién soy' se llama:",
    opts:["Amelia Garayoa","Clara Romero","Isabel Díaz","María Santos"], correct:0 },

  { id:35, world:2, book:"101 American English Idioms", lang:"en", diff:2,
    q:"What does the idiom 'break a leg' mean?",
    opts:["Good luck","Be careful","Run away","Work hard"], correct:0 },

  { id:36, world:2, book:"Un Caballero en Moscú", author:"Towles", lang:"es", diff:2,
    q:"En 'Un Caballero en Moscú', ¿cómo se llama el hotel donde el Conde Rostov vive confinado?",
    opts:["Metropol","Astoria","National","Savoy"], correct:0 },

  { id:37, world:2, book:"Kama-sutra", lang:"es", diff:2,
    q:"El Kama Sutra está dividido en cuántas partes o libros principales:",
    opts:["7","3","5","10"], correct:0 },

  { id:38, world:2, book:"The Origins of the Second World War", author:"A.J.P. Taylor", lang:"en", diff:2,
    q:"Taylor's controversial thesis was that Hitler was primarily an ___, not a planner",
    opts:["opportunist","idealist","strategist","visionary"], correct:0 },

  { id:39, world:2, book:"Hamnet", author:"O'Farrell", lang:"en", diff:2,
    q:"In 'Hamnet', what disease kills the young boy?",
    opts:["The plague (Black Death)","Smallpox","Typhus","Malaria"], correct:0 },

  { id:40, world:2, book:"OUT", author:"Natsuo Kirino", lang:"es", diff:2,
    q:"En 'OUT', las protagonistas trabajan en:",
    opts:["Una fábrica de comida nocturna","Una tienda de conveniencia","Una fábrica de ropa","Un hospital"], correct:0 },

  // ═══════════════════════════════════════
  // MUNDO 3 — Personajes y relaciones
  // ═══════════════════════════════════════
  { id:41, world:3, book:"Cien años de soledad", author:"García Márquez", lang:"es", diff:3,
    q:"¿Cuántos José Arcadio Buendía hay aproximadamente en 'Cien años de soledad'?",
    opts:["Muchos, el nombre se repite por generaciones","Solo uno","Dos","Tres exactos"], correct:0 },

  { id:42, world:3, book:"Rayuela", author:"Cortázar", lang:"es", diff:3,
    q:"En 'Rayuela', ¿cómo se llama la mujer misteriosa a quien Oliveira busca?",
    opts:["La Maga","Gekrepten","Lucía","Mireille"], correct:0 },

  { id:43, world:3, book:"1Q84", author:"Murakami", lang:"es", diff:3,
    q:"En '1Q84', ¿cuáles son los nombres de los dos protagonistas principales?",
    opts:["Aomame y Tengo","Midori y Watanabe","Naoko y Kizuki","Miu y Sumire"], correct:0 },

  { id:44, world:3, book:"Los hombres que no amaban a las mujeres", author:"Larsson", lang:"es", diff:3,
    q:"Mikael Blomkvist trabaja para la revista:",
    opts:["Millennium","Nordic","Salander","Vanger"], correct:0 },

  { id:45, world:3, book:"La Casa de los Espíritus", author:"Allende", lang:"es", diff:3,
    q:"El patriarca de la familia en 'La Casa de los Espíritus' se llama:",
    opts:["Esteban Trueba","Esteban García","Pedro Tercero","Severo del Valle"], correct:0 },

  { id:46, world:3, book:"Madame Bovary", author:"Flaubert", lang:"es", diff:3,
    q:"Emma Bovary tiene amoríos con dos hombres: Rodolphe y:",
    opts:["Léon","Charles","Justin","Lheureux"], correct:0 },

  { id:47, world:3, book:"Demian", author:"Hesse", lang:"es", diff:3,
    q:"El dios que Max Demian le revela a Sinclair, mezcla de bien y mal, se llama:",
    opts:["Abraxas","Lucifer","Mitra","Hermes"], correct:0 },

  { id:48, world:3, book:"El juego del ángel", author:"Ruiz Zafón", lang:"es", diff:3,
    q:"En 'El juego del ángel', el protagonista escritor se llama:",
    opts:["David Martín","Daniel Sempere","Fermín Romero","Julián Carax"], correct:0 },

  { id:49, world:3, book:"Tokio Blues", author:"Murakami", lang:"es", diff:3,
    q:"En 'Tokio Blues', ¿cómo se llama la chica vital y directa que también se enamora de Watanabe?",
    opts:["Midori","Naoko","Reiko","Hatsumi"], correct:0 },

  { id:50, world:3, book:"Delirio", author:"Laura Restrepo", lang:"es", diff:3,
    q:"En 'Delirio', ¿cómo se llama el marido que intenta descifrar la locura de Agustina?",
    opts:["Aguilar","Carlos","Pacho","Midas McAlister"], correct:0 },

  { id:51, world:3, book:"La dependienta", author:"Murata", lang:"es", diff:3,
    q:"Keiko, la protagonista de 'La dependienta', lleva ___ años trabajando en el konbini al inicio de la novela",
    opts:["18","5","10","25"], correct:0 },

  { id:52, world:3, book:"La Masai Blanca", author:"Hofmann", lang:"es", diff:3,
    q:"En 'La Masai Blanca', ¿cómo se llama el guerrero masai del que Corinne se enamora?",
    opts:["Lketinga","Masai","Samburu","Narok"], correct:0 },

  { id:53, world:3, book:"Twelfth Night", author:"Shakespeare", lang:"en", diff:3,
    q:"In 'Twelfth Night', what name does Viola use when she disguises herself as a man?",
    opts:["Cesario","Sebastian","Orsino","Malvolio"], correct:0 },

  { id:54, world:3, book:"Un Caballero en Moscú", author:"Towles", lang:"es", diff:3,
    q:"En 'Un Caballero en Moscú', ¿cómo se llama la niña que el Conde conoce y que cambia su vida?",
    opts:["Sofía","Nina","Nastya","Irina"], correct:0 },

  { id:55, world:3, book:"Dime quién soy", author:"Julia Navarro", lang:"es", diff:3,
    q:"La novela 'Dime quién soy' abarca desde la Guerra Civil Española hasta:",
    opts:["El siglo XXI","La Segunda Guerra Mundial","La Guerra Fría","Los años 70"], correct:0 },

  { id:56, world:3, book:"El caso Alaska Sanders", author:"Dicker", lang:"es", diff:3,
    q:"En el universo de Dicker, ¿quién es Marcus Goldman?",
    opts:["Un escritor que investiga crímenes","Un detective","Un fiscal","Un periodista"], correct:0 },

  { id:57, world:3, book:"Kama-sutra", lang:"es", diff:3,
    q:"Según el Kama Sutra, ¿cuántos tipos de abrazos (alingana) se describen?",
    opts:["4","7","3","8"], correct:0 },

  { id:58, world:3, book:"The Origins of the Second World War", author:"Taylor", lang:"en", diff:3,
    q:"According to Taylor, the Versailles Treaty was a major cause of WWII because it:",
    opts:["Created resentment in Germany without destroying its power","Was too harsh economically","Was ignored by all parties","Did not create the League of Nations"], correct:0 },

  { id:59, world:3, book:"La Ciudad y los Perros", author:"Vargas Llosa", lang:"es", diff:3,
    q:"En 'La Ciudad y los Perros', ¿cómo se llama el personaje apodado 'el Poeta'?",
    opts:["Alberto Fernández","Ricardo Arana","Jaguar","El Esclavo"], correct:0 },

  { id:60, world:3, book:"Hamnet", author:"O'Farrell", lang:"en", diff:3,
    q:"In 'Hamnet', who is the mother of the boy — the wife of Shakespeare (unnamed in the novel)?",
    opts:["Agnes (Anne Hathaway)","Mary Arden","Joan Shakespeare","Susanna Hall"], correct:0 },

  // ═══════════════════════════════════════
  // MUNDO 4 — Tramas y giros
  // ═══════════════════════════════════════
  { id:61, world:4, book:"Cien años de soledad", author:"García Márquez", lang:"es", diff:4,
    q:"¿Cómo termina la estirpe de los Buendía al final de 'Cien años de soledad'?",
    opts:["Extinguida, el último es devorado por hormigas","Triunfante y poderosa","Dispersada por el mundo","Transformada en mariposas"], correct:0 },

  { id:62, world:4, book:"Fahrenheit 451", author:"Bradbury", lang:"es", diff:4,
    q:"Al final de 'Fahrenheit 451', Montag se une a un grupo de personas que:",
    opts:["Memorizan libros enteros","Esconden libros en sus casas","Imprimen libros clandestinamente","Queman los archivos del gobierno"], correct:0 },

  { id:63, world:4, book:"La Naranja Mecánica", author:"Burgess", lang:"es", diff:4,
    q:"¿Cómo se llama la técnica de condicionamiento a la que someten a Alex en 'La Naranja Mecánica'?",
    opts:["Técnica Ludovico","Técnica Pavlov","Programa Alfa","Método Burgess"], correct:0 },

  { id:64, world:4, book:"Madame Bovary", author:"Flaubert", lang:"es", diff:4,
    q:"¿Cómo muere Emma Bovary?",
    opts:["Se envenena con arsénico","Se ahoga en el río","Muere de tisis","Se dispara"], correct:0 },

  { id:65, world:4, book:"Tokio Blues", author:"Murakami", lang:"es", diff:4,
    q:"¿Cuál es el destino de Naoko en 'Tokio Blues'?",
    opts:["Se suicida en el bosque","Desaparece sin dejar rastro","Viaja al extranjero","Se casa con otro"], correct:0 },

  { id:66, world:4, book:"1Q84", author:"Murakami", lang:"es", diff:4,
    q:"En '1Q84', ¿qué une profundamente a Aomame y Tengo desde la infancia?",
    opts:["Un momento en que se tomaron la mano siendo niños","Vivieron en el mismo edificio","Son hermanos sin saberlo","Comparten el mismo sueño recurrente"], correct:0 },

  { id:67, world:4, book:"Los hombres que no amaban a las mujeres", author:"Larsson", lang:"es", diff:4,
    q:"La familia Vanger contrata a Blomkvist para investigar la desaparición de:",
    opts:["Harriet Vanger","Anita Vanger","Cecilia Vanger","Salander"], correct:0 },

  { id:68, world:4, book:"OUT", author:"Natsuo Kirino", lang:"es", diff:4,
    q:"En 'OUT', las mujeres desmembran el cadáver del marido de Yayoi para:",
    opts:["Deshacerse del cuerpo y ganar dinero","Vengarse del sistema","Encubrir a Yayoi sin más","Chantajear a la policía"], correct:0 },

  { id:69, world:4, book:"La dependienta", author:"Murata", lang:"es", diff:4,
    q:"El gran dilema de Keiko en 'La dependienta' es que la sociedad la presiona a:",
    opts:["Casarse y dejar el trabajo","Ser gerente del konbini","Tener hijos y mudarse","Estudiar una carrera"], correct:0 },

  { id:70, world:4, book:"El Clan Inugami", author:"Yokomizo", lang:"es", diff:4,
    q:"'El Clan Inugami' es una novela de misterio donde el detective que resuelve el caso se llama:",
    opts:["Kosuke Kindaichi","Kogoro Mouri","Shunsaku Kudo","Heiji Hattori"], correct:0 },

  { id:71, world:4, book:"Delirio", author:"Restrepo", lang:"es", diff:4,
    q:"En 'Delirio', el detonante de la locura de Agustina está relacionado con:",
    opts:["Un evento traumático familiar y el mundo del narcotráfico","Un accidente de tráfico","Una pérdida amorosa","Una enfermedad genética"], correct:0 },

  { id:72, world:4, book:"Dime quién soy", author:"Julia Navarro", lang:"es", diff:4,
    q:"Amelia Garayoa en 'Dime quién soy' trabaja como:",
    opts:["Espía durante la Segunda Guerra Mundial","Enfermera en la Guerra Civil","Periodista en París","Traductora para el gobierno"], correct:0 },

  { id:73, world:4, book:"Un Caballero en Moscú", author:"Towles", lang:"es", diff:4,
    q:"¿Por qué el Conde Rostov está confinado en el Hotel Metropol?",
    opts:["Por haber escrito un poema revolucionario","Por espionaje","Por matar a un comisario","Por ser aristócrata y negarse a trabajar"], correct:0 },

  { id:74, world:4, book:"Kama-sutra", lang:"es", diff:4,
    q:"Según el Kama Sutra, el amor tiene cuatro componentes principales siendo el Kama uno de ellos. ¿Cuáles son los otros tres grandes objetivos de la vida (Purusharthas)?",
    opts:["Dharma, Artha y Moksha","Yoga, Karma y Dharma","Artha, Yoga y Nirvana","Shakti, Maya y Brahman"], correct:0 },

  { id:75, world:4, book:"Hamnet", author:"O'Farrell", lang:"en", diff:4,
    q:"In 'Hamnet', what is the connection between the boy's death and the play 'Hamlet'?",
    opts:["Shakespeare named Hamlet after his dead son","The play was written before Hamnet's birth","They share no connection in the novel","Hamnet asked his father to write a play about him"], correct:0 },

  { id:76, world:4, book:"La Masai Blanca", author:"Hofmann", lang:"es", diff:4,
    q:"¿En qué país africano transcurre 'La Masai Blanca'?",
    opts:["Kenia","Tanzania","Uganda","Sudáfrica"], correct:0 },

  { id:77, world:4, book:"La Casa de los Espíritus", author:"Allende", lang:"es", diff:4,
    q:"Clara del Valle tiene la costumbre de escribir en sus cuadernos. ¿Para qué sirven al final de la novela?",
    opts:["Para que su nieta reconstruya la historia familiar","Para el testimonio político","Para publicar como libro","Para adivinar el futuro"], correct:0 },

  { id:78, world:4, book:"The Origins of the Second World War", author:"Taylor", lang:"en", diff:4,
    q:"Taylor argued that the Munich Agreement of 1938 was a failure of:",
    opts:["British and French nerve, not a Nazi master plan","German diplomacy","Soviet influence","American isolationism"], correct:0 },

  { id:79, world:4, book:"El caso Alaska Sanders", author:"Dicker", lang:"es", diff:4,
    q:"'El caso Alaska Sanders' retoma personajes de la anterior novela de Dicker, que se llama:",
    opts:["La verdad sobre el caso Harry Quebert","El libro de los Baltimore","El misterio de la habitación 622","El enigma de la habitación 622"], correct:0 },

  { id:80, world:4, book:"Sopa de Miso", author:"Ryu Murakami", lang:"es", diff:4,
    q:"¿Cuál es la nacionalidad del personaje Frank en 'Sopa de Miso'?",
    opts:["Estadounidense","Australiana","Británica","Canadiense"], correct:0 },

  // ═══════════════════════════════════════
  // MUNDO 5 — Temas profundos y simbolismo
  // ═══════════════════════════════════════
  { id:81, world:5, book:"Cien años de soledad", author:"García Márquez", lang:"es", diff:5,
    q:"El tema central de 'Cien años de soledad' puede resumirse como:",
    opts:["La soledad como condena heredada","El amor imposible entre hermanos","El poder corrompe","La magia vs la razón"], correct:0 },

  { id:82, world:5, book:"Rayuela", author:"Cortázar", lang:"es", diff:5,
    q:"La innovación formal de 'Rayuela' consiste en que:",
    opts:["El lector puede elegir el orden en que leer los capítulos","Está escrita al revés","No tiene narrador","Cada capítulo es de un autor diferente"], correct:0 },

  { id:83, world:5, book:"Fahrenheit 451", author:"Bradbury", lang:"es", diff:5,
    q:"En 'Fahrenheit 451', los libros representan:",
    opts:["La memoria colectiva y el pensamiento crítico","El peligro para la sociedad","El placer individual","El pasado que debe olvidarse"], correct:0 },

  { id:84, world:5, book:"La Naranja Mecánica", author:"Burgess", lang:"es", diff:5,
    q:"El título 'La Naranja Mecánica' hace referencia a:",
    opts:["Un ser vivo que parece libre pero está programado mecánicamente","Una fruta podrida","El sistema judicial","La violencia urbana"], correct:0 },

  { id:85, world:5, book:"Demian", author:"Hesse", lang:"es", diff:5,
    q:"En 'Demian', el símbolo del pájaro que rompe el huevo representa:",
    opts:["El nacimiento del yo verdadero destruyendo el mundo familiar","La muerte del inocente","El mal que invade al bien","La locura del protagonista"], correct:0 },

  { id:86, world:5, book:"Los restos del día", author:"Ishiguro", lang:"es", diff:5,
    q:"El mayordomo Stevens en 'Los restos del día' representa:",
    opts:["La dignidad vacía y el sacrificio de la vida personal en nombre del deber","La lealtad como virtud suprema","El conservadurismo inglés","La nostalgia por el Imperio"], correct:0 },

  { id:87, world:5, book:"La dependienta", author:"Murata", lang:"es", diff:5,
    q:"La novela 'La dependienta' critica principalmente:",
    opts:["La presión de la sociedad japonesa sobre la conformidad y el rol de la mujer","La precariedad laboral","El consumismo moderno","La tecnología que aliena"], correct:0 },

  { id:88, world:5, book:"Tokio Blues", author:"Murakami", lang:"es", diff:5,
    q:"El título original en japonés de 'Tokio Blues' es 'Norwegian Wood'. La canción de los Beatles aparece en la novela porque:",
    opts:["La escucha Watanabe cuando recuerda a Naoko","Es la canción favorita de Midori","La toca Naoko en guitarra","Es el himno del sanatorio donde vive Naoko"], correct:0 },

  { id:89, world:5, book:"Kama-sutra", lang:"es", diff:5,
    q:"Más allá de las posiciones físicas, el Kama Sutra dedica gran parte a:",
    opts:["El arte de la seducción, la conversación y la vida en pareja","Rituales religiosos","La medicina ayurvédica","La astrología y el matrimonio"], correct:0 },

  { id:90, world:5, book:"The Origins of the Second World War", author:"Taylor", lang:"en", diff:5,
    q:"Why was Taylor's book so controversial in 1961?",
    opts:["It suggested Hitler was not uniquely evil — he responded to events like other statesmen","It blamed France for the war","It defended the Molotov-Ribbentrop Pact","It praised Chamberlain's strategy"], correct:0 },

  { id:91, world:5, book:"1Q84", author:"Murakami", lang:"es", diff:5,
    q:"El número '1984' en el título '1Q84' es una referencia a la novela de:",
    opts:["George Orwell","Aldous Huxley","Ray Bradbury","Franz Kafka"], correct:0 },

  { id:92, world:5, book:"La Masai Blanca", author:"Hofmann", lang:"es", diff:5,
    q:"El choque cultural central en 'La Masai Blanca' es entre:",
    opts:["La mujer occidental moderna y la tradición masai patriarcal","La riqueza y la pobreza","La fe cristiana y el animismo","El amor físico y el espiritual"], correct:0 },

  { id:93, world:5, book:"Delirio", author:"Restrepo", lang:"es", diff:5,
    q:"En 'Delirio', la locura de Agustina puede interpretarse como un espejo de:",
    opts:["La locura de Colombia en la época del narco","La violencia doméstica","El fracaso del amor romántico","La crisis de identidad femenina"], correct:0 },

  { id:94, world:5, book:"Los libros arden mal", author:"Manuel Rivas", lang:"es", diff:5,
    q:"'Los libros arden mal' está basada en un evento real ocurrido en A Coruña en 1936. ¿Qué fue?",
    opts:["La quema de libros por los franquistas","La destrucción de la biblioteca municipal","El fusilamiento de un bibliotecario","La censura de Rosalía de Castro"], correct:0 },

  { id:95, world:5, book:"Hamnet", author:"O'Farrell", lang:"en", diff:5,
    q:"What is the central theme of 'Hamnet' beyond the historical setting?",
    opts:["A mother's grief and the many forms of love","The injustice of child mortality","Shakespeare's creative genius","Life in Elizabethan England"], correct:0 },

  // ═══════════════════════════════════════
  // MUNDO 6 — Conexiones entre libros
  // ═══════════════════════════════════════
  { id:96, world:6, book:"Murakami", lang:"es", diff:6,
    q:"¿Cuál de estos libros pertenece al mismo universo (la trilogía del Rata) que 'La caza del carnero salvaje'?",
    opts:["Baila, Baila, Baila","Tokio Blues","1Q84","Al sur de la frontera"], correct:0 },

  { id:97, world:6, book:"Cortázar", lang:"es", diff:6,
    q:"'62 Modelo para Armar' de Cortázar está relacionada directamente con un capítulo de:",
    opts:["Rayuela","El libro de Manuel","Bestiario","Final del juego"], correct:0 },

  { id:98, world:6, book:"Lisa See", lang:"es", diff:6,
    q:"Lisa See tiene una saga ambientada en China con varias novelas. ¿Cuál de estas NO es de Lisa See?",
    opts:["Shangai Baby","Dos chicas de Shanghai","La isla de las mujeres del mar","Sueños de felicidad"], correct:0 },

  { id:99, world:6, book:"Larsson", lang:"es", diff:6,
    q:"La saga Millennium de Stieg Larsson tiene ___ novelas escritas por él antes de su muerte",
    opts:["3","2","4","5"], correct:0 },

  { id:100, world:6, book:"Aki Shimazaki", lang:"es", diff:6,
    q:"Aki Shimazaki estructura sus novelas en pentalogías. 'El quinteto de Nagasaki' tiene exactamente:",
    opts:["5 novelas cortas interconectadas","3 novelas","7 relatos","Una novela en 5 partes"], correct:0 },

  { id:101, world:6, book:"Frida Kahlo", lang:"es", diff:6,
    q:"¿Qué tienen en común 'Diego y Frida' (Le Clézio) y 'Mi hermana Frida' (Mujica)?",
    opts:["Ambas hablan de Frida Kahlo desde perspectivas distintas","Son la misma novela traducida","Ambas son autobiografías de Frida","Las dos están ambientadas en París"], correct:0 },

  { id:102, world:6, book:"Japón literario", lang:"es", diff:6,
    q:"¿Cuál de estos autores NO es japonés?",
    opts:["Ryu Murakami (Baila, Baila, Baila)","Haruki Murakami (Tokio Blues)","Sayaka Murata (La dependienta)","Natsuo Kirino (OUT)"], correct:0,
    note:"Truco: Baila Baila Baila es de Haruki, no de Ryu" },

  { id:103, world:6, book:"Shakespeare", lang:"en", diff:6,
    q:"Both 'Twelfth Night' and 'Hamnet' are connected to Shakespeare. Which statement is TRUE?",
    opts:["Hamnet was Shakespeare's real son who died at 11","Twelfth Night was written for Queen Elizabeth's court","Hamnet is a character in Twelfth Night","Shakespeare never wrote tragedies"], correct:0 },

  { id:104, world:6, book:"WWII", lang:"es", diff:6,
    q:"¿Cuál de estos libros de tu biblioteca está ambientado durante la Segunda Guerra Mundial?",
    opts:["Enigma (Robert Harris)","Delirio (Restrepo)","La dependienta (Murata)","El juego del ángel (Ruiz Zafón)"], correct:0 },

  { id:105, world:6, book:"García Márquez", lang:"es", diff:6,
    q:"García Márquez tiene dos libros en esta biblioteca. ¿Cuáles son?",
    opts:["Cien años de soledad y El coronel no tiene quien le escriba","Cien años de soledad y El amor en los tiempos del cólera","El coronel... y Crónica de una muerte anunciada","El otoño del patriarca y Cien años de soledad"], correct:0 },

  // ═══════════════════════════════════════
  // MUNDO 7 — Citas y frases célebres
  // ═══════════════════════════════════════
  { id:106, world:7, book:"Cien años de soledad", author:"García Márquez", lang:"es", diff:7,
    q:"¿Cuál es la frase de apertura de 'Cien años de soledad'?",
    opts:["Muchos años después, frente al pelotón de fusilamiento...","En un lugar de la Mancha...","Llamadme Ismael","Era el mejor de los tiempos"], correct:0 },

  { id:107, world:7, book:"Rayuela", author:"Cortázar", lang:"es", diff:7,
    q:"En 'Rayuela', ¿cuántos capítulos tiene la versión que se puede leer de forma convencional?",
    opts:["56","36","99","147"], correct:0 },

  { id:108, world:7, book:"Madame Bovary", author:"Flaubert", lang:"es", diff:7,
    q:"Flaubert pasó 5 años escribiendo 'Madame Bovary'. ¿En qué año fue publicada?",
    opts:["1857","1865","1848","1872"], correct:0 },

  { id:109, world:7, book:"Fahrenheit 451", author:"Bradbury", lang:"es", diff:7,
    q:"El personaje de Clarisse McClellan en 'Fahrenheit 451' es importante porque:",
    opts:["Le hace a Montag la pregunta '¿eres feliz?' que lo despierta","Es quien le da el primer libro prohibido","Es la jefa de los guardabosques","Es la mujer de su jefe Beatty"], correct:0 },

  { id:110, world:7, book:"101 American English Idioms", lang:"en", diff:7,
    q:"What does 'bite the bullet' mean?",
    opts:["To endure a painful situation stoically","To shoot someone","To eat quickly","To be very brave in battle"], correct:0 },

  { id:111, world:7, book:"Kama-sutra", lang:"es", diff:7,
    q:"Según el Kama Sutra, ¿cuántos tipos de besos (chumbita) se describen?",
    opts:["8","4","6","12"], correct:0 },

  { id:112, world:7, book:"Twelfth Night", author:"Shakespeare", lang:"en", diff:7,
    q:"Complete the famous quote from Twelfth Night: 'Some are born great, some achieve greatness, and some have greatness ___'",
    opts:["thrust upon them","taken from them","given to them","forced upon them"], correct:0 },

  { id:113, world:7, book:"The Origins of the Second World War", author:"Taylor", lang:"en", diff:7,
    q:"Taylor's book caused a major public debate. Which historian most famously attacked his thesis?",
    opts:["Hugh Trevor-Roper","E.H. Carr","Alan Bullock","Hugh Thomas"], correct:0 },

  { id:114, world:7, book:"1Q84", author:"Murakami", lang:"es", diff:7,
    q:"En '1Q84', ¿qué libro dentro del libro escribe Tengo, basado en el relato de Fuka-Eri?",
    opts:["La crisálida de aire","Las ciudades invisibles","El mundo de cristal","Seda y oscuridad"], correct:0 },

  { id:115, world:7, book:"Tokio Blues", author:"Murakami", lang:"es", diff:7,
    q:"'Tokio Blues' fue publicada en Japón en 1987 y se convirtió en un fenómeno. ¿Cuántos ejemplares vendió en las primeras semanas?",
    opts:["Más de 1 millón","100.000","500.000","2 millones en el primer año"], correct:0 },

  // ═══════════════════════════════════════
  // MUNDO 8 — Nivel experto
  // ═══════════════════════════════════════
  { id:116, world:8, book:"Cien años de soledad", author:"García Márquez", lang:"es", diff:8,
    q:"¿Quién traduce el manuscrito de Melquíades al final de 'Cien años de soledad' y descubre que era la historia de los Buendía?",
    opts:["Aureliano Babilonia","Aureliano Segundo","José Arcadio","El Coronel Aureliano Buendía"], correct:0 },

  { id:117, world:8, book:"Rayuela", author:"Cortázar", lang:"es", diff:8,
    q:"En 'Rayuela', los capítulos prescindibles (los 'capítulos del tablero') son los que van desde el número:",
    opts:["57 en adelante","1 al 36","37 al 56","99 al 155"], correct:0 },

  { id:118, world:8, book:"La Naranja Mecánica", author:"Burgess", lang:"es", diff:8,
    q:"La edición original británica de 'La Naranja Mecánica' tiene 21 capítulos. El número 21 es significativo porque:",
    opts:["Es la edad de la madurez humana para Burgess","Es el número del diablo","Son los años de condena de Alex","Es la edad de Alex al final"], correct:0 },

  { id:119, world:8, book:"Los restos del día", author:"Ishiguro", lang:"es", diff:8,
    q:"El dueño de Darlington Hall pasa de ser Lord Darlington a ser un estadounidense llamado:",
    opts:["Mr. Farraday","Mr. Stevens","Lord Benn","Mr. Cardinal"], correct:0 },

  { id:120, world:8, book:"The Origins of the Second World War", author:"Taylor", lang:"en", diff:8,
    q:"Taylor's interpretation of the Anschluss (annexation of Austria in 1938) was that:",
    opts:["It was as much welcomed by Austrians as imposed by Hitler","It was a purely German military operation","Austria resisted heroically","Britain secretly approved it"], correct:0 },

  { id:121, world:8, book:"1Q84", author:"Murakami", lang:"es", diff:8,
    q:"Las 'Little People' en '1Q84' crean una 'crisálida de aire'. ¿Qué función cumple esta crisálida?",
    opts:["Crear una segunda luna y un mundo alternativo","Proteger a Fuka-Eri","Controlar a la secta Sakigake","Conectar los sueños de Aomame y Tengo"], correct:0 },

  { id:122, world:8, book:"Madame Bovary", author:"Flaubert", lang:"es", diff:8,
    q:"Flaubert fue llevado a juicio por 'Madame Bovary' acusado de:",
    opts:["Ofensa a la moral pública y religiosa","Difamación contra médicos","Plagio literario","Incitación al suicidio"], correct:0 },

  { id:123, world:8, book:"Kama-sutra", lang:"es", diff:8,
    q:"El Kama Sutra original fue escrito probablemente entre los siglos:",
    opts:["IV a.C. y IV d.C.","I y III d.C.","VI y VIII d.C.","X y XII d.C."], correct:0 },

  { id:124, world:8, book:"Tokio Blues", author:"Murakami", lang:"es", diff:8,
    q:"El título original japonés de 'Tokio Blues' es 'Norwegian Wood', que en japonés se escribe con caracteres que también pueden leerse como:",
    opts:["Bosque noruego","Madera norte","País frío","Álamo blanco"], correct:0 },

  { id:125, world:8, book:"La Ciudad y los Perros", author:"Vargas Llosa", lang:"es", diff:8,
    q:"Mario Vargas Llosa quemó ejemplares de su propia novela en protesta porque:",
    opts:["No, fue el ejército peruano el que quemó ejemplares al considerarla ofensiva","Estaba insatisfecho con la traducción","El editor hizo cambios sin su permiso","La censura le obligó a destruirlos"], correct:0 },

];

// Preguntas especiales de idioma inglés
const ENGLISH_BONUS = [
  { id:200, world:3, lang:"en", diff:3,
    q:"'The pen is mightier than the ___' — complete the famous idiom",
    opts:["sword","gun","tongue","knife"], correct:0 },
  { id:201, world:3, lang:"en", diff:3,
    q:"What does 'once in a blue moon' mean?",
    opts:["Very rarely","Always at night","When you're lucky","During a full moon"], correct:0 },
  { id:202, world:4, lang:"en", diff:4,
    q:"'Bite off more than you can chew' means:",
    opts:["Take on more than you can handle","Eat too fast","Be greedy with food","Speak with your mouth full"], correct:0 },
  { id:203, world:5, lang:"en", diff:5,
    q:"In English, 'it's not rocket science' means:",
    opts:["It's not complicated","It requires expertise","It's a modern problem","It's beyond understanding"], correct:0 },
];

window.ALL_QUESTIONS = [...QUESTIONS, ...ENGLISH_BONUS];
