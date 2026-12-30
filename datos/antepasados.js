// Los antepasados más antiguos. Mismos campos que en personas.js.
// Cada grupo dice arriba de qué fuente sale. «probable» = lo da una página o genealogía que no enseña la partida.
(() => {
  const SIN = "No tenemos sus fechas.";
  // firme: la fuente que confirma a esa persona, aunque el grupo sea probable
  // id, nombre, sexo, primer apellido, segundo apellido, pareja, padre, madre, otros datos
  const grupo = (estado, fuente, filas) => FAMILIA.personas.push(...filas.map(([id, nombre, sexo, ap1, ap2, pareja, padre, madre, x = {}]) => ({
    id, nombre, sexo, ap1, vida: "fallecido", base: x.firme ? ["confirmado por documento", x.firme] : [estado, fuente],
    ...(ap2 && { ap2, apellidos: ap1 + " y " + ap2 }), ...(pareja && { pareja }), ...(padre && { padre }), ...(madre && { madre }),
    ...(estado !== "confirmado por documento" && !x.firme && { enlace: "probable" }), ...(!x.nac && !x.def && { notaVida: SIN }), ...x
  })));

  // Bermúdez de Castro y Díez: «Los Díez andaluces», páginas 498 a 500
  grupo("confirmado por documento", "diez", [
    ["jose-bermudez", "José", "h", "Bermúdez de Castro", "Blasco", "dolores-diez", "domingo-bermudez", "rosario-blasco", { nac: { fecha: "1783-03", lugar: "cadiz" }, def: { fecha: "1825" }, boda: { fecha: "1807-02-15", lugar: "cadiz" }, oficio: { texto: "Presidente de la primera Diputación de Cádiz" }, historia: "Lo bautizaron el 11 de marzo de 1783 en la catedral de Cádiz." }],
    ["dolores-diez", "María de los Dolores", "m", "Díez", "Imbrechts", "jose-bermudez", "manuel-diez", "catalina-imbrechts", { nac: { fecha: "1790-08-29", lugar: "cadiz" }, historia: "Hizo testamento en Cádiz en 1878, con 88 años.", estados: { "testamento": ["probable", "bermudez"] } }],
    ["domingo-bermudez", "Domingo", "h", "Bermúdez de Castro", "", "rosario-blasco", "francisco-bermudez", "rosalia-rodriguez", { nac: { fecha: "1744", lugar: "galicia", estado: "probable", fuente: "bermudez" }, boda: { fecha: "1775", lugar: "cadiz" }, historia: "Nació en San Jorge de Buria, en Galicia, y se fue a Cádiz.", estados: { "padres": ["probable", "bermudez"] } }],
    ["rosario-blasco", "María del Rosario", "m", "Blasco", "", "domingo-bermudez", "", "", { def: { fecha: "1801-04-17", lugar: "cadiz", estado: "probable", fuente: "bermudez" } }],
    ["manuel-diez", "Manuel", "h", "Díez", "Catalán", "catalina-imbrechts", "francisco-diez", "ana-catalan", { nac: { fecha: "1736-10-13", lugar: "soria" }, boda: { fecha: "1783-01-03", lugar: "cadiz" }, historia: "Lo bautizaron en Gallinero, un pueblo de Soria. Fue el primero de los Díez que se fue a Cádiz." }],
    ["catalina-imbrechts", "Catalina", "m", "Imbrechts", "Archimbaud", "manuel-diez", "francisco-imbrechts", "gertrudis-archimbaud"],
    ["francisco-imbrechts", "Francisco", "h", "Imbrechts", "", "gertrudis-archimbaud", "", "", { boda: { fecha: "1742-02-10", lugar: "puertoreal" } }],
    ["gertrudis-archimbaud", "María Gertrudis", "m", "Archimbaud", "Solano", "francisco-imbrechts", "", "", { lugares: ["puertoreal"], historia: "Era de Puerto Real. Los Archimbaud venían de Lyon, en Francia." }],
    ["francisco-diez", "Francisco", "h", "Díez", "Moreno", "ana-catalan", "juan-diez", "maria-moreno", { nac: { fecha: "1702-10-10", lugar: "soria" }, boda: { fecha: "1734-01-24", lugar: "soria" }, historia: "En 1771 ganó un pleito para que lo reconocieran como hidalgo." }],
    ["ana-catalan", "Ana", "m", "Catalán", "Martínez", "francisco-diez"],
    ["juan-diez", "Juan", "h", "Díez", "Sanz", "maria-moreno", "pedro-diez-elgueta", "coloma-sanz", { boda: { fecha: "1696-05-27", lugar: "soria" }, historia: "Hay una errata en el estudio: dice que lo bautizaron en 1699 y que se casó en 1696. Por eso no ponemos cuándo nació." }],
    ["maria-moreno", "María", "m", "Moreno", "Díaz", "juan-diez"],
    ["pedro-diez-elgueta", "Pedro", "h", "Díez", "Elgueta", "coloma-sanz", "pedro-diez-sanz", "magdalena-elgueta", { nac: { fecha: "1640-01-06", lugar: "soria" }, boda: { fecha: "1666-06-01", lugar: "soria" } }],
    ["coloma-sanz", "Coloma", "m", "Sanz", "Gómez", "pedro-diez-elgueta"],
    ["pedro-diez-sanz", "Pedro", "h", "Díez", "Sanz", "magdalena-elgueta", "pedro-diez-abad", "francisca-sanz", { nac: { fecha: "1607-09-16", lugar: "soria" } }],
    ["magdalena-elgueta", "Magdalena", "m", "Elgueta", "", "pedro-diez-sanz"],
    ["pedro-diez-abad", "Pedro", "h", "Díez", "Abad", "francisca-sanz", "anton-diez", "maria-abad", { nac: { fecha: "1569-10-12", lugar: "larioja" }, boda: { fecha: "1606-09-17", lugar: "soria" }, historia: "Lo bautizaron en Torroba, en La Rioja. Se fue a Cubo de la Sierra, en Soria, y allí se casó." }],
    ["francisca-sanz", "Francisca", "m", "Sanz", "", "pedro-diez-abad"],
    ["anton-diez", "Antón", "h", "Díez", "", "maria-abad", "", "", { lugares: ["larioja"] }],
    ["maria-abad", "María", "m", "Abad", "", "anton-diez", "", "", { lugares: ["larioja"] }]
  ]);

  // Bermúdez de Castro en Galicia: página de la familia Bermúdez de Castro
  grupo("probable", "bermudez", [
    ["francisco-bermudez", "Francisco", "h", "Bermúdez de Castro", "Castiñeira", "rosalia-rodriguez", "andres-bermudez", "ignacia-castineira", { nac: { fecha: "1710", lugar: "galicia" }, boda: { fecha: "1741", lugar: "galicia" } }],
    ["rosalia-rodriguez", "Rosalía", "m", "Rodríguez de Lema", "Posse de Insúa", "francisco-bermudez", "", "", { lugares: ["galicia"] }],
    ["andres-bermudez", "Andrés", "h", "Bermúdez de Castro", "Pérez de Leis", "ignacia-castineira", "juan-antonio-bermudez", "dominga-perez", { boda: { fecha: "1696", lugar: "galicia" } }],
    ["ignacia-castineira", "Ignacia", "m", "Castiñeira", "Carrera", "andres-bermudez", "", "", { lugares: ["galicia"] }],
    ["juan-antonio-bermudez", "Juan Antonio", "h", "Bermúdez de Castro", "Barba de Figueroa", "dominga-perez", "lope-bermudez", "sancha-barba", { boda: { fecha: "1653-02-14", lugar: "galicia" } }],
    ["dominga-perez", "Dominga", "m", "Pérez de Leis", "", "juan-antonio-bermudez", "", "", { lugares: ["galicia"] }],
    ["lope-bermudez", "Lope", "h", "Bermúdez de Castro", "Becerra", "sancha-barba", "francisco-bermudez-allo", "juana-becerra", { lugares: ["galicia"], oficio: { texto: "Señor de la casa de Allo" } }],
    ["sancha-barba", "Sancha", "m", "Barba de Figueroa", "", "lope-bermudez", "", "", { lugares: ["galicia"] }],
    ["francisco-bermudez-allo", "Francisco", "h", "Bermúdez de Castro", "", "juana-becerra", "pedro-bermudez-allo", "", { lugares: ["galicia"], oficio: { texto: "Señor de la casa de Allo" } }],
    ["juana-becerra", "Juana", "m", "Becerra", "Figueroa", "francisco-bermudez-allo", "", "", { lugares: ["galicia"] }],
    ["pedro-bermudez-allo", "Pedro", "h", "Bermúdez de Castro", "", "", "", "", { lugares: ["galicia"], oficio: { texto: "Señor de la casa de Allo" } }]
  ]);

  // O'Lawlor y Caballero: «Los Díez andaluces», páginas 504 y 505
  grupo("confirmado por documento", "diez", [
    ["jose-olawlor", "José", "h", "O'Lawlor", "O'Brennan", "dionisia-caballero", "peter-lalor", "elizabeth-brennan", { nac: { fecha: "1768-07-11", lugar: "irlanda", estado: "probable", fuente: "wikipedia" }, def: { fecha: "1850-10-19", lugar: "madrid" }, boda: { fecha: "1817", estado: "probable", fuente: "wikipedia" }, lugares: ["granada"], oficio: { texto: "General. Capitán general de Granada" }, historia: "Llegó huérfano de Irlanda y luchó con Wellington, que le confió sus tierras de Granada. Intentó sin éxito salvar a Mariana Pineda. El estudio de los Díez dice que fue capitán general de Granada; la Academia de la Historia, que era el segundo jefe y que se encargó de la Capitanía desde 1823. No está claro cuándo nació: 1768, 1772 o 1778, según quién lo cuente. Tampoco si fue en Laois o en Kildare.", estados: { "guerra con Wellington": ["confirmado por documento", "academia"], "Mariana Pineda": ["confirmado por documento", "academia"], "tierras de Wellington": ["probable", "wikipedia"], "padres": ["probable", "lalor"] } }],
    ["dionisia-caballero", "Dionisia", "m", "Caballero", "Crooke", "jose-olawlor", "juan-caballero", "", { nac: { fecha: "1788-08-02", lugar: "malaga", estado: "probable", fuente: "diez" }, def: { fecha: "1862-09-16" }, historia: "Murió en un accidente en la sierra de Guadarrama. Un árbol particular dice que nació diez años más tarde, en 1798.", estados: { "padre": ["probable", "wikipedia"] } }]
  ]);
  grupo("probable", "wikipedia", [["juan-caballero", "Juan", "h", "Caballero", "", "", "", "", { lugares: ["malaga"], historia: "Era de una familia antigua de Málaga. Perdió buena parte de su fortuna con el ejército francés." }]]);
  // Los Lalor de Irlanda: hasta los abuelos, según el bautismo de José guardado en un archivo militar español
  grupo("probable", "lalor", [
    ["peter-lalor", "Peter", "h", "Lalor", "", "elizabeth-brennan", "joseph-lalor", "joan-vicars", { lugares: ["irlanda"] }],
    ["elizabeth-brennan", "Elizabeth", "m", "Brennan", "", "peter-lalor", "", "", { lugares: ["irlanda"] }],
    ["joseph-lalor", "Joseph", "h", "Lalor", "", "joan-vicars", "william-lalor", "sara-dooley", { lugares: ["irlanda"], historia: "Vivía en Mountmellick, en el centro de Irlanda.", estados: { "padres": ["probable", "wikitree"] } }],
    ["joan-vicars", "Joan", "m", "Vicars", "", "joseph-lalor", "", "", { lugares: ["irlanda"] }]
  ]);
  grupo("probable", "wikitree", [
    ["william-lalor", "William", "h", "Lalor", "", "sara-dooley", "francis-lalor", "mary-delaney", { nac: { fecha: "1670", aprox: true, lugar: "irlanda" } }],
    ["sara-dooley", "Sara", "m", "Dooley", "", "william-lalor", "", "", { nac: { fecha: "1670", aprox: true, lugar: "irlanda" } }],
    ["francis-lalor", "Francis", "h", "Lalor", "", "mary-delaney", "", "", { nac: { fecha: "1640", aprox: true } }],
    ["mary-delaney", "Mary", "m", "Delaney", "", "francis-lalor", "", "", { nac: { fecha: "1640", aprox: true } }]
  ]);

  // Pérez de Herrasti: página «Heráldica y genealogía granadina»
  const V = "Señor de Domingo Pérez", F = "Pérez de Herrasti";
  grupo("probable", "heraldica", [
    ["juan-dios-herrasti", "Juan de Dios", "h", F, "Pérez del Pulgar", "maria-luisa-enriquez", "antonio-herrasti-viedma", "angela-pulgar", { nac: { fecha: "1748-03", lugar: "granada" }, boda: { fecha: "1771-06-14" }, oficio: { texto: "Señor del Padul" }, historia: "Su hermano Andrés fue el general que defendió Ciudad Rodrigo de los franceses en 1810.", estados: { "padres": ["confirmado por documento", "rahmas"], "su hermano, en Ciudad Rodrigo": ["probable", "sitio"] } }],
    ["maria-luisa-enriquez", "María Luisa", "m", "Enríquez de Navarra", "Carreño", "juan-dios-herrasti"],
    ["antonio-herrasti-viedma", "Antonio", "h", F, "Viedma", "angela-pulgar", "juan-francisco-herrasti", "josefa-viedma", { firme: "rahmas", nac: { fecha: "1729-07-23", estado: "probable", fuente: "heraldica" }, boda: { fecha: "1747", lugar: "granada", estado: "probable", fuente: "heraldica" }, oficio: { texto: V, estado: "probable", fuente: "heraldica" }, historia: "Fue teniente coronel de Milicias.", estados: { "padres": ["probable", "heraldica"] } }],
    ["angela-pulgar", "Ángela", "m", "Pérez del Pulgar", "Fernández de Córdoba", "antonio-herrasti-viedma", "fernando-pulgar-echevarria", "rosalia-cordoba", { firme: "rahmas", estados: { "padres": ["probable", "aficionados"] } }],
    ["juan-francisco-herrasti", "Juan Francisco", "h", F, "Ortega", "josefa-viedma", "andres-faustino-herrasti", "jacinta-ortega", { nac: { fecha: "1696" }, boda: { fecha: "1727-08-15" }, oficio: { texto: V }, historia: "En 1750 escribió la historia de su familia." }],
    ["josefa-viedma", "María Josefa", "m", "Viedma", "Mazuelo", "juan-francisco-herrasti", "melchor-viedma", "catalina-mazuelo", { nac: { fecha: "1702", estado: "probable", fuente: "wikipedia" }, historia: "Por ella llegó a la familia la casa de Padul." }],
    ["andres-faustino-herrasti", "Andrés Faustino", "h", F, "Afán de Rivera", "jacinta-ortega", "juan-manuel-herrasti", "juana-afan", { nac: { fecha: "1679" }, def: { fecha: "1732" }, oficio: { texto: V } }],
    ["jacinta-ortega", "Jacinta", "m", "Ortega", F, "andres-faustino-herrasti", "", "", { nac: { fecha: "1676" }, def: { fecha: "1731" } }],
    ["juan-manuel-herrasti", "Juan Manuel", "h", F, "Ferrer", "juana-afan", "andres-herrasti-alcocer", "jacinta-ferrer", { nac: { fecha: "1659-01-01" }, def: { fecha: "1736-01-29" }, oficio: { texto: V } }],
    ["juana-afan", "Juana Agustina", "m", "Afán de Rivera", "", "juan-manuel-herrasti", "", "", { nac: { fecha: "1662" }, def: { fecha: "1705" } }],
    ["andres-herrasti-alcocer", "Andrés", "h", F, "Álvarez de Alcocer", "jacinta-ferrer", "juan-herrasti-maldonado", "elvira-alcocer", { nac: { fecha: "1624" }, def: { fecha: "1675" }, boda: { fecha: "1649-03-01" }, oficio: { texto: V + ". Capitán de infantería" } }],
    ["jacinta-ferrer", "Jacinta", "m", "Ferrer", "Gonzaga", "andres-herrasti-alcocer", "", "", { nac: { fecha: "1626" }, def: { fecha: "1675" } }],
    ["juan-herrasti-maldonado", "Juan", "h", F, "Maldonado", "elvira-alcocer", "andres-herrasti-gadea", "juana-maldonado", { nac: { fecha: "1591" }, def: { fecha: "1650" }, boda: { fecha: "1624-01-02", lugar: "granada" }, oficio: { texto: V } }],
    ["elvira-alcocer", "Elvira Manuel", "m", "Álvarez de Alcocer", "", "juan-herrasti-maldonado", "", "", { nac: { fecha: "1605" }, def: { fecha: "1684" } }],
    ["andres-herrasti-gadea", "Andrés", "h", F, "Gadea", "juana-maldonado", "juan-herrasti-vera", "leonor-gadea", { nac: { fecha: "1568" }, def: { fecha: "1608-02-06" }, oficio: { texto: V }, lugares: ["granada"] }],
    ["juana-maldonado", "Juana", "m", "Maldonado", "", "andres-herrasti-gadea", "", "", { historia: "Era de una familia noble de Alhama." }],
    ["juan-herrasti-vera", "Juan", "h", F, "Vera", "leonor-gadea", "domingo-herrasti", "francisca-vera", { nac: { fecha: "1534" }, def: { fecha: "1579" }, oficio: { texto: V }, lugares: ["granada"], historia: "Tenía una gran biblioteca. Hay una duda: su padre habría tenido 84 años cuando él nació. Puede que falte una generación." }],
    ["leonor-gadea", "Leonor", "m", "Gadea", "", "juan-herrasti-vera", "", "", { def: { fecha: "1569" } }],
    ["domingo-herrasti", "Domingo", "h", F, "", "francisca-vera", "martin-herrasti", "maria-ipinza", { nac: { fecha: "1450", lugar: "azcoitia" }, def: { fecha: "1535-05-05" }, lugares: ["granada"], historia: "Luchó con los Reyes Católicos en la toma de Granada. Le dieron tierras, y allí fundó el pueblo que lleva su nombre, Domingo Pérez. Las fechas no casan bien con las de su hijo Juan ni con las de su mujer." }],
    ["francisca-vera", "Francisca", "m", "Vera", "Centellas", "domingo-herrasti", "", "", { def: { fecha: "1593" }, historia: "Fue doncella de la duquesa de Sessa. Murió 58 años después que su marido: es otra pista de que puede faltar una generación." }],
    ["martin-herrasti", "Martín", "h", "Herrasti", "", "maria-ipinza", "", "", { lugares: ["azcoitia"], historia: "Es el más antiguo del árbol. Según la genealogía, vivió en tiempos de Enrique III, hacia 1400." }],
    ["maria-ipinza", "María", "m", "Pérez de Ipinza", "", "martin-herrasti", "", "", { lugares: ["azcoitia"], historia: "Su hijo {{domingo-herrasti|Domingo}} puso delante el apellido de ella. De ahí viene Pérez de Herrasti." }]
  ]);

  // Marqueses del Salar: vida del sexto marqués en la Real Academia de la Historia. Los nombres que ella no da, de Wikipedia
  const PP = "Pérez del Pulgar", W = { estado: "probable", fuente: "wikipedia" };
  grupo("confirmado por documento", "salar", [
    ["fernando-pulgar-ruiz", "Fernando", "h", PP, "Ruiz de Molina", "carmen-cordoba-rojas", "fernando-pulgar-varo", "soledad-ruiz-molina", { nac: { fecha: "1800-06-24", lugar: "granada", ...W }, def: { fecha: "1856-11-23" }, boda: { fecha: "1832-01-02", ...W }, oficio: { texto: "Marqués del Salar y grande de España. Senador" }, historia: "Fue regidor perpetuo de Loja. Al quedarse viudo se casó con una hija del general {{jose-olawlor|José O'Lawlor}}, que también es antepasado nuestro." }],
    ["carmen-cordoba-rojas", "María del Carmen", "m", "Fernández de Córdoba", "Rojas", "fernando-pulgar-ruiz", "cristobal-cordoba-barradas", "carmen-rojas-narvaez", { historia: "Era hija del conde de Luque, de la casa de Algarinejo.", estados: { "padres": ["confirmado por documento", "luque"] } }],
    ["fernando-pulgar-varo", "Fernando María", "h", PP, "Varo", "soledad-ruiz-molina", "fernando-pulgar-velazquez", "joaquina-varo", { nac: { fecha: "1777", lugar: "granada", estado: "confirmado por documento", fuente: "consejos" }, def: { fecha: "1829-05-19", estado: "confirmado por documento", fuente: "consejos" }, boda: { fecha: "1798-06-24", ...W }, oficio: { texto: "Marqués del Salar. Teniente coronel" }, estados: { "padres": ["confirmado por documento", "consejos"] }, historia: "A los nueve años entró en el Real Seminario de Nobles de Madrid. Allí apuntaron quiénes eran sus padres. En 1817 era secretario del tribunal de la Inquisición de la Corte." }],
    ["soledad-ruiz-molina", "María de la Soledad", "m", "Ruiz de Molina", "Cañaveral", "fernando-pulgar-varo", "", "", { def: { fecha: "1847", ...W }, historia: "Nació en Madrid. Como su marido era secretario de la Inquisición, en 1817 el tribunal investigó la familia de ella. Por ella llegó a la familia el condado de Clavijo.", estados: { "que nació en Madrid y con quién se casó": ["confirmado por documento", "consejos"] } }],
    ["joaquina-varo", "Joaquina", "m", "Varo", "Poblaciones", "fernando-pulgar-velazquez", "", "", { historia: "Por ella llegó a la familia el marquesado de Pozoblanco." }],
    ["luisa-velazquez", "Luisa María", "m", "Velázquez de Carvajal", "", "fernando-pulgar-cordoba", "", "", { historia: "Por ella llegó a la familia el condado de la Maseguilla. Un árbol particular la llama Velázquez y Contreras." }]
  ]);
  grupo("probable", "wikipedia", [
    ["fernando-pulgar-velazquez", "Fernando de Paula", "h", PP, "Velázquez", "joaquina-varo", "fernando-pulgar-cordoba", "luisa-velazquez", { firme: "consejos", nac: { fecha: "1755", estado: "probable", fuente: "wikipedia" }, def: { fecha: "1810-12-07", estado: "probable", fuente: "wikipedia" }, boda: { fecha: "1775-10-21", estado: "probable", fuente: "wikipedia" }, oficio: { texto: "Marqués del Salar" }, historia: "Fue capitán de Milicias y de la Real Maestranza de Granada." }],
    ["fernando-pulgar-cordoba", "Fernando", "h", PP, "Fernández de Córdoba", "luisa-velazquez", "fernando-pulgar-echevarria", "rosalia-cordoba", { firme: "salar", def: { fecha: "1763", estado: "probable", fuente: "wikipedia" }, boda: { fecha: "1748-01-23", estado: "probable", fuente: "wikipedia" }, oficio: { texto: "Marqués del Salar" }, historia: "Era, probablemente, hermano de {{angela-pulgar|Ángela}}. Los dos son antepasados nuestros.", estados: { "padres": ["probable", "wikipedia"] } }],
    ["fernando-pulgar-echevarria", "Fernando", "h", PP, "Echevarría", "rosalia-cordoba", "fernan-pulgar-zubiaurre", "", { def: { fecha: "1746-09-26" }, oficio: { texto: "Marqués del Salar" }, historia: "Heredó el título de su abuelo, {{juan-fernando-pulgar|Juan Fernando}}. Probablemente descendemos de él por dos caminos: por su hijo {{fernando-pulgar-cordoba|Fernando}} y por su hija {{angela-pulgar|Ángela}}." }],
    ["rosalia-cordoba", "Rosalía María", "m", "Fernández de Córdoba", "Aguilar", "fernando-pulgar-echevarria"]
  ]);

  // Los primeros marqueses del Salar: vida de Juan Fernando en la Real Academia de la Historia
  grupo("confirmado por documento", "rahmas", [
    ["fernan-pulgar-zubiaurre", "Fernán", "h", PP, "Zubiaurre", "", "juan-fernando-pulgar", "paula-zubiaurre", { enlace: "probable", historia: "Era el único hijo varón del primer marqués del Salar. El título pasó de su padre a un nieto, {{fernando-pulgar-echevarria|Fernando}}. Que Fernando fuera hijo suyo es probable: ninguna fuente lo dice con esas palabras." }],
    ["juan-fernando-pulgar", "Juan Fernando", "h", PP, "Rico de Rueda", "paula-zubiaurre", "fernando-pulgar-sandoval", "juana-rico", { def: { fecha: "1705" }, boda: { fecha: "1670-07-30", ...W }, oficio: { texto: "Primer marqués del Salar. Maestre de campo" }, historia: "Levantó una tropa de 600 hombres a su costa y vivió varios años en Milán. Carlos II lo hizo marqués en 1693. La Academia de la Historia dice que descendía de Hernán Pérez del Pulgar, el de las Hazañas." }],
    ["paula-zubiaurre", "Paula", "m", "Zubiaurre", "Dallo", "juan-fernando-pulgar", "cristobal-zubiaurre", "ana-maria-dallo", { historia: "Era una rica heredera. Tuvo dos hijas monjas y un hijo." }],
    ["fernando-pulgar-sandoval", "Fernando", "h", PP, "Sandoval", "juana-rico", "", "", { oficio: { texto: "Señor del Salar" }, historia: "Wikipedia dice que fue caballero de Calatrava y alcalde mayor de Loja, en Granada.", estados: { "caballero y alcalde": ["probable", "wikipedia"] } }],
    ["juana-rico", "Juana", "m", "Rico de Rueda", "", "fernando-pulgar-sandoval", "", "", { historia: "Era de una familia importante de Lucena, en Córdoba." }],
    ["cristobal-zubiaurre", "Cristóbal", "h", "Zubiaurre", "", "ana-maria-dallo", "", "", { lugares: ["sevilla"], oficio: { texto: "Veinticuatro de Sevilla" }, historia: "Tenía tierras en Guipúzcoa." }],
    ["ana-maria-dallo", "Ana María", "m", "Dallo", "", "cristobal-zubiaurre", "", "", { lugares: ["sevilla"], historia: "Tenía propiedades en Sevilla." }]
  ]);

  // Coello de Portugal: página «Historia de Arjonilla». Fechas, de árboles de aficionados
  const CP = "Coello de Portugal", AF = { estado: "probable", fuente: "aficionados" };
  grupo("probable", "arjonilla", [
    ["jose-ignacio-coello-ramirez", "José Ignacio", "h", CP, "Ramírez", "dolores-contreras-aranda", "alonso-coello-gongora", "ana-ramirez", { firme: "consejos", nac: { fecha: "1807-06-10", lugar: "jaen", ...AF }, def: { fecha: "1882-05-13", lugar: "madrid", ...AF }, boda: { fecha: "1825-12-27", lugar: "martos", ...AF }, oficio: { texto: "Señor de Pozo Ancho", ...AF }, lugares: ["arjonilla"], historia: "Tenía varias casas en Arjonilla, del mayorazgo de los Serrano.", estados: { "nombre de pila": ["probable", "arjonilla"], "padres": ["probable", "arjonilla"] } }],
    ["dolores-contreras-aranda", "María de los Dolores", "m", "Contreras", "Aranda", "jose-ignacio-coello-ramirez", "alonso-contreras-espejo", "isabel-aranda", { firme: "rahmas", nac: { fecha: "1808-11-12", ...AF }, def: { fecha: "1886-08-09", ...AF }, historia: "Era hermana de {{fernando-contreras-aranda|Fernando de Contreras y Aranda}}. La Academia de la Historia dice que sus hijos eran primos hermanos." }],
    ["alonso-coello-gongora", "Alonso", "h", CP, "Góngora", "ana-ramirez", "jose-coello-serrano", "francisca-gongora", { nac: { fecha: "1759", ...AF }, historia: "Antes estuvo casado con María Dolores Ceballos." }],
    ["ana-ramirez", "Ana Margarita", "m", "Ramírez", "Uribe", "alonso-coello-gongora"],
    ["jose-coello-serrano", "José", "h", CP, "Serrano", "francisca-gongora", "alonso-coello-arquellada", "melchora-serrano"],
    ["francisca-gongora", "Francisca", "m", "Góngora", "Coello", "jose-coello-serrano"],
    ["alonso-coello-arquellada", "Alonso", "h", CP, "Arquellada", "melchora-serrano", "", "", { oficio: { texto: "Señor de Pozo Ancho" } }],
    ["melchora-serrano", "Melchora", "m", "Serrano", "Contreras", "alonso-coello-arquellada", "", "", { historia: "Por su familia llegaron los Coello a Arjonilla." }]
  ]);
  // Los Roldán de La Gomera: un texto sobre el apellido, que no enseña las partidas
  grupo("probable", "roldan", [
    ["sebastian-roldan-manzano", "Sebastián", "h", "Roldán", "Manzano", "francisca-peraza", "sebastian-roldan-arvelo-hijo", "josefa-manzano", { apellidos: "Roldán del Manzano", lugares: ["gomera"], oficio: { texto: "Escribano público y mayor del Cabildo de La Gomera" } }],
    ["francisca-peraza", "Francisca Teresa", "m", "Peraza de Ayala", "", "sebastian-roldan-manzano", "juan-febles", "leonor-peraza", { historia: "El texto deja su apellido en una P. Lo completamos con el segundo apellido de su hijo {{jose-maria-roldan|José María}}." }],
    ["sebastian-roldan-arvelo-hijo", "Sebastián", "h", "Roldán", "Arvelo", "josefa-manzano", "sebastian-roldan-arvelo", "maria-manuel", { apellidos: "Roldán de Arvelo", boda: { fecha: "1719", lugar: "hermigua" }, historia: "Se llamaba igual que su padre." }],
    ["josefa-manzano", "Josefa", "m", "Manzano del Castillo", "", "sebastian-roldan-arvelo-hijo", "lorenzo-manzano", "catalina-rios"],
    ["juan-febles", "Juan", "h", "Febles", "Espinosa", "leonor-peraza", "", "", { historia: "Su familia venía de la isla de El Hierro." }],
    ["leonor-peraza", "Leonor", "m", "Peraza", "", "juan-febles", "", "", { historia: "Su familia venía de la isla de El Hierro." }],
    ["sebastian-roldan-arvelo", "Sebastián", "h", "Roldán", "Arvelo", "maria-manuel", "", "", { apellidos: "Roldán de Arvelo", boda: { fecha: "1674-12-02", lugar: "hermigua" }, historia: "Es el Roldán más antiguo que conocemos en La Gomera." }],
    ["maria-manuel", "María", "m", "Manuel", "", "sebastian-roldan-arvelo", "antonio-fernandez-mendez", "francisca-manuel", { historia: "Manuel era su apellido, el mismo de su madre." }],
    ["lorenzo-manzano", "Lorenzo", "h", "Manzano", "", "catalina-rios"],
    ["catalina-rios", "Catalina", "m", "Ríos", "", "lorenzo-manzano", "", "", { apellidos: "de los Ríos" }],
    ["antonio-fernandez-mendez", "Antonio", "h", "Fernández", "Méndez", "francisca-manuel", "", "", { apellidos: "Fernández Méndez", oficio: { texto: "Capitán" } }],
    ["francisca-manuel", "Francisca", "m", "Manuel", "", "antonio-fernandez-mendez"]
  ]);

  grupo("probable", "aficionados", [
    ["alonso-contreras-espejo", "Alonso María", "h", "Contreras", "Espejo", "isabel-aranda", "", "", { firme: "rahmas", boda: { fecha: "1807-12" }, oficio: { texto: "Primer vizconde de Begíjar" }, historia: "Fue regidor de Loja. La Academia de la Historia dice que murió en Martos en 1875, pero en 1818 ya sale otro vizconde de Begíjar. No cuadra, y por eso no ponemos la fecha." }],
    ["isabel-aranda", "Isabel", "m", "Aranda", "Salazar", "alonso-contreras-espejo", "", "", { firme: "rahmas", historia: "Era de la Orden de Damas Nobles de la Reina María Luisa." }],

    // La Gomera y Tenerife: árboles de aficionados, que pueden haberse copiado entre sí
    ["jose-maria-mora", "José María", "h", "Mora", "Mora", "concepcion-roldan", "francisco-mora", "candelaria-mora", { nac: { fecha: "1815-03-19", lugar: "vallehermoso" }, def: { fecha: "1896-09-23" }, historia: "Murió seis semanas después que su mujer. A sus padres los da un solo árbol." }],
    ["concepcion-roldan", "María Concepción", "m", "Roldán", "González", "jose-maria-mora", "sebastian-roldan", "catalina-gonzalez", { nac: { fecha: "1816", lugar: "vallehermoso" }, def: { fecha: "1896-08-11" } }],
    ["francisco-mora", "Francisco", "h", "Mora", "Fernández", "candelaria-mora", "", "", { historia: "Lo da un solo árbol." }],
    ["candelaria-mora", "María Candelaria", "m", "Mora", "Salazar", "francisco-mora", "", "", { historia: "La da un solo árbol." }],
    ["sebastian-roldan", "Sebastián", "h", "Roldán", "Castilla", "catalina-gonzalez", "jose-maria-roldan", "manuela-castilla", { nac: { fecha: "1785", lugar: "vallehermoso" }, def: { fecha: "1861" }, boda: { fecha: "1804-06-07" } }],
    ["catalina-gonzalez", "Catalina", "m", "González", "", "sebastian-roldan", "", "", { historia: "Un árbol la llama González Fernández Manrique de Lara." }],
    ["jose-maria-roldan", "José María", "h", "Roldán", "Peraza de Ayala", "manuela-castilla", "sebastian-roldan-manzano", "francisca-peraza", { lugares: ["gomera"], oficio: { texto: "Regidor y alcalde mayor de La Gomera, elegido en 1803", estado: "probable", fuente: "roldan" }, historia: "Los árboles y el texto sobre los Roldán coinciden en sus dos apellidos, en la isla y en la época. Falta un papel que diga que es el mismo.", estados: { "padres": ["probable", "roldan"], "lugares": ["probable", "roldan"] } }],
    ["manuela-castilla", "María Manuela", "m", "Castilla", "Armas", "jose-maria-roldan"],
    ["miguel-trujillo", "Miguel", "h", "Trujillo", "Mora", "emilia-grasso", "lorenzo-trujillo", "maria-mora", { boda: { fecha: "1852-01-03", lugar: "hermigua" }, oficio: { texto: "Propietario" } }],
    ["emilia-grasso", "Emilia", "m", "Grasso", "Borsone", "miguel-trujillo", "francisco-grasso", "ana-borsone", { lugares: ["hermigua"], historia: "Un árbol escribe Bruzón en vez de Borsone." }],
    ["lorenzo-trujillo", "Lorenzo", "h", "Trujillo", "Fernández", "maria-mora", "jose-maria-trujillo", "luz-fernandez", { boda: { fecha: "1823-03-03", lugar: "hermigua" }, oficio: { texto: "Capitán de milicias de Canarias" } }],
    ["maria-mora", "María", "m", "Mora", "Mora", "lorenzo-trujillo", "", "", { historia: "Un árbol la llama Mora y Salazar." }],
    ["jose-maria-trujillo", "José María", "h", "Trujillo", "Manrique de Lara", "luz-fernandez"],
    ["luz-fernandez", "María de la Luz", "m", "Fernández García", "", "jose-maria-trujillo", "", "", { historia: "Un árbol añade los apellidos Llarena y Carrasco." }],
    ["francisco-grasso", "Francisco", "h", "Grasso", "", "ana-borsone", "", "", { lugares: ["hermigua"], historia: "Un periódico de 1837 nombra a un Francisco Grasso con tierras en Hermigua. El nombre, el pueblo y la época encajan. Falta el papel que diga que era el padre de {{emilia-grasso|Emilia}}.", estados: { "Hermigua en 1837": ["probable", "atlante"] } }],
    ["ana-borsone", "Ana", "m", "Borsone", "", "francisco-grasso", "", "", { historia: "Otro árbol la llama Ana Bruzón." }],
    ["maria-catalina-hernandez", "María Catalina", "m", "Hernández", "", "agustin-gonzalez"]
  ]);

  const DOC = "confirmado por documento", WI = { estado: "probable", fuente: "wikipedia" };
  const FC = "Fernández de Córdoba", TG = "Téllez-Girón", FH = "Fernández de Henestrosa", FV = "Fernández de Velasco", EV = "Egas-Venegas de Córdoba";

  // Solís, Desmaissieres y Farina: «El linaje sevillano de Villacís», páginas 62 a 68
  grupo(DOC, "villacis", [
    ["pedro-solis-jimenez", "Pedro", "h", "Solís", "Jiménez de Zurita", "rosario-jacome", "", "", { oficio: { texto: "Regidor de Tarifa. Señor de las Navas de Gibraltar" }, historia: "Nació en Medina Sidonia, en Cádiz." }],
    ["rosario-jacome", "María del Rosario", "m", "Jácome", "Manuel de Villena", "pedro-solis-jimenez", "", "", { lugares: ["sevilla"], historia: "Nació en Sevilla." }],
    ["miguel-lasso", "Miguel", "h", "Lasso de la Vega", "Madariaga", "carmen-quintanilla", "antonio-lasso", "constanza-madariaga", { nac: { fecha: "1783-04-26", lugar: "sevilla", ...WI }, def: { fecha: "1863-09-13", estado: DOC, fuente: "consejos" }, boda: { fecha: "1813-11-13", estado: DOC, fuente: "rahmas" }, oficio: { texto: "Senador. Marqués de las Torres de la Pressa" }, historia: "Lo bautizaron en la parroquia de San Miguel de Sevilla. Se casó en Carmona.", estados: { "padres": [DOC, "rahmas"] } }],
    ["carmen-quintanilla", "María del Carmen", "m", "Quintanilla", "Melgarejo", "miguel-lasso", "", "", { historia: "Nació en Carmona, en Sevilla." }],
    ["antonio-desmaissieres", "Antonio José", "h", "Desmaissieres", "Flórez", "manuela-santillan", "arnaldo-desmaissieres", "antonia-florez", { nac: { fecha: "1783-09-30" }, def: { fecha: "1834-07", lugar: "sevilla" }, boda: { fecha: "1810-02-13", lugar: "cadiz" }, oficio: { texto: "Coronel de Guardias Valonas" }, historia: "Nació en Pravia, en Asturias. Murió de cólera en Sevilla. Lo enterraron al día siguiente que a su mujer." }],
    ["manuela-santillan", "Manuela Joaquina", "m", "Fernández de Santillán", "Valdivia", "antonio-desmaissieres", "ignacio-santillan", "ignacia-valdivia", { nac: { fecha: "1791-03-27", lugar: "sevilla" }, def: { fecha: "1834-07", lugar: "sevilla" }, oficio: { texto: "Marquesa de la Motilla" }, historia: "Murió de cólera. La enterraron el 21 de julio de 1834, un día antes que a su marido." }],
    ["arnaldo-desmaissieres", "Arnaldo", "h", "Desmaissieres", "", "antonia-florez", "jacques-desmaissieres", "louise-rassoir", { oficio: { texto: "Teniente general" }, historia: "Nació en Trith, en Flandes. Con él llegó el apellido a España." }],
    ["antonia-florez", "María Antonia", "m", "Flórez", "Peón", "arnaldo-desmaissieres", "rodrigo-florez", "eulalia-peon", { historia: "Era asturiana." }],
    ["jacques-desmaissieres", "Jacques", "h", "Desmaissieres", "", "louise-rassoir", "", "", { oficio: { texto: "Señor de la Mota" }, historia: "Era de Valenciennes, hoy en Francia." }],
    ["louise-rassoir", "Marie Louise", "m", "Rassoir", "", "jacques-desmaissieres", "", "", { historia: "Era de Valenciennes, hoy en Francia." }],
    ["rodrigo-florez", "Rodrigo", "h", "Flórez", "", "eulalia-peon", "", "", { oficio: { texto: "Regidor de Pravia, en Asturias" } }],
    ["eulalia-peon", "Eulalia", "m", "Peón", "", "rodrigo-florez", "", "", { historia: "Nació en Pravia, en Asturias." }],
    ["ignacio-santillan", "Ignacio José", "h", "Fernández de Santillán", "Villacís", "ignacia-valdivia", "francisco-santillan", "ines-villacis", { nac: { fecha: "1734-11-05", lugar: "sevilla" }, def: { fecha: "1804-05", lugar: "sevilla" }, boda: { fecha: "1784-09-29", lugar: "cordoba" }, oficio: { texto: "Marqués de la Motilla" }, historia: "Nació cuando su padre ya había muerto." }],
    ["ignacia-valdivia", "Ignacia Rafaela", "m", "Valdivia", FC, "ignacio-santillan", "gabriel-valdivia", "joaquina-cordoba-heredia", { nac: { fecha: "1762-05-05", lugar: "cordoba" }, def: { fecha: "1806-06", lugar: "sevilla" }, oficio: { texto: "Condesa de Torralba" } }],
    ["gabriel-valdivia", "Gabriel", "h", "Valdivia", "Corral", "joaquina-cordoba-heredia", "gomez-valdivia", "ines-corral", { oficio: { texto: "Señor de Almodóvar del Río" }, historia: "Nació en Andújar, en Jaén." }],
    ["joaquina-cordoba-heredia", "Joaquina", "m", FC, "Carvajal", "gabriel-valdivia", "fernando-cordoba-torrecilla", "victoria-carvajal", { lugares: ["cordoba"], historia: "Nació en Córdoba." }],
    ["gomez-valdivia", "Gómez", "h", "Valdivia", "Cárdenas", "ines-corral"],
    ["ines-corral", "Inés", "m", "Corral", "de los Ríos", "gomez-valdivia", "", "", { lugares: ["cordoba"], historia: "Nació en Córdoba." }],
    ["fernando-cordoba-torrecilla", "Fernando", "h", FC, "Saavedra", "victoria-carvajal", "", "", { oficio: { texto: "Señor de la Torrecilla" } }],
    ["victoria-carvajal", "Victoria", "m", "Carvajal", "Manuel", "fernando-cordoba-torrecilla", "", "", { historia: "Nació en Úbeda, en Jaén." }],
    ["jose-farina", "José", "h", "Farina", "", "brigida-ricardo", "", "", { historia: "Era de Nápoles, en Italia." }],
    ["brigida-ricardo", "Brígida", "m", "Ricardo", "", "jose-farina", "", "", { historia: "Era de Nápoles, en Italia." }],
    ["antonio-plasencia", "Antonio", "h", "Plasencia", "", "ana-calderon", "", "", { oficio: { texto: "Capitán de Caballería" }, historia: "Nació en Roa, en Burgos." }],
    ["ana-calderon", "Ana María", "m", "Calderón", "", "antonio-plasencia", "", "", { lugares: ["puertoreal"], historia: "Nació en Puerto Real, en Cádiz." }]
  ]);

  // Henestrosa, Santisteban y Horcasitas: «Los Marqueses de Villadarias»
  grupo(DOC, "villadarias", [
    ["diego-henestrosa", "Diego María", "h", FH, "Montenegro", "dolores-santisteban", "jose-maria-henestrosa", "ignacia-montenegro", { nac: { fecha: "1785-05-20", lugar: "fuenteobejuna" }, def: { fecha: "1852-09-19", lugar: "madrid" }, boda: { fecha: "1816-02-25", lugar: "madrid" }, oficio: { texto: "Coronel de Caballería" }, historia: "Su mujer y él eran primos segundos." }],
    ["dolores-santisteban", "María de los Dolores", "m", "Santisteban", "Horcasitas", "diego-henestrosa", "javier-santisteban", "josefa-horcasitas-melo", { nac: { fecha: "1795-02-24", lugar: "madrid" }, def: { fecha: "1862-03-04", lugar: "madrid" }, oficio: { texto: "Marquesa de Villadarias" } }],
    ["jose-maria-henestrosa", "José María", "h", FH, "Horcasitas", "ignacia-montenegro", "jeronimo-henestrosa", "josefa-horcasitas", { nac: { fecha: "1764-04-18", lugar: "ecija" }, def: { fecha: "1826-10-22", lugar: "fuenteobejuna" }, boda: { fecha: "1781-12-10", lugar: "fuenteobejuna" }, oficio: { texto: "Marqués de Casa Henestrosa" } }],
    ["ignacia-montenegro", "Ignacia", "m", "Montenegro", "Montenegro", "jose-maria-henestrosa", "diego-montenegro", "josefa-montenegro", { nac: { fecha: "1765-03-21", lugar: "fuenteobejuna" }, def: { fecha: "1847-01-13" }, historia: "Se casó con 16 años." }],
    ["jeronimo-henestrosa", "Jerónimo", "h", FH, "León Garavito", "josefa-horcasitas", "juan-jose-henestrosa", "jeronima-garavito", { nac: { fecha: "1707-12-28", lugar: "ecija" }, def: { fecha: "1779-01", lugar: "ecija" }, boda: { fecha: "1758-10-03", lugar: "madrid" }, oficio: { texto: "Brigadier" }, historia: "El estudio lo llama Fernández de Henestrosa y Fernández de Córdoba." }],
    ["josefa-horcasitas", "Josefa Bernarda", "m", "Horcasitas", "Castillo", "jeronimo-henestrosa", "juan-francisco-horcasitas", "violante-castillo", { nac: { fecha: "1730-04-24", lugar: "madrid" }, def: { fecha: "1788-10", lugar: "ecija" }, historia: "Era hermana de {{francisca-horcasitas|María Francisca}}, que también es antepasada nuestra." }],
    ["juan-jose-henestrosa", "Juan José Pascasio", "h", FH, "Montenegro", "jeronima-garavito", "alvaro-henestrosa-cabrera", "catalina-montenegro", { nac: { fecha: "1673-05-17", lugar: "fuenteobejuna" }, boda: { fecha: "1695-10", lugar: "ecija" }, historia: "Hizo testamento el 2 de junio de 1734." }],
    ["jeronima-garavito", "Jerónima", "m", "León Garavito", "Guzmán", "juan-jose-henestrosa", "pedro-garavito", "luisa-guzman", { nac: { fecha: "1679-07-29", lugar: "ecija" } }],
    ["alvaro-henestrosa-cabrera", "Álvaro Francisco", "h", FH, "Cuenca", "catalina-montenegro", "alvaro-henestrosa", "maria-cuenca", { boda: { fecha: "1672-07-10", lugar: "fuenteobejuna" }, historia: "Nació en Alanís, en Sevilla. Se casó por poderes. Firmaba Fernández de Henestrosa y Cabrera." }],
    ["catalina-montenegro", "Catalina", "m", "Montenegro", "Torquemada", "alvaro-henestrosa-cabrera", "diego-montenegro-castillejo", "ana-torquemada", { def: { fecha: "1682-12-18", lugar: "fuenteobejuna" }, historia: "Seis horas antes de morir dejó a su marido el encargo de hacer su testamento." }],
    ["diego-montenegro-castillejo", "Diego", "h", "Montenegro", "Castillejo", "ana-torquemada", "", "", { lugares: ["fuenteobejuna"], historia: "Era de Fuente Obejuna." }],
    ["ana-torquemada", "María Ana", "m", "Torquemada", "Montenegro", "diego-montenegro-castillejo", "", "", { lugares: ["fuenteobejuna"], historia: "Era de Fuente Obejuna." }],
    ["pedro-garavito", "Pedro", "h", "León Garavito", "Valderrama", "luisa-guzman", "andres-garavito", "jeronima-valderrama", { boda: { fecha: "1678-10-20", lugar: "ecija" }, historia: "Nació en Écija. Hizo testamento en 1685, cuando su única hija tenía 6 años." }],
    ["luisa-guzman", "Luisa", "m", "Guzmán", "Córdoba", "pedro-garavito", "gonzalo-cardenas", "beatriz-cabrera", { lugares: ["cordoba"], historia: "Nació en Córdoba." }],
    ["andres-garavito", "Andrés", "h", "Carmona Garabito", "", "jeronima-valderrama"],
    ["jeronima-valderrama", "Jerónima", "m", "Valderrama", "Tamariz", "andres-garavito"],
    ["gonzalo-cardenas", "Gonzalo", "h", "Cárdenas", "Córdoba", "beatriz-cabrera", "", "", { oficio: { texto: "Caballero de Calatrava" } }],
    ["beatriz-cabrera", "Beatriz", "m", "Cabrera", "Heredia", "gonzalo-cardenas"],
    ["alvaro-henestrosa", "Álvaro", "h", "Henestrosa", "Cabrera", "maria-cuenca", "", "", { historia: "Era de Alanís, en Sevilla. Murió antes de 1672." }],
    ["maria-cuenca", "María", "m", "Cuenca", "Melgarejo", "alvaro-henestrosa", "", "", { historia: "Era de Alanís, en Sevilla. Murió antes de 1672." }],
    ["diego-montenegro", "Diego", "h", "Montenegro", "Montenegro", "josefa-montenegro", "nicolas-montenegro", "maria-josefa-montenegro", { lugares: ["fuenteobejuna"], historia: "Nació en Fuente Obejuna. Su mujer y él eran primos segundos." }],
    ["josefa-montenegro", "Josefa", "m", "Montenegro", "Morillo", "diego-montenegro", "andres-montenegro", "brigida-morillo", { historia: "Nació en Torremilano, hoy Dos Torres, en Córdoba." }],
    ["nicolas-montenegro", "Nicolás Francisco", "h", "Montenegro", "Vázquez de Saavedra", "maria-josefa-montenegro"],
    ["maria-josefa-montenegro", "María Josefa", "m", "Montenegro", "Henestrosa", "nicolas-montenegro"],
    ["andres-montenegro", "Andrés", "h", "Montenegro", "Henestrosa", "brigida-morillo"],
    ["brigida-morillo", "Brígida", "m", "Morillo", "Fajardo", "andres-montenegro", "", "", { historia: "Nació en Torremilano, hoy Dos Torres, en Córdoba." }],
    ["javier-santisteban", "Francisco Javier", "h", "Santisteban", "Horcasitas", "josefa-horcasitas-melo", "ignacio-santisteban", "francisca-horcasitas", { nac: { fecha: "1765-01-20", lugar: "granada" }, def: { fecha: "1826-05-31", lugar: "madrid" }, boda: { fecha: "1782-09-15", lugar: "madrid" }, oficio: { texto: "Teniente general. Marqués de Villadarias" }, historia: "Su mujer y él eran primos segundos." }],
    ["josefa-horcasitas-melo", "María Josefa", "m", "Horcasitas", "Melo de Portugal", "javier-santisteban", "manuel-horcasitas", "josefa-melo", { nac: { fecha: "1766-05-03", lugar: "madrid" }, def: { fecha: "1822-10-15", lugar: "madrid" }, oficio: { texto: "Marquesa de la Vera" } }],
    ["ignacio-santisteban", "Ignacio", "h", "Santisteban", "Pacheco de Padilla", "francisca-horcasitas", "agustin-santisteban", "rosalia-padilla", { nac: { fecha: "1728-05-30", lugar: "antequera" }, def: { fecha: "1788-01-05", lugar: "granada" }, boda: { fecha: "1745-05-19", lugar: "madrid" }, oficio: { texto: "Teniente de hermano mayor de la Maestranza de Granada" } }],
    ["francisca-horcasitas", "María Francisca", "m", "Horcasitas", "Castillo", "ignacio-santisteban", "juan-francisco-horcasitas", "violante-castillo", { nac: { fecha: "1724-11-28", lugar: "madrid" }, def: { fecha: "1787-04-22", lugar: "madrid" }, historia: "Era hermana de {{josefa-horcasitas|Josefa Bernarda}}, que también es antepasada nuestra." }],
    ["agustin-santisteban", "Agustín Ignacio", "h", "Santisteban", "Aguayo", "rosalia-padilla", "marcos-santisteban", "ana-aguayo", { lugares: ["antequera"], historia: "Nació en Antequera. Su mujer y él eran primos hermanos." }],
    ["rosalia-padilla", "María Rosalía", "m", "Padilla Pacheco", "Aguayo", "agustin-santisteban", "elias-pacheco", "rosa-aguayo", { lugares: ["antequera"], historia: "Nació en Antequera." }],
    ["marcos-santisteban", "Francisco Marcos", "h", "Santisteban", "Narváez", "ana-aguayo", "", "", { lugares: ["antequera"], oficio: { texto: "Regidor perpetuo de Antequera" } }],
    ["ana-aguayo", "Ana Ignacia", "m", "Aguayo", "Aguirre", "marcos-santisteban", "", "", { lugares: ["antequera"], historia: "Nació en Antequera." }],
    ["elias-pacheco", "Francisco Elías", "h", "Pacheco de Padilla", "", "rosa-aguayo", "", "", { lugares: ["granada"], oficio: { texto: "Caballero de Calatrava" }, historia: "Nació en Granada." }],
    ["rosa-aguayo", "María Rosa", "m", "Aguayo", "Aguirre", "elias-pacheco", "", "", { lugares: ["antequera"], historia: "Nació en Antequera." }],
    ["juan-francisco-horcasitas", "Juan Francisco", "h", "Horcasitas", "Oleaga", "violante-castillo", "juan-horcasitas", "josefa-oleaga", { nac: { fecha: "1684-08-17", lugar: "madrid" }, def: { fecha: "1739-07-31", lugar: "madrid" }, boda: { fecha: "1719-09-29", lugar: "antequera" }, oficio: { texto: "Tesorero general de la Guerra. Conde de Moriana del Río" } }],
    ["violante-castillo", "Violante", "m", "Arias del Castillo", "Veintimiglia", "juan-francisco-horcasitas", "francisco-castillo", "paula-veintimiglia", { def: { fecha: "1765-12-25" } }],
    ["juan-horcasitas", "Juan", "h", "Horcasitas", "Avellaneda", "josefa-oleaga", "pascual-horcasitas", "maria-avellaneda", { nac: { fecha: "1655" }, def: { fecha: "1726-10-01", lugar: "madrid" }, boda: { fecha: "1683-10-30", lugar: "madrid" }, oficio: { texto: "Primer conde de Moriana del Río" }, historia: "Nació en Quintana, en el valle de Arcentales, en Vizcaya." }],
    ["josefa-oleaga", "Josefa María", "m", "Oleaga", "Núñez del Valle", "juan-horcasitas", "", "", { nac: { fecha: "1664-03-25", lugar: "madrid" }, def: { fecha: "1702-09-01", lugar: "madrid" } }],
    ["pascual-horcasitas", "Pascual", "h", "Horcasitas", "Maruri", "maria-avellaneda", "", "", { nac: { fecha: "1594" }, boda: { fecha: "1642-05-18" }, historia: "Era de Quintana, en Vizcaya. {{maria-avellaneda|María}} fue su tercera mujer. Hizo testamento en 1680." }],
    ["maria-avellaneda", "María", "m", "Avellaneda", "Arce", "pascual-horcasitas", "", "", { nac: { fecha: "1627" }, historia: "Era de Sopuerta, en Vizcaya. Hizo testamento en 1680." }],
    ["francisco-castillo", "Francisco Pedro", "h", "Castillo", "Fajardo", "paula-veintimiglia", "antonio-castillo", "maria-munoz", { nac: { fecha: "1642", lugar: "malaga" }, def: { fecha: "1716-04-01" }, boda: { fecha: "1685-03-25", lugar: "malaga" }, lugares: ["ceuta"], oficio: { texto: "Virrey de Valencia y gobernador de Ceuta. Marqués de Villadarias" }, historia: "Lo bautizaron en Málaga el 7 de diciembre de 1642. Murió en Valencia." }],
    ["paula-veintimiglia", "Paula María", "m", "Veintimiglia", "Santisteban", "francisco-castillo", "francisco-pisa", "leonor-rodriguez", { nac: { fecha: "1658", lugar: "malaga" }, def: { fecha: "1740-10", lugar: "antequera" } }],
    ["antonio-castillo", "Antonio", "h", "Arias del Castillo", "Fajardo", "maria-munoz", "francisco-castillo-veintimiglia", "maria-maldonado", { nac: { fecha: "1623", lugar: "malaga" }, def: { fecha: "1692-11-13" }, oficio: { texto: "Primer marqués de Villadarias" }, historia: "No se casó con {{maria-munoz|María Muñoz}}, la madre de su hijo." }],
    ["maria-munoz", "María", "m", "Muñoz", "Ruiz", "antonio-castillo", "vicente-munoz", "barbara-ruiz", { nac: { fecha: "1619" }, historia: "La bautizaron en Villar del Olmo, en Madrid." }],
    ["francisco-castillo-veintimiglia", "Francisco", "h", "Arias del Castillo", "Veintimiglia", "maria-maldonado", "", "", { nac: { fecha: "1582" } }],
    ["maria-maldonado", "María", "m", "Maldonado", "Fajardo", "francisco-castillo-veintimiglia"],
    ["vicente-munoz", "Vicente", "h", "Muñoz de Lorca", "", "barbara-ruiz"],
    ["barbara-ruiz", "Bárbara", "m", "Ruiz", "", "vicente-munoz"],
    ["francisco-pisa", "Francisco", "h", "Pisa Veintimiglia", "", "leonor-rodriguez", "", "", { nac: { fecha: "1601" }, boda: { fecha: "1651-04-10" }, historia: "Lo bautizaron en Ronda, en Málaga." }],
    ["leonor-rodriguez", "Leonor", "m", "Rodríguez de Santisteban", "", "francisco-pisa", "jeronimo-rodriguez", "violante-santisteban", { nac: { fecha: "1633", lugar: "malaga" }, oficio: { texto: "Marquesa de Cropani" } }],
    ["jeronimo-rodriguez", "Jerónimo", "h", "Rodríguez de Santisteban", "", "violante-santisteban", "", "", { oficio: { texto: "Marqués de Cropani. Caballero de Calatrava" } }],
    ["violante-santisteban", "Violante", "m", "Santisteban", "", "jeronimo-rodriguez"],
    ["manuel-horcasitas", "Manuel Antonio", "h", "Horcasitas", "Horcasitas", "josefa-melo", "pedro-regalado-horcasitas", "gertrudis-horcasitas", { def: { fecha: "1781-02-07" }, boda: { fecha: "1765-06-08", lugar: "madrid" }, oficio: { texto: "Marqués de la Vera" }, historia: "Nació en Madrid. Era viudo cuando se casó con {{josefa-melo|Josefa Matilde}}, que era viuda." }],
    ["josefa-melo", "Josefa Matilde", "m", "Melo de Portugal", "de la Rocha", "manuel-horcasitas", "", "", { nac: { fecha: "1726-03-14" }, def: { fecha: "1782-03-10", lugar: "madrid" }, historia: "Nació en Badajoz. Su padre era brigadier." }],
    ["pedro-regalado-horcasitas", "Pedro Regalado", "h", "Horcasitas", "Salazar", "gertrudis-horcasitas", "simon-horcasitas", "", { def: { fecha: "1727-02-08" }, oficio: { texto: "Contador del Reino. Primer marqués de la Vera" }, historia: "Nació en Castro Urdiales, en Cantabria. Su mujer y él eran primos hermanos." }],
    ["gertrudis-horcasitas", "María Gertrudis", "m", "Horcasitas", "Oleaga", "pedro-regalado-horcasitas", "juan-horcasitas", "josefa-oleaga", { nac: { fecha: "1692-04-07", lugar: "madrid" }, def: { fecha: "1745-04-03" }, historia: "Era hermana de {{juan-francisco-horcasitas|Juan Francisco}}, que también es antepasado nuestro." }],
    ["simon-horcasitas", "Simón", "h", "Horcasitas", "Avellaneda", "", "pascual-horcasitas", "maria-avellaneda", { historia: "Era hermano de {{juan-horcasitas|Juan}}, que también es antepasado nuestro." }]
  ]);

  // Marimón, Velasco y Arróspide: «La casa de la Revilla»
  grupo(DOC, "revilla", [
    ["juan-maria-marimon", "Juan María", "h", "Marimón", "Rabasa de Perellós", "dolores-queri", "jose-antonio-marimon", "josefa-perellos", { nac: { fecha: "1795", ...WI }, def: { fecha: "1838" }, boda: { fecha: "1818" }, oficio: { texto: "General de brigada. Conde de la Revilla" }, historia: "La fecha de nacimiento es de Wikipedia y no cuadra: su padre murió en 1793." }],
    ["dolores-queri", "María Dolores", "m", "Queri", "Peñafiel", "juan-maria-marimon"],
    ["jose-antonio-marimon", "José Antonio", "h", "Marimón", "Boil de Arenós", "josefa-perellos", "juan-antonio-marimon", "josefa-boil", { nac: { fecha: "1734", ...WI }, def: { fecha: "1793" }, boda: { fecha: "1771" }, oficio: { texto: "Conde de la Revilla" } }],
    ["josefa-perellos", "Josefa", "m", "Rabasa de Perellós", "Lanuza", "jose-antonio-marimon"],
    ["juan-antonio-marimon", "Juan Antonio", "h", "Marimón", FV, "josefa-boil", "jose-marimon", "maria-velasco-reguer", { nac: { fecha: "1691" }, def: { fecha: "1756" }, boda: { fecha: "1733" }, oficio: { texto: "Conde de la Revilla" }, historia: "Nació en Barcelona." }],
    ["josefa-boil", "Josefa", "m", "Boil de Arenós", "Figuerola", "juan-antonio-marimon", "", "", { oficio: { texto: "Marquesa de Boil" } }],
    ["jose-marimon", "José", "h", "Marimón", "Corbera", "maria-velasco-reguer", "", "", { nac: { fecha: "1662" }, boda: { fecha: "1686" }, oficio: { texto: "Gobernador general de Cataluña en 1714" }, historia: "Nació en Barcelona. Luchó por Felipe V en Brihuega y Villaviciosa." }],
    ["maria-velasco-reguer", "María", "m", FV, "Reguer", "jose-marimon", "juan-antonio-velasco", "maria-reguer", { def: { fecha: "1732" }, oficio: { texto: "Condesa de la Revilla" } }],
    ["juan-antonio-velasco", "Juan Antonio", "h", FV, "Velasco", "maria-reguer", "pedro-velasco-velasco", "ana-maria-velasco", { def: { fecha: "1678" }, boda: { fecha: "1658" }, oficio: { texto: "Maestre de campo. Conde de la Revilla" } }],
    ["maria-reguer", "María", "m", "Reguer", "Margarit", "juan-antonio-velasco"],
    ["pedro-velasco-velasco", "Pedro", "h", FV, "Velasco", "ana-maria-velasco", "alonso-velasco", "casilda-velasco", { def: { fecha: "1636" }, boda: { fecha: "1609" }, oficio: { texto: "Conde de la Revilla" }, historia: "Se casó con su prima hermana." }],
    ["ana-maria-velasco", "Ana María", "m", "Velasco", "Velasco", "pedro-velasco-velasco", "rodrigo-velasco", "ana-velasco-salinas"],
    ["rodrigo-velasco", "Rodrigo", "h", "Velasco", "Rada", "ana-velasco-salinas"],
    ["ana-velasco-salinas", "Ana", "m", "Velasco", "Salinas", "rodrigo-velasco", "pedro-velasco", "", { historia: "Era hermana de {{alonso-velasco|Alonso}}, que también es antepasado nuestro." }],
    ["alonso-velasco", "Alonso", "h", "Velasco", "Salinas", "casilda-velasco", "pedro-velasco", "", { nac: { fecha: "1558", aprox: true }, def: { fecha: "1620-07" }, boda: { fecha: "1576" }, oficio: { texto: "Embajador en Inglaterra y general de galeras. Primer conde de la Revilla" } }],
    ["casilda-velasco", "Casilda", "m", "Velasco", "", "alonso-velasco", "", "", { def: { fecha: "1604" }, oficio: { texto: "Señora de Ungo" } }],
    ["pedro-velasco", "Pedro", "h", "Velasco", "", "", "", "", { def: { fecha: "1598-03" }, historia: "Su mujer se apellidaba Salinas. No sabemos su nombre." }],
    ["jose-miguel-arrospide", "José Miguel", "h", "Arróspide", "Hevia Quiñones", "damiana-chasco", "ventura-arrospide", "", { oficio: { texto: "Capitán de Caballería" }, historia: "El estudio dice que murió en los sitios de Zaragoza en 1813. No cuadra, porque los sitios fueron en 1808 y 1809. Por eso no ponemos la fecha." }],
    ["damiana-chasco", "Damiana", "m", "Chascó", "Abaitua", "jose-miguel-arrospide"],
    ["ventura-arrospide", "Ventura", "h", "Arróspide", "Zamacona", "", "jose-arrospide-buluaga", "josefa-zamacona", { def: { fecha: "1794" }, oficio: { texto: "Alcalde de Guernica y síndico de Vizcaya" }, historia: "Su mujer se apellidaba Hevia Quiñones. No sabemos su nombre." }],
    ["jose-arrospide-buluaga", "José", "h", "Arróspide", "Buluaga", "josefa-zamacona", "", "", { oficio: { texto: "Alcalde de Guernica" } }],
    ["josefa-zamacona", "Josefa", "m", "Zamacona", "Azqueta", "jose-arrospide-buluaga"]
  ]);

  // Montes, Álvarez y Santa Cruz: Real Academia de la Historia
  grupo(DOC, "rah", [
    ["lorenzo-montes", "Lorenzo", "h", "Montes", "Fernández de la Somera", "agueda-bayon", "francisco-montes", "", { oficio: { texto: "Coronel de Infantería" }, historia: "Nació en San Fernando, en Cádiz." }],
    ["agueda-bayon", "Águeda", "m", "Bayón", "Mogrovejo", "lorenzo-montes", "", "", { historia: "Era de Rueda, en Valladolid." }],
    ["francisco-montes", "Francisco", "h", "Montes", "Pérez", "", "", "", { oficio: { texto: "Teniente general de la Armada" } }],
    ["antonio-alvarez", "Antonio", "h", "Álvarez", "Yáñez", "javiera-alonso", "angel-alvarez-huerta", "maria-yanez", { oficio: { texto: "Gentilhombre del rey" }, estados: { "padres": [DOC, "revilla"] }, historia: "Nació en Medina de Rioseco, en Valladolid. El estudio de la Revilla lo llama Ángel." }],
    ["javiera-alonso", "María Javiera", "m", "Alonso", "Cantón", "antonio-alvarez", "", "", { historia: "Nació en Valderas, en León." }],
    ["pedro-artal-silva", "Pedro Artal", "h", "Silva-Bazán", "Alagón", "cayetana-sarmiento", "jose-silva-meneses", "manuela-alagon", { nac: { fecha: "1703-10-17", estado: DOC, fuente: "nobleza" }, def: { fecha: "1744-10-27", estado: DOC, fuente: "nobleza" }, boda: { fecha: "1729", lugar: "madrid", estado: DOC, fuente: "nobleza" }, oficio: { texto: "Marqués de Santa Cruz" }, historia: "Nació en Cagliari, en Cerdeña, y murió en Montpellier, en Francia. Wikipedia pone que murió un mes antes, el 27 de septiembre.", estados: { "padres": ["confirmado por documento", "nobleza"] } }],
    ["cayetana-sarmiento", "María Cayetana", "m", "Sarmiento", "Dávila", "pedro-artal-silva", "jose-francisco-sarmiento", "leonor-davila", { nac: { fecha: "1707", aprox: true, estado: DOC, fuente: "necrologio" }, def: { fecha: "1756-09-01", lugar: "madrid", estado: DOC, fuente: "necrologio" }, oficio: { texto: "Condesa de Pie de Concha" }, historia: "Algunos papeles la llaman María del Rosario. Murió viuda, con 49 años.", estados: { "padres": ["confirmado por documento", "nobleza"] } }],
    ["vicenta-pacheco", "María Vicenta", "m", "Pacheco", TG, "pedro-zoilo-tellez", "", "", { nac: { fecha: "1735-07-28", ...WI }, historia: "Su marido era tío suyo." }]
  ]);
  grupo(DOC, "revilla", [
    ["angel-alvarez-huerta", "Ángel", "h", "Álvarez", "Huerta", "maria-yanez", "", "", { oficio: { texto: "Corregidor de Valderas, en León" } }],
    ["maria-yanez", "María", "m", "Yáñez", "", "angel-alvarez-huerta"]
  ]);

  // Los Osuna hasta Hernán Cortés: Archivo Histórico de la Nobleza (PARES) y estudio de la casa de Pignatelli
  grupo(DOC, "pares", [
    ["pedro-zoilo-tellez", "Pedro Zoilo", "h", TG, "Pérez de Guzmán", "vicenta-pacheco", "jose-maria-tellez", "francisca-guzman", { nac: { fecha: "1728-06-27", lugar: "madrid" }, def: { fecha: "1787-04-01", lugar: "madrid" }, boda: { fecha: "1753-02-28" }, oficio: { texto: "Teniente general y embajador. Duque de Osuna" }, historia: "Era hermano de {{faustina-tellez|María Faustina}}, que también es antepasada nuestra." }],
    ["francisco-pimentel", "Francisco de Borja", "h", "Pimentel", "Borja", "faustina-tellez", "", "", { nac: { fecha: "1706" }, def: { fecha: "1763" }, boda: { fecha: "1738" }, oficio: { texto: "Conde-duque de Benavente" } }],
    ["faustina-tellez", "María Faustina", "m", TG, "Pérez de Guzmán", "francisco-pimentel", "jose-maria-tellez", "francisca-guzman", { nac: { fecha: "1724", aprox: true }, def: { fecha: "1797" }, historia: "Tuvo cinco hijos. Solo sobrevivió {{josefa-pimentel|María Josefa}}, que se casó con su primo hermano." }],
    ["jose-maria-tellez", "José María", "h", TG, "Benavides", "francisca-guzman", "gaspar-tellez", "ana-benavides", { nac: { fecha: "1685-05-25", lugar: "madrid" }, def: { fecha: "1733-03-18", lugar: "madrid" }, boda: { fecha: "1721-09-21", lugar: "madrid" }, oficio: { texto: "Teniente general y embajador en Francia. Duque de Osuna" } }],
    ["francisca-guzman", "Francisca Bibiana", "m", "Pérez de Guzmán", "Silva", "jose-maria-tellez", "", "", { nac: { fecha: "1706" }, def: { fecha: "1748" } }],
    ["gaspar-tellez", "Gaspar", "h", TG, "Sandoval", "ana-benavides", "juan-tellez-iv", "isabel-sandoval", { nac: { fecha: "1625-05-25", lugar: "madrid" }, def: { fecha: "1694-06-02" }, boda: { fecha: "1672", ...WI }, oficio: { texto: "Virrey de Cataluña y gobernador de Milán. Duque de Osuna" } }],
    ["ana-benavides", "Ana Antonia", "m", "Benavides", "Ponce de León", "gaspar-tellez", "", "", { nac: { fecha: "1653" }, def: { fecha: "1707" }, oficio: { texto: "Marquesa de Frómista" } }],
    ["juan-tellez-iv", "Juan", "h", TG, "Enríquez de Ribera", "isabel-sandoval", "pedro-tellez-iii", "catalina-ribera", { nac: { fecha: "1597-11" }, def: { fecha: "1656-10-12" }, boda: { fecha: "1617" }, oficio: { texto: "Virrey de Sicilia. Duque de Osuna" }, historia: "Nació en el castillo de Peñafiel, en Valladolid. Murió en Palermo. Era bisnieto de {{hernan-cortes|Hernán Cortés}}." }],
    ["isabel-sandoval", "Isabel", "m", "Sandoval", "Padilla", "juan-tellez-iv", "", "", { def: { fecha: "1658" }, historia: "Era hija del duque de Uceda." }],
    ["pedro-tellez-iii", "Pedro", "h", TG, "Velasco", "catalina-ribera", "juan-tellez-ii", "ana-velasco-tovar", { nac: { fecha: "1574-12-17", lugar: "osuna" }, def: { fecha: "1624-09-24" }, boda: { fecha: "1594", lugar: "sevilla" }, oficio: { texto: "Virrey de Sicilia y de Nápoles. Duque de Osuna" }, historia: "Lo llamaban el Gran Duque de Osuna. Su consejero fue Francisco de Quevedo. Murió preso." }],
    ["catalina-ribera", "Catalina", "m", "Enríquez de Ribera", "Cortés", "pedro-tellez-iii", "fernando-ribera", "juana-cortes", { def: { fecha: "1635-11-30", lugar: "osuna" }, historia: "Era nieta de {{hernan-cortes|Hernán Cortés}}. La carta en la que su abuela la llama «mi nieta» y la escritura de su dote se guardan en Toledo, en el Archivo de la Nobleza." }],
    ["fernando-ribera", "Fernando", "h", "Enríquez de Ribera", "", "juana-cortes", "", "", { nac: { fecha: "1527", estado: DOC, fuente: "pignatelli" }, def: { fecha: "1592", estado: DOC, fuente: "pignatelli" }, boda: { fecha: "1564-01-22", lugar: "sevilla", estado: DOC, fuente: "pignatelli" }, oficio: { texto: "Duque de Alcalá de los Gazules" }, historia: "La Fundación Medinaceli da otras fechas: dice que se casó el 2 de enero de 1564 y que murió en Sevilla el 29 de abril de 1594." }],
    ["juana-cortes", "Juana", "m", "Cortés", "Zúñiga", "fernando-ribera", "hernan-cortes", "juana-zuniga", { nac: { fecha: "1538", lugar: "mexico" }, def: { fecha: "1583-12-02", lugar: "sevilla" }, historia: "Nació en Nueva España y vino con su madre en 1550. Su estatua está en la Cartuja de Sevilla. Otro estudio dice que nació en 1536 y murió en 1596, y la Fundación Medinaceli, que murió el 27 de mayo de 1588." }],
    ["hernan-cortes", "Hernán", "h", "Cortés", "Pizarro", "juana-zuniga", "", "", { nac: { fecha: "1485", aprox: true }, def: { fecha: "1547-12-02", estado: DOC, fuente: "pignatelli" }, boda: { fecha: "1529-04", estado: DOC, fuente: "pignatelli" }, lugares: ["mexico", "sevilla"], oficio: { texto: "Conquistador de México. Marqués del Valle de Oaxaca", estado: DOC, fuente: "pignatelli" }, historia: "Nació en Medellín, en Badajoz. Se casó en Béjar con {{juana-zuniga|Juana de Zúñiga}}, su segunda mujer. Murió en Castilleja de la Cuesta, junto a Sevilla." }],
    ["juana-zuniga", "Juana", "m", "Zúñiga", "Arellano", "hernan-cortes", "", "", { def: { fecha: "1579-09-08", lugar: "sevilla" }, lugares: ["mexico"], historia: "Nació en Yanguas, en Soria. Vivió en Nueva España hasta 1550. En 1574, en Sevilla, firmó una carta de donación para {{catalina-ribera|Catalina}}, a la que llama «mi nieta»." }],
    ["juan-tellez-ii", "Juan", "h", TG, "Guzmán", "ana-velasco-tovar", "pedro-tellez-i", "leonor-guzman", { nac: { fecha: "1554-10-20", lugar: "osuna" }, def: { fecha: "1600-11-25" }, boda: { fecha: "1570" }, oficio: { texto: "Duque de Osuna" } }],
    ["ana-velasco-tovar", "Ana María", "m", "Velasco", "", "juan-tellez-ii", "", "", { nac: { fecha: "1554" }, historia: "Su padre era condestable de Castilla." }],
    ["pedro-tellez-i", "Pedro", "h", TG, "de la Cueva", "leonor-guzman", "juan-tellez-santo", "maria-cueva", { nac: { fecha: "1537", lugar: "osuna" }, def: { fecha: "1590-09" }, boda: { fecha: "1552", ...WI }, oficio: { texto: "Primer duque de Osuna" }, estados: { "padres": ["confirmado por documento", "pares"] } }],
    ["leonor-guzman", "Leonor Ana", "m", "Guzmán", "Aragón", "pedro-tellez-i", "", "", { nac: { fecha: "1537" }, def: { fecha: "1573" } }]
  ]);

  // Lo que hoy solo da Wikipedia
  grupo("probable", "wikipedia", [
    ["juan-tellez-santo", "Juan", "h", TG, "Velasco", "maria-cueva", "", "", { firme: "pares", nac: { fecha: "1494-04-25", lugar: "osuna" }, def: { fecha: "1558-05-19", lugar: "osuna" }, oficio: { texto: "Conde de Ureña" }, historia: "Lo llamaban el Santo. Fundó la Universidad de Osuna." }],
    ["maria-cueva", "María", "m", "de la Cueva", "Toledo", "juan-tellez-santo", "", "", { firme: "pares", def: { fecha: "1566" }, historia: "Era hija del segundo duque de Alburquerque." }],

    ["jose-silva-meneses", "José", "h", "Silva", "Masibradi", "manuela-alagon", "pedro-felix-silva", "elena-cordoba", { firme: "nobleza" }],
    ["manuela-alagon", "Manuela", "m", "Alagón", "Pimentel", "jose-silva-meneses", "artal-alagon", "ana-pimentel-benavides", { firme: "nobleza", oficio: { texto: "Marquesa de Villasor" } }],
    ["pedro-felix-silva", "Pedro Félix José", "h", "Silva", "Meneses", "elena-cordoba", "", "", { firme: "nobleza", nac: { fecha: "1642-05-30", estado: "confirmado por documento", fuente: "basemed" }, boda: { fecha: "1660" }, oficio: { texto: "Conde de Cifuentes" }, historia: "Fue gobernador de Orán y virrey de Valencia." }],
    ["elena-cordoba", "Elena", "m", "Masibradi", FC, "pedro-felix-silva", "", "", { firme: "nobleza", historia: "En los papeles sale también como Elena de Córdoba." }],
    ["artal-alagon", "Artal", "h", "Alagón", "", "ana-pimentel-benavides", "", "", { firme: "nobleza", def: { fecha: "1711" }, oficio: { texto: "Marqués de Villasor" }, historia: "Hizo testamento en Barcelona el 23 de julio de 1711." }],
    ["ana-pimentel-benavides", "Ana María Nicolasa", "m", "Pimentel de Benavides", "Bazán", "artal-alagon", "", "", { firme: "basemed", def: { fecha: "1681" } }],
    ["jose-francisco-sarmiento", "José Francisco", "h", "Sarmiento", "Velasco", "leonor-davila", "jose-salvador-sarmiento", "victoria-velasco", { firme: "nobleza", nac: { fecha: "1681-08-12", lugar: "madrid" }, def: { fecha: "1725-12-21", lugar: "madrid" }, boda: { fecha: "1702-02-23", lugar: "madrid" }, oficio: { texto: "Conde de Pie de Concha" }, historia: "Tuvo diez hijos." }],
    ["leonor-davila", "María Leonor", "m", "Dávila", "Zúñiga", "jose-francisco-sarmiento", "francisco-melchor-davila", "luisa-lopez-zuniga", { firme: "nobleza", nac: { fecha: "1684-10-02", lugar: "madrid" }, def: { fecha: "1749-10-24" }, oficio: { texto: "Marquesa de Arcicóllar" } }],
    ["jose-salvador-sarmiento", "José Salvador", "h", "Sarmiento", "", "victoria-velasco", "", "", { firme: "nobleza", nac: { fecha: "1662" }, def: { fecha: "1681" }, boda: { fecha: "1676", lugar: "madrid" }, oficio: { texto: "Conde de Pie de Concha" }, historia: "Murió con 19 años, el mismo año en que nació su hijo." }],
    ["victoria-velasco", "María Victoria", "m", "Velasco", "Carvajal", "jose-salvador-sarmiento", "", "", { firme: "nobleza", nac: { fecha: "1664-04-12" }, def: { fecha: "1731-10-10" }, historia: "Nació en Jódar, en Jaén." }],
    ["francisco-melchor-davila", "Francisco Melchor", "h", "Dávila", "Zúñiga", "luisa-lopez-zuniga", "", "", { firme: "nobleza", def: { fecha: "1695" }, oficio: { texto: "Marqués de Loriana" } }],
    ["luisa-lopez-zuniga", "María Luisa", "m", "López de Zúñiga", "Dávila", "francisco-melchor-davila", "", "", { firme: "nobleza", historia: "Una ficha del archivo la llama María Luisa Fernández Dávila Zúñiga." }],

    ["manuel-waldstein", "Manuel Filiberto", "h", "Waldstein", "", "mariana-liechtenstein", "francisco-waldstein", "johanna-trauttmansdorff", { firme: "ndb", nac: { fecha: "1731" }, def: { fecha: "1775" }, oficio: { texto: "Conde de Waldstein" }, estados: { "su madre, Johanna": ["probable", "wikipedia"] } }],
    ["mariana-liechtenstein", "Mariana Teresa", "m", "Liechtenstein", "", "manuel-waldstein", "manuel-liechtenstein", "ana-dietrichstein", { firme: "nobleza", nac: { fecha: "1738" }, def: { fecha: "1814" } }],
    ["francisco-waldstein", "Francisco de Paula", "h", "Waldstein Wartenberg", "", "johanna-trauttmansdorff", "francisco-jose-waldstein", "maria-czernin", { firme: "ndb", estados: { "pareja": ["probable", "wikipedia"], "padres": ["probable", "wikipedia"] } }],
    ["johanna-trauttmansdorff", "Johanna", "m", "Trauttmansdorff", "", "francisco-waldstein", "franz-trauttmansdorff", "leonor-trauttmansdorff"],
    ["manuel-liechtenstein", "Manuel", "h", "Liechtenstein", "", "ana-dietrichstein", "felipe-liechtenstein", "cristina-lowenstein", { firme: "nobleza", estados: { "padres": ["probable", "wikipedia"] } }],
    ["ana-dietrichstein", "María Ana Antonia", "m", "Dietrichstein", "", "manuel-liechtenstein", "karl-dietrichstein", "teresa-trauttmansdorff", { firme: "nobleza", estados: { "padres": ["probable", "wikipedia"] } }],
    ["francisco-jose-waldstein", "Francisco José", "h", "Waldstein Wartenberg", "", "maria-czernin"],
    ["maria-czernin", "María Marketa", "m", "Czernin", "", "francisco-jose-waldstein"],
    ["franz-trauttmansdorff", "Franz Wenzel", "h", "Trauttmansdorff", "", "leonor-trauttmansdorff"],
    ["leonor-trauttmansdorff", "María Leonor", "m", "Trauttmansdorff", "", "franz-trauttmansdorff"],
    ["felipe-liechtenstein", "Felipe Erasmo", "h", "Liechtenstein", "", "cristina-lowenstein"],
    ["cristina-lowenstein", "Cristina", "m", "Löwenstein Wertheim", "", "felipe-liechtenstein"],
    ["karl-dietrichstein", "Karl Magnus", "h", "Dietrichstein", "", "teresa-trauttmansdorff"],
    ["teresa-trauttmansdorff", "Ana Teresa", "m", "Trauttmansdorff", "", "karl-dietrichstein"],

    ["melchor-viedma", "Melchor Francisco", "h", "Viedma", "Quesada", "catalina-mazuelo"],
    ["catalina-mazuelo", "Catalina", "m", "Mazuelo", "Serrano", "melchor-viedma"],

    // Condes de Luque y marqueses de Algarinejo
    ["cristobal-cordoba-barradas", "Cristóbal Rafael", "h", FC, "Pérez de Barradas", "carmen-rojas-narvaez", "francisco-paula-cordoba", "leonor-barradas", { firme: "luque", nac: { fecha: "1761-02-27", estado: "probable", fuente: "wikipedia" }, def: { fecha: "1833-04-27", lugar: "granada" }, boda: { fecha: "1801-08", lugar: "antequera", estado: "probable", fuente: "wikipedia" }, oficio: { texto: "Conde de Luque y marqués de Algarinejo" }, historia: "Nació en Guadix, en Granada. Se casó tres veces. {{carmen-rojas-narvaez|María del Carmen}} fue la segunda." }],
    ["carmen-rojas-narvaez", "María del Carmen", "m", "Rojas", "Narváez", "cristobal-cordoba-barradas", "jose-maria-rojas", "teresa-narvaez", { firme: "luque", nac: { fecha: "1785", estado: "probable", fuente: "wikipedia" }, def: { fecha: "1812", estado: "probable", fuente: "wikipedia" }, estados: { "padres": ["probable", "wikipedia"] } }],
    ["jose-maria-rojas", "José María", "h", "Rojas", "del Rosal", "teresa-narvaez"],
    ["teresa-narvaez", "María Teresa", "m", "Narváez", "Chacón", "jose-maria-rojas"],
    ["francisco-paula-cordoba", "Francisco de Paula", "h", FC, "Venegas de Córdoba", "leonor-barradas", "cristobal-cordoba-ordonez", "vicenta-venegas", { firme: "luque", boda: { fecha: "1754" }, nac: { fecha: "1739-09-10" }, def: { fecha: "1796-12-16", estado: "probable", fuente: "wikipedia" }, oficio: { texto: "Conde de Luque" }, historia: "Juntó los títulos de su padre y de su madre: Algarinejo, Cardeñosa, Luque y Valenzuela. Nació en Algarinejo y murió en Loja, en Granada. Su partida de nacimiento se guarda en el Archivo de la Nobleza." }],
    ["leonor-barradas", "Leonor", "m", "Pérez de Barradas", FH, "francisco-paula-cordoba", "", "", { firme: "luque", def: { fecha: "1763" } }],
    ["cristobal-cordoba-ordonez", "Cristóbal Rafael", "h", FC, "Ordóñez", "vicenta-venegas", "juan-andres-cordoba", "ana-ordonez", { firme: "luque", nac: { fecha: "1707-05", lugar: "granada" }, def: { fecha: "1785-07-23", estado: "confirmado por documento", fuente: "reyes" }, boda: { fecha: "1731-10-09", estado: "confirmado por documento", fuente: "reyes" }, oficio: { texto: "Marqués de Algarinejo y de Cardeñosa", estado: "confirmado por documento", fuente: "reyes" }, historia: "Hacia 1745 empezó el pleito para separarse de su mujer. En 1752 todavía no se había resuelto." }],
    ["vicenta-venegas", "María Vicenta", "m", EV, "", "cristobal-cordoba-ordonez", "francisco-antonio-venegas", "josefa-venegas", { firme: "luque", nac: { fecha: "1718-01-02", lugar: "granada", estado: "probable", fuente: "wikipedia" }, def: { fecha: "1786", estado: "probable", fuente: "wikipedia" }, oficio: { texto: "Condesa de Luque y marquesa de Valenzuela", estado: "confirmado por documento", fuente: "reyes" }, historia: "Se casó con 13 años. A mediados de la década de 1740 su marido y ella pleiteaban para separarse." }],
    ["juan-andres-cordoba", "Juan Andrés", "h", FC, "Morales", "ana-ordonez", "luis-cordoba-coronel", "leonor-morales", { firme: "luque", nac: { fecha: "1674" }, def: { fecha: "1743" }, boda: { fecha: "1704" }, oficio: { texto: "Marqués de Algarinejo" } }],
    ["ana-ordonez", "Ana Dorotea", "m", "Ordóñez de Villaquirán", "Portocarrero", "juan-andres-cordoba", "", "", { firme: "luque", def: { fecha: "1752-04-14", estado: "probable", fuente: "wikipedia" }, oficio: { texto: "Marquesa de Cardeñosa" }, historia: "Hizo testamento en 1752 y dejó un señorío, el del Asmesnal, a su segundo hijo, Luis. Buscarle novia a Luis llevó siete años, y se conservan las cartas. Un estudio la llama Ordóñez Portocarrero de Chaves y Guzmán; el Archivo de la Nobleza, Ordóñez López de Chaves." }],
    ["luis-cordoba-coronel", "Luis", "h", FC, "Coronel", "leonor-morales", "juan-cordoba-lison", "francisca-coronel", { firme: "luque", nac: { fecha: "1651" }, def: { fecha: "1716" }, boda: { fecha: "1673", estado: "probable", fuente: "wikipedia" }, oficio: { texto: "Marqués de Algarinejo" } }],
    ["leonor-morales", "Leonor", "m", "Morales", FC, "luis-cordoba-coronel", "", "", { firme: "luque", nac: { fecha: "1647" }, oficio: { texto: "Señora de Zuheros" } }],
    ["juan-cordoba-lison", "Juan", "h", FC, "Lisón", "francisca-coronel", "luis-cordoba-espinosa", "mariana-lison", { firme: "luque", nac: { fecha: "1625" }, def: { fecha: "1704" }, boda: { fecha: "1649" }, oficio: { texto: "Primer marqués de Algarinejo" } }],
    ["francisca-coronel", "Francisca", "m", "Coronel", "Salcedo", "juan-cordoba-lison", "", "", { firme: "luque", nac: { fecha: "1629" }, def: { fecha: "1687" } }],
    ["luis-cordoba-espinosa", "Luis", "h", FC, "Espinosa", "mariana-lison", "juan-cordoba-cordoba", "francisca-espinosa", { firme: "luque", nac: { fecha: "1601" }, def: { fecha: "1648" }, historia: "El Archivo de la Nobleza lo llama Fernández de Córdoba Bustamante. No está claro quiénes eran sus padres.", estados: { "padres": ["probable", "wikipedia"] } }],
    ["mariana-lison", "Mariana", "m", "Lisón", "", "luis-cordoba-espinosa", "", "", { firme: "luque", def: { fecha: "1641" }, oficio: { texto: "Señora de Algarinejo" } }],
    ["juan-cordoba-cordoba", "Juan", "h", FC, "Córdoba", "francisca-espinosa", "", "", { historia: "No estaba casado con {{francisca-espinosa|Francisca}}, la madre de su hijo." }],
    ["francisca-espinosa", "Francisca", "m", "Espinosa", "Navarrete", "juan-cordoba-cordoba"],
    ["francisco-antonio-venegas", "Francisco Antonio", "h", EV, FC, "josefa-venegas", "carlos-venegas", "", { firme: "luque", nac: { fecha: "1688-01-29" }, def: { fecha: "1727" }, boda: { fecha: "1712-09-11", lugar: "cordoba" }, oficio: { texto: "Marqués de Valenzuela" }, historia: "Nació en Priego de Córdoba. Se casó con su prima." }],
    ["josefa-venegas", "María Josefa", "m", EV, "Sucre", "francisco-antonio-venegas", "", "", { firme: "luque", nac: { fecha: "1698" }, def: { fecha: "1742" } }],
    ["carlos-venegas", "Carlos José", "h", EV, "Villegas", "", "rodrigo-venegas", "maria-villegas", { firme: "luque", historia: "Su mujer se llamaba Ana Lorenza Fernández de Córdoba Lasso de Castilla." }],
    ["rodrigo-venegas", "Rodrigo Matías", "h", EV, "Aguayo", "maria-villegas", "egas-venegas", "felipa-aguayo", { firme: "rahmas", nac: { fecha: "1635-03", lugar: "granada" }, def: { fecha: "1684-08-22", estado: "probable", fuente: "wikipedia" }, boda: { fecha: "1655-07-24", lugar: "ecija", estado: "probable", fuente: "wikipedia" }, oficio: { texto: "Conde de Luque" }, historia: "Acogió como paje, cuando era un niño huérfano, al historiador Luis de Salazar y Castro." }],
    ["maria-villegas", "María", "m", "Villegas", "Eraso", "rodrigo-venegas", "", "", { firme: "luque", nac: { fecha: "1630" }, def: { fecha: "1676-12-25", estado: "probable", fuente: "wikipedia" } }],
    ["egas-venegas", "Egas Salvador", "h", "Venegas de Córdoba", "", "felipa-aguayo", "", "", { firme: "rahmas", boda: { fecha: "1626-08-01", lugar: "cordoba", estado: "probable", fuente: "wikipedia" }, oficio: { texto: "Primer conde de Luque" }, historia: "Se casó con su sobrina." }],
    ["felipa-aguayo", "Felipa", "m", "Manrique de Aguayo", "", "egas-venegas", "", "", { firme: "rahmas", historia: "La Academia de la Historia la llama María." }]
  ]);

  // Villacís, señores de Moreda y condes de Peñaflor: «El linaje sevillano de Villacís», páginas 9 a 22 y 52 a 56
  grupo(DOC, "villacis", [
    ["francisco-santillan", "Francisco Ignacio", "h", "Fernández de Santillán", "Lasso de la Vega", "ines-villacis", "alonso-santillan", "mariana-lasso", { nac: { fecha: "1679-04", lugar: "sevilla" }, def: { fecha: "1734-09", lugar: "sevilla" }, boda: { fecha: "1704-08-03", lugar: "sevilla" }, oficio: { texto: "Marqués de la Motilla" }, historia: "Lo bautizaron el 26 de abril de 1679. Murió dos meses antes de que naciera su hijo {{ignacio-santillan|Ignacio José}}." }],
    ["ines-villacis", "Inés Josefa", "m", "Villacís", "Irigoyen", "francisco-santillan", "pedro-jose-villacis", "francisca-irigoyen", { nac: { fecha: "1691-11-19", lugar: "sevilla" }, def: { fecha: "1776-12", lugar: "sevilla" }, oficio: { texto: "Señora de Moreda y Pozoblanco" }, historia: "Se casó con 12 años. Tuvo diez hijos y vivió 85 años." }],
    ["alonso-santillan", "Alonso", "h", "Fernández de Santillán", "Villegas", "mariana-lasso", "francisco-santillan-quesada", "ana-villegas", { lugares: ["sevilla"], oficio: { texto: "Marqués de la Motilla" } }],
    ["mariana-lasso", "Mariana", "m", "Lasso de la Vega", "Barba", "alonso-santillan", "antonio-lasso-barba", "isabel-lasso-barba", { lugares: ["sevilla"], historia: "Nació en Carmona, en Sevilla." }],
    ["francisco-santillan-quesada", "Francisco", "h", "Fernández de Santillán", "Quesada", "ana-villegas", "", "", { lugares: ["sevilla"], oficio: { texto: "Primer marqués de la Motilla" }, historia: "Carlos II le dio el título en 1679." }],
    ["ana-villegas", "Ana Mencía", "m", "Villegas", "Bocanegra", "francisco-santillan-quesada", "", "", { lugares: ["sevilla"] }],
    ["antonio-lasso-barba", "Antonio", "h", "Lasso de la Vega", "Barba", "isabel-lasso-barba", "", "", { lugares: ["sevilla"], oficio: { texto: "Regidor y alguacil mayor de Carmona" } }],
    ["isabel-lasso-barba", "Isabel", "m", "Lasso de la Vega", "Barba", "antonio-lasso-barba", "", "", { lugares: ["sevilla"], historia: "Era de Carmona, en Sevilla." }],
    ["pedro-jose-villacis", "Pedro José", "h", "Villacís", "Saavedra", "francisca-irigoyen", "melchor-villacis", "ines-manrique", { nac: { fecha: "1665-07-08", lugar: "sevilla" }, def: { fecha: "1692-11", lugar: "sevilla" }, boda: { fecha: "1689-12-08", lugar: "sevilla" }, oficio: { texto: "Señor de Moreda y Pozoblanco. Caballero de Calatrava" }, historia: "Murió con 27 años, cuatro meses después que su mujer. Su hija {{ines-villacis|Inés}} no había cumplido uno." }],
    ["francisca-irigoyen", "María Francisca", "m", "Irigoyen", "Saavedra", "pedro-jose-villacis", "martin-ignacio-irigoyen", "francisca-figueroa", { nac: { fecha: "1664-11", lugar: "sevilla" }, def: { fecha: "1692-07", lugar: "sevilla" }, historia: "La bautizaron el 8 de noviembre de 1664." }],
    ["martin-ignacio-irigoyen", "Martín Ignacio", "h", "Irigoyen", "Carranza", "francisca-figueroa", "martin-francisco-irigoyen", "ana-carranza", { lugares: ["sevilla"] }],
    ["francisca-figueroa", "Francisca", "m", "Figueroa Saavedra", "Mexía", "martin-ignacio-irigoyen", "alvaro-figueroa", "maria-mexia", { lugares: ["sevilla"] }],
    ["martin-francisco-irigoyen", "Martín Francisco", "h", "Irigoyen", "", "ana-carranza"],
    ["ana-carranza", "Ana", "m", "Carranza", "", "martin-francisco-irigoyen"],
    ["alvaro-figueroa", "Álvaro", "h", "Figueroa", "Saavedra", "maria-mexia", "", "", { oficio: { texto: "Señor de Palmaraya" }, historia: "Se casó con su sobrina {{maria-mexia|María}}." }],
    ["maria-mexia", "María", "m", "Mexía", "", "alvaro-figueroa", "", "", { lugares: ["sevilla"] }],
    ["melchor-villacis", "Melchor", "h", "Villacís", "Quijada", "ines-manrique", "pedro-villacis-conde", "elvira-quijada", { nac: { fecha: "1637-02" }, def: { fecha: "1706-02", lugar: "sevilla" }, boda: { fecha: "1664-06-02", lugar: "sevilla" }, oficio: { texto: "Maestre de campo y gobernador de Ciudad Rodrigo" }, historia: "Nació en Valladolid. Gobernó Ciudad Rodrigo más de un siglo antes de que otro pariente nuestro, Andrés Pérez de Herrasti, la defendiera de los franceses." }],
    ["ines-manrique", "Inés Ignacia", "m", "Manrique de Saavedra", "Cárdenas", "melchor-villacis", "juan-cardenas-saavedra", "ines-jacinta-manrique", { nac: { fecha: "1642-08", lugar: "sevilla" }, def: { fecha: "1689-08", lugar: "sevilla" }, oficio: { texto: "Señora de Moreda y Pozoblanco" } }],
    ["juan-cardenas-saavedra", "Juan", "h", "Cárdenas", "Saavedra", "ines-jacinta-manrique", "juan-saavedra-marmolejo", "mariana-cardenas", { lugares: ["sevilla"], oficio: { texto: "Señor de Moreda y Pozoblanco" } }],
    ["ines-jacinta-manrique", "Inés Jacinta", "m", "Manrique", "Quadros", "juan-cardenas-saavedra", "antonio-manrique", "jacinta-quadros", { lugares: ["sevilla"], historia: "Nació en Pilas, en Sevilla." }],
    ["juan-saavedra-marmolejo", "Juan", "h", "Saavedra", "Marmolejo", "mariana-cardenas"],
    ["mariana-cardenas", "Mariana", "m", "Cárdenas", "Luján", "juan-saavedra-marmolejo", "pedro-cardenas-benavides", "luisa-lujan", { oficio: { texto: "Señora de Moreda y Pozoblanco" }, historia: "En los papeles sale como Cárdenas Guzmán y Benavides." }],
    ["pedro-cardenas-benavides", "Pedro", "h", "Cárdenas", "Benavides", "luisa-lujan", "", "", { oficio: { texto: "Señor de Moreda y Pozoblanco" } }],
    ["luisa-lujan", "Luisa", "m", "Luján", "", "pedro-cardenas-benavides"],
    ["antonio-manrique", "Antonio", "h", "Manrique de Lara", "", "jacinta-quadros", "", "", { oficio: { texto: "Caballero de Santiago" } }],
    ["jacinta-quadros", "Jacinta", "m", "Quadros", "", "antonio-manrique", "", "", { oficio: { texto: "Señora de la Torre de Quadros" } }],

    ["pedro-villacis-conde", "Pedro", "h", "Villacís", "Enríquez", "elvira-quijada", "francisco-villacis-conde", "maria-enriquez-saavedra", { nac: { fecha: "1597-12", lugar: "sevilla" }, def: { fecha: "1681-07-14", lugar: "sevilla" }, oficio: { texto: "Conde de Peñaflor. Caballero de Santiago" } }],
    ["elvira-quijada", "Elvira", "m", "Quijada de Villamizar", "Ocampo", "pedro-villacis-conde", "pedro-villamizar", "maria-quijada", { nac: { fecha: "1599-07" }, oficio: { texto: "Señora de Villagarcía de Campos" }, historia: "La bautizaron en León el 1 de julio de 1599. En 1673 ya había muerto." }],
    ["pedro-villamizar", "Pedro", "h", "Villamizar", "", "maria-quijada", "", "", { oficio: { texto: "Señor de Nava de los Oteros" }, historia: "Los Villamizar tenían en León una casa con torre." }],
    ["maria-quijada", "María", "m", "Quijada", "Ocampo", "pedro-villamizar"],
    ["francisco-villacis-conde", "Francisco", "h", "Villacís", "Lasso de la Vega", "maria-enriquez-saavedra", "pedro-villacis-iv", "beatriz-lasso", { nac: { fecha: "1566-06", lugar: "sevilla" }, boda: { fecha: "1595-08-20", lugar: "sevilla" }, oficio: { texto: "Primer conde de Peñaflor. Corregidor de Madrid, Toledo y Segovia" }, historia: "Presidió la Casa de la Contratación de Sevilla, que llevaba el comercio con América. En 1643 lo nombraron consejero de Indias." }],
    ["maria-enriquez-saavedra", "María", "m", "Enríquez de Saavedra", "", "francisco-villacis-conde", "juan-saavedra-turquillo", "francisca-enriquez-sandoval", { nac: { fecha: "1575-05", lugar: "sevilla" }, historia: "Murió en Toledo. También la llamaban María de Guzmán." }],
    ["juan-saavedra-turquillo", "Juan", "h", "Saavedra", "Tavera", "francisca-enriquez-sandoval", "rodrigo-saavedra", "ines-tavera", { lugares: ["sevilla"], oficio: { texto: "Caballero de Santiago" }, historia: "Lo llamaban el Turquillo." }],
    ["francisca-enriquez-sandoval", "Francisca", "m", "Enríquez de Sandoval", "Rojas", "juan-saavedra-turquillo", "diego-sandoval", "ines-vivero", { lugares: ["jaen"], historia: "Nació en Jaén." }],
    ["rodrigo-saavedra", "Rodrigo", "h", "Saavedra", "", "ines-tavera", "", "", { historia: "Era hijo de los primeros condes del Castellar." }],
    ["ines-tavera", "Inés", "m", "Tavera", "Mendoza", "rodrigo-saavedra"],
    ["diego-sandoval", "Diego", "h", "Sandoval", "Rojas", "ines-vivero"],
    ["ines-vivero", "Inés", "m", "Vivero", "", "diego-sandoval"],

    ["pedro-villacis-iv", "Pedro", "h", "Villacís", "Ponce de León", "beatriz-lasso", "francisco-villacis-iii", "isabel-ponce-guzman", { def: { fecha: "1585" }, boda: { fecha: "1565-06-07", lugar: "sevilla" }, lugares: ["sevilla"], oficio: { texto: "Señor de Argamasilla" }, historia: "En 1585 mandó hacer una plaza delante de su casa. Es la plaza de Villasís de Sevilla." }],
    ["beatriz-lasso", "Beatriz", "m", "Lasso de la Vega", "Nebreda", "pedro-villacis-iv", "gonzalo-cespedes", "ines-nebreda", { lugares: ["sevilla"], historia: "Nació en Sevilla y aún vivía en 1622." }],
    ["gonzalo-cespedes", "Gonzalo", "h", "Céspedes", "Lasso de la Vega", "ines-nebreda", "pedro-cespedes", "beatriz-lasso-abreu", { lugares: ["sevilla"], oficio: { texto: "Primer señor de Carrión de los Céspedes" } }],
    ["ines-nebreda", "Inés", "m", "Nebreda", "Villegas", "gonzalo-cespedes", "alonso-nebreda", "maria-villegas-burgos"],
    ["alonso-nebreda", "Alonso", "h", "Nebreda", "", "maria-villegas-burgos", "", "", { historia: "Era de Burgos." }],
    ["maria-villegas-burgos", "María", "m", "Villegas", "", "alonso-nebreda", "", "", { historia: "Era de Burgos." }],
    ["pedro-cespedes", "Pedro", "h", "Céspedes", "Rodríguez", "beatriz-lasso-abreu", "juan-cespedes", "olalla-rodriguez"],
    ["beatriz-lasso-abreu", "Beatriz", "m", "Lasso de la Vega", "Abreu", "pedro-cespedes", "gonzalo-marmolejo", "violante-abreu"],
    ["juan-cespedes", "Juan", "h", "Céspedes", "", "olalla-rodriguez", "juan-cespedes-tuerto", "", { oficio: { texto: "Comendador de Monesterio, de la Orden de Santiago" } }],
    ["olalla-rodriguez", "Olalla", "m", "Rodríguez", "", "juan-cespedes"],
    ["juan-cespedes-tuerto", "Juan", "h", "Céspedes", "", "", "", "", { oficio: { texto: "Comendador de Mirabel, de la Orden de Santiago" }, historia: "Lo llamaban el Tuerto." }],
    ["gonzalo-marmolejo", "Gonzalo", "h", "Díaz Marmolejo", "", "violante-abreu", "", "", { lugares: ["sevilla"], oficio: { texto: "Veinticuatro de Sevilla" } }],
    ["violante-abreu", "Violante", "m", "Abreu", "", "gonzalo-marmolejo"],
    ["francisco-villacis-iii", "Francisco", "h", "Villacís", "Menchaca", "isabel-ponce-guzman", "pedro-villacis-tesorero", "elena-menchaca", { lugares: ["sevilla"], oficio: { texto: "Señor de Argamasilla" }, notaVida: "Vivía en 1542 y ya había muerto en noviembre de 1545.", historia: "En 1532 ganó un pleito para que lo reconocieran como hidalgo." }],
    ["isabel-ponce-guzman", "Isabel", "m", "Ponce de León", "Guzmán", "francisco-villacis-iii", "luis-guzman-cadoso", "isabel-orta", { lugares: ["sevilla"], historia: "Nació en Sevilla." }],
    ["pedro-villacis-tesorero", "Pedro", "h", "Villacís", "", "elena-menchaca", "villacis-zamora", "", { def: { fecha: "1534-02" }, lugares: ["sevilla"], oficio: { texto: "Tesorero de la Inquisición con los Reyes Católicos" }, historia: "Fue el primer Villacís que se fue a Sevilla. Le sacaron una copla: «Judío de nariz larga, paga la farda». La farda era un impuesto. Está enterrado en Olmedo, en Valladolid." }],
    ["elena-menchaca", "Elena", "m", "Menchaca", "Torres", "pedro-villacis-tesorero", "juan-menchaca", "catalina-torres", { historia: "Se casó en Valladolid. En 1554, ya viuda, dejó parte de sus bienes a su segundo hijo con la condición de que se apellidara Menchaca." }],
    ["villacis-zamora", "Pedro", "h", "Villacís", "", "", "", "", { historia: "Era de Zamora. Es el primer Villacís del que hay noticia. Unos papeles lo llaman Pedro y otros Francisco." }],
    ["juan-menchaca", "Juan", "h", "Sánchez de Menchaca", "", "catalina-torres", "", "", { oficio: { texto: "Escribano de la Chancillería de Valladolid" }, historia: "Era de Lequeitio, en Vizcaya." }],
    ["catalina-torres", "Catalina", "m", "Torres", "", "juan-menchaca"]
  ]);

  // Hasta Enrique II, según el mismo estudio. Pendiente: que Pedro el Bayo fuera hijo del Póstumo
  grupo("probable", "villacis", [
    ["luis-guzman-cadoso", "Luis", "h", "Guzmán", "Ponce de León", "isabel-orta", "pedro-guzman-bayo", "isabel-ponce-arcos", { lugares: ["sevilla"], oficio: { texto: "Señor del Cadoso" } }],
    ["isabel-orta", "Isabel", "m", "Orta", "", "luis-guzman-cadoso", "", "", { historia: "Había muerto ya en 1532. Otros libros ponen en su lugar a Inés de Sotomayor, pero su hija la nombra en una escritura." }],
    ["pedro-guzman-bayo", "Pedro", "h", "Guzmán", "Hinestrosa", "isabel-ponce-arcos", "juan-guzman-postumo", "leonor-hinestrosa", { lugares: ["sevilla"], oficio: { texto: "Veinticuatro de Sevilla" }, historia: "Lo llamaban el Bayo. Falta comprobar que fuera hijo de {{juan-guzman-postumo|Juan, el Póstumo}}.", estados: { "padres": ["sin confirmar", "villacis"] } }],
    ["isabel-ponce-arcos", "Isabel", "m", "Ponce de León", "Núñez", "pedro-guzman-bayo", "juan-ponce-arcos", "leonor-nunez"],
    ["juan-ponce-arcos", "Juan", "h", "Ponce de León", "", "leonor-nunez", "", "", { oficio: { texto: "Conde de Arcos" } }],
    ["leonor-nunez", "Leonor", "m", "Núñez", "Gudiel", "juan-ponce-arcos"]
  ]);
  grupo("sin confirmar", "villacis", [
    ["juan-guzman-postumo", "Juan", "h", "Guzmán", "Castilla", "leonor-hinestrosa", "juan-alonso-niebla", "beatriz-castilla", { historia: "Lo llamaban el Póstumo. El estudio de los Villacís lo llama Pedro; otras fuentes, Juan. Por eso esta línea está sin confirmar." }],
    ["leonor-hinestrosa", "Leonor", "m", "Hinestrosa", "López de Córdoba", "juan-guzman-postumo", "ruy-hinestrosa", "leonor-lopez-cordoba"],
    ["juan-alonso-niebla", "Juan Alonso", "h", "Guzmán", "", "beatriz-castilla", "", "", { oficio: { texto: "Conde de Niebla" } }],
    ["beatriz-castilla", "Beatriz", "m", "Castilla", "", "juan-alonso-niebla", "enrique-ii", "", { firme: "basemed", enlace: "probable", def: { fecha: "1409" }, historia: "Era hija del rey {{enrique-ii|Enrique II}}, pero no de su mujer." }],
    ["enrique-ii", "Enrique II", "h", "Castilla", "", "juana-manuel", "alfonso-xi", "leonor-guzman-xi", { firme: "basemed", nac: { fecha: "1332-01-13", lugar: "sevilla" }, def: { fecha: "1379-05-29" }, oficio: { texto: "Rey de Castilla" }, historia: "Fue el primer rey de la casa de Trastámara. Era hijo de {{alfonso-xi|Alfonso XI}} y de {{leonor-guzman-xi|Leonor de Guzmán}}, que no estaban casados. Murió en Santo Domingo de la Calzada. La Academia de la Historia dice que nació en 1333. Que descendamos de él por los Guzmán está sin confirmar. Por {{catalina-aragon|Catalina de Aragón}}, en cambio, sí consta." }],
    ["ruy-hinestrosa", "Ruy", "h", "Gutiérrez de Hinestrosa", "", "leonor-lopez-cordoba", "", "", { lugares: ["cordoba"], oficio: { texto: "Alcalde mayor de Córdoba" } }],
    ["leonor-lopez-cordoba", "Leonor", "m", "López de Córdoba", "Carrillo", "ruy-hinestrosa", "martin-lopez-cordoba", "", { nac: { fecha: "1362", aprox: true, ...WI }, def: { fecha: "1430-07", lugar: "cordoba", ...WI }, oficio: { texto: "Escritora", ...WI }, historia: "Dictó sus memorias, donde cuenta la caída de su familia. Son famosas: es de las primeras mujeres que contaron su vida en castellano.", estados: { "memorias": ["probable", "wikipedia"] } }],
    ["martin-lopez-cordoba", "Martín", "h", "López de Córdoba", "", "", "", "", { oficio: { texto: "Maestre de Calatrava" } }]
  ]);

  // Duques de Medinaceli y de Montemar: Real Academia de la Historia, vida de Luis Tomás, XV duque
  grupo(DOC, "medinaceli", [
    ["luis-joaquin-medinaceli", "Luis Joaquín", "h", FC, "Benavides", "concepcion-ponce", "luis-maria-medinaceli", "joaquina-benavides", { nac: { fecha: "1780-08-12" }, def: { fecha: "1840-07-07", lugar: "madrid" }, boda: { fecha: "1802-05-25", lugar: "madrid", ...WI }, oficio: { texto: "Duque de Medinaceli" }, historia: "Nació en La Granja de San Ildefonso, en Segovia. Su mujer era su prima segunda." }],
    ["concepcion-ponce", "María de la Concepción", "m", "Ponce de León", "Carvajal", "luis-joaquin-medinaceli", "antonio-ponce", "maria-luisa-carvajal", { nac: { fecha: "1783-06-19", lugar: "jaen" }, def: { fecha: "1856-08-27", lugar: "madrid" }, oficio: { texto: "Dama de la reina Isabel II", estado: DOC, fuente: "villadarias" } }],
    ["luis-maria-medinaceli", "Luis María", "h", FC, "Gonzaga", "joaquina-benavides", "pedro-alcantara-medinaceli", "francisca-gonzaga", { nac: { fecha: "1749-05-17", lugar: "madrid" }, def: { fecha: "1806-11-12", lugar: "madrid" }, boda: { fecha: "1764-02-06", lugar: "madrid", ...WI }, oficio: { texto: "Duque de Medinaceli" }, historia: "Wikipedia y la Fundación Medinaceli dicen que nació en abril, no en mayo. Se casó con 14 años.", estados: { "padres": ["confirmado por documento", "basemed"] } }],
    ["joaquina-benavides", "Joaquina María", "m", "Benavides", "Pacheco", "luis-maria-medinaceli", "antonio-benavides", "porteria-pacheco", { nac: { fecha: "1746-05-25", lugar: "madrid" }, def: { fecha: "1805-01-29" }, oficio: { texto: "Duquesa de Santisteban del Puerto" }, historia: "Wikipedia dice que murió en mayo, no en enero.", estados: { "padres": ["confirmado por documento", "basemed"] } }],
    ["antonio-ponce", "Antonio María", "h", "Ponce de León", "Dávila", "maria-luisa-carvajal", "joaquin-ponce", "josefa-davila", { nac: { fecha: "1757", estado: DOC, fuente: "pares" }, def: { fecha: "1826", estado: DOC, fuente: "pares" }, boda: { fecha: "1778", estado: DOC, fuente: "pares" }, oficio: { texto: "Duque de Montemar" }, historia: "El Archivo de la Nobleza guarda el permiso del rey para su boda, de 1778.", estados: { "padres": ["confirmado por documento", "nobleza"] } }],
    ["maria-luisa-carvajal", "María Luisa", "m", "Carvajal", "Gonzaga", "antonio-ponce", "manuel-bernardino-carvajal", "", { nac: { fecha: "1764", estado: DOC, fuente: "pares" }, def: { fecha: "1817", estado: DOC, fuente: "pares" }, historia: "Hay una duda con sus fechas. El Archivo de la Nobleza dice de 1764 a 1817, y la Fundación Medinaceli, de 1759 a 1843.", estados: { "padres": ["confirmado por documento", "basemed"] } }]
  ]);

  // Lo que de esta línea solo da Wikipedia
  grupo("probable", "wikipedia", [
    ["pedro-alcantara-medinaceli", "Pedro de Alcántara", "h", FC, "Moncada", "francisca-gonzaga", "luis-antonio-medinaceli", "teresa-moncada", { firme: "basemed", nac: { fecha: "1730-11-10", lugar: "madrid" }, def: { fecha: "1789-11-24" }, boda: { fecha: "1747-04-03", lugar: "madrid" }, oficio: { texto: "Duque de Medinaceli" } }],
    ["francisca-gonzaga", "María Francisca", "m", "Gonzaga", "Caracciolo", "pedro-alcantara-medinaceli", "francisco-gonzaga", "giulia-caracciolo", { firme: "basemed", nac: { fecha: "1731-04-19", lugar: "madrid" }, def: { fecha: "1757-05-03", lugar: "madrid" } }],
    ["francisco-gonzaga", "Francisco", "h", "Gonzaga", "Pico de la Mirandola", "giulia-caracciolo", "", "", { firme: "basemed", nac: { fecha: "1684-05-08" }, def: { fecha: "1758-02-07", lugar: "madrid", estado: "confirmado por documento", fuente: "necrologio" }, boda: { fecha: "1722-08-06", lugar: "madrid" }, oficio: { texto: "Duque de Solferino" }, historia: "La Fundación Medinaceli dice que murió un año antes, el 6 de febrero de 1757." }],
    ["giulia-caracciolo", "Giulia Quitteria", "m", "Caracciolo", "", "francisco-gonzaga", "", "", { firme: "basemed", nac: { fecha: "1705" }, def: { fecha: "1756-12-19", lugar: "madrid", estado: "confirmado por documento", fuente: "necrologio" } }],
    ["antonio-benavides", "Antonio", "h", "Benavides", "de la Cueva", "porteria-pacheco", "manuel-benavides", "ana-catalina-cueva", { firme: "basemed", nac: { fecha: "1714-09-11", lugar: "madrid" }, def: { fecha: "1782-04-08" }, boda: { fecha: "1744-10-18" }, oficio: { texto: "Duque de Santisteban del Puerto" }, historia: "Se casó tres veces. {{porteria-pacheco|María de la Portería}} fue la segunda. Wikipedia pone que nació en 1738: es un error. Nació en 1714." }],
    ["porteria-pacheco", "María de la Portería", "m", "Pacheco", TG, "antonio-benavides", "", "", { firme: "basemed", nac: { fecha: "1731-01-26", aprox: true }, def: { fecha: "1754-11-14", lugar: "madrid" }, historia: "Nació en La Puebla de Montalbán, en Toledo." }],
    ["manuel-benavides", "Manuel", "h", "Benavides", "Aragón", "ana-catalina-cueva", "francisco-benavides", "francisca-aragon", { firme: "basemed", nac: { fecha: "1683-01-06" }, def: { fecha: "1748-10-11", lugar: "madrid" }, boda: { fecha: "1707-12-21", estado: "probable", fuente: "wikipedia" }, oficio: { texto: "Primer duque de Santisteban del Puerto" }, historia: "Fue ministro del rey de Nápoles. Nació en Palermo." }],
    ["ana-catalina-cueva", "Ana Catalina", "m", "de la Cueva", "Arias de Saavedra", "manuel-benavides", "", "", { firme: "basemed", nac: { fecha: "1684-03-25", lugar: "madrid" }, def: { fecha: "1752-07-07" }, oficio: { texto: "Condesa de Castellar" } }],
    ["francisco-benavides", "Francisco", "h", "Benavides", "Corella", "francisca-aragon", "", "", { firme: "basemed", nac: { fecha: "1645-11-01", lugar: "madrid", aprox: true }, def: { fecha: "1716-08-22" }, boda: { fecha: "1660-10-18", estado: "probable", fuente: "wikipedia" }, oficio: { texto: "Virrey de Cerdeña y de Sicilia. Conde de Santisteban del Puerto" } }],
    ["francisca-aragon", "Francisca", "m", "Aragón", "Cardona", "francisco-benavides", "", "", { firme: "basemed", nac: { fecha: "1647-08-23" }, def: { fecha: "1697-01-29" }, historia: "Nació en Lucena, en Córdoba. Tuvo diecisiete hijos." }],
    ["joaquin-ponce", "Joaquín Lorenzo", "h", "Ponce de León", "Baeza", "josefa-davila", "miguel-jeronimo-ponce", "angela-baeza", { firme: "nobleza", nac: { fecha: "1731-08-21", estado: "probable", fuente: "wikipedia" }, def: { fecha: "1807-04-07", lugar: "madrid", estado: "probable", fuente: "wikipedia" }, boda: { fecha: "1750-07-14", estado: "probable", fuente: "wikipedia" }, oficio: { texto: "Marqués de Castromonte" }, historia: "Nació en Baeza, en Jaén." }],
    ["josefa-davila", "María Josefa", "m", "Dávila", "Carrillo de Albornoz", "joaquin-ponce", "jose-lorenzo-davila", "magdalena-carrillo", { firme: "nobleza", nac: { fecha: "1730" }, def: { fecha: "1785" }, oficio: { texto: "Condesa de Valhermoso" }, historia: "Era nieta del primer duque de Montemar." }],
    ["miguel-jeronimo-ponce", "Miguel Jerónimo", "h", "Ponce de León", "Quesada", "angela-baeza", "", "", { firme: "basemed", def: { fecha: "1771-07-15", estado: "probable", fuente: "wikipedia" }, boda: { fecha: "1729-05-28", lugar: "madrid", estado: "probable", fuente: "wikipedia" }, oficio: { texto: "Conde de Garcíez" } }],
    ["angela-baeza", "Ángela Dionisia", "m", "Baeza", "Vicentelo", "miguel-jeronimo-ponce", "", "", { firme: "basemed", nac: { fecha: "1703-04-23", lugar: "sevilla", estado: "probable", fuente: "wikipedia" } }],
    ["jose-lorenzo-davila", "José Lorenzo", "h", "Dávila", "Tello de Guzmán", "magdalena-carrillo", "", "", { firme: "nobleza", nac: { fecha: "1710" }, def: { fecha: "1790" }, oficio: { texto: "Conde de Valhermoso" } }],
    ["magdalena-carrillo", "María Magdalena", "m", "Carrillo de Albornoz", "Antich", "jose-lorenzo-davila", "jose-carrillo", "isabel-antich", { firme: "nobleza", nac: { fecha: "1707" }, def: { fecha: "1790-11-10", estado: "probable", fuente: "wikipedia" }, oficio: { texto: "Duquesa de Montemar" } }],
    ["jose-carrillo", "José", "h", "Carrillo de Albornoz", "Montiel", "isabel-antich", "", "", { firme: "nobleza", nac: { fecha: "1671-10-19", estado: "probable", fuente: "wikipedia" }, def: { fecha: "1747-06-26", lugar: "madrid" }, boda: { fecha: "1700-05-07", estado: "probable", fuente: "wikipedia" }, oficio: { texto: "Capitán general. Primer duque de Montemar" }, historia: "Nació en Sevilla. Ganó la batalla de Bitonto, en Italia, en 1734." }],
    ["isabel-antich", "Isabel Francisca", "m", "Antich", "", "jose-carrillo", "", "", { firme: "nobleza", nac: { fecha: "1680" } }],
    ["manuel-bernardino-carvajal", "Manuel Bernardino", "h", "Carvajal", "Zúñiga", "", "", "", { firme: "basemed", def: { fecha: "1783", estado: "probable", fuente: "wikipedia" }, oficio: { texto: "Duque de Abrantes" } }],
    ["luis-antonio-medinaceli", "Luis", "h", FC, "Spínola", "teresa-moncada", "nicolas-medinaceli", "jeronima-spinola", { firme: "basemed", nac: { fecha: "1704-09-20", lugar: "madrid" }, def: { fecha: "1768-01-14", lugar: "madrid" }, boda: { fecha: "1722-11-19", lugar: "madrid" }, oficio: { texto: "Duque de Medinaceli" } }],
    ["teresa-moncada", "María Teresa", "m", "Moncada", "Benavides", "luis-antonio-medinaceli", "guillen-moncada", "ana-benavides-aragon", { firme: "basemed", nac: { fecha: "1707-08-12", lugar: "madrid" }, def: { fecha: "1756-05-14", lugar: "madrid" }, oficio: { texto: "Marquesa de Aytona" } }],
    ["guillen-moncada", "Guillén Ramón", "h", "Moncada", "Portocarrero", "ana-benavides-aragon", "", "", { firme: "rahmas", nac: { fecha: "1671-12-23", lugar: "madrid", estado: "confirmado por documento", fuente: "basemed" }, def: { fecha: "1727-02-05" }, boda: { fecha: "1688-09-20" }, oficio: { texto: "Marqués de Aytona" }, historia: "Murió en Valencia." }],
    ["ana-benavides-aragon", "Ana María", "m", "Benavides", "Aragón", "guillen-moncada", "", "", { firme: "rahmas", nac: { fecha: "1672-12-01", aprox: true, estado: "confirmado por documento", fuente: "basemed" }, def: { fecha: "1720-06-14" }, historia: "Nació en Vélez-Málaga." }],
    ["nicolas-medinaceli", "Nicolás", "h", FC, "de la Cerda", "jeronima-spinola", "luis-mauricio-cordoba", "feliche-cerda", { firme: "basemed", nac: { fecha: "1682-06-24", lugar: "madrid" }, def: { fecha: "1739-03-19", lugar: "madrid" }, boda: { fecha: "1703-09-30", lugar: "madrid", estado: "probable", fuente: "wikipedia" }, oficio: { texto: "Duque de Medinaceli" }, historia: "Heredó la casa de su tío, que murió sin hijos. Se casó con su prima hermana {{jeronima-spinola|Jerónima}}." }],
    ["jeronima-spinola", "Jerónima María", "m", "Spínola", "de la Cerda", "nicolas-medinaceli", "carlos-felipe-spinola", "isabel-maria-cerda", { firme: "basemed", nac: { fecha: "1687-07-20" }, def: { fecha: "1757-01-12", lugar: "madrid" }, historia: "Nació en Milán." }],
    ["luis-mauricio-cordoba", "Luis Mauricio", "h", FC, "Figueroa", "feliche-cerda", "", "", { firme: "basemed", nac: { fecha: "1650-09-22" }, def: { fecha: "1690-08-23", lugar: "madrid" }, oficio: { texto: "Marqués de Priego y duque de Feria" }, historia: "Nació en Montilla, en Córdoba." }],
    ["feliche-cerda", "Feliche María", "m", "de la Cerda", "Aragón", "luis-mauricio-cordoba", "juan-francisco-cerda", "catalina-aragon", { firme: "basemed", nac: { fecha: "1657-09-05" }, def: { fecha: "1709-05-15", lugar: "madrid" }, historia: "Nació en El Puerto de Santa María, en Cádiz." }],
    ["carlos-felipe-spinola", "Carlos Felipe", "h", "Spínola", "Colonna", "isabel-maria-cerda", "", "", { firme: "basemed", nac: { fecha: "1665-11-11", lugar: "madrid" }, def: { fecha: "1721-07-30" }, boda: { fecha: "1682-09-20", estado: "probable", fuente: "wikipedia" }, oficio: { texto: "Virrey de Sicilia. Marqués de los Balbases" }, historia: "Fue el último virrey de Sicilia de la época española." }],
    ["isabel-maria-cerda", "Isabel María", "m", "de la Cerda", "Aragón", "carlos-felipe-spinola", "juan-francisco-cerda", "catalina-aragon", { firme: "basemed", nac: { fecha: "1667-10-30", estado: "probable", fuente: "wikipedia" }, def: { fecha: "1708" }, historia: "Nació en El Puerto de Santa María, en Cádiz." }],
    ["catalina-aragon", "Catalina", "m", "Aragón", "Sandoval", "juan-francisco-cerda", "luis-ramon-segorbe", "mariana-sandoval", { firme: "basemed", nac: { fecha: "1635-03-21" }, def: { fecha: "1697-02-16", lugar: "madrid" }, oficio: { texto: "Duquesa de Segorbe y de Cardona" }, historia: "Nació en Lucena, en Córdoba. Descendía del rey {{juan-i-castilla|Juan I de Castilla}}." }]
  ]);
  grupo(DOC, "medinaceli", [
    ["juan-francisco-cerda", "Juan Francisco", "h", "de la Cerda", "Enríquez de Ribera", "catalina-aragon", "antonio-juan-cerda", "ana-maria-ribera", { nac: { fecha: "1637-11-04" }, def: { fecha: "1691-02-20", lugar: "madrid" }, boda: { fecha: "1653-05-01", ...WI }, oficio: { texto: "Primer ministro de Carlos II. Duque de Medinaceli" }, historia: "Nació en Medinaceli, en Soria. Era tataranieto de {{juana-cortes|Juana Cortés}}." }],
    ["antonio-juan-cerda", "Antonio Juan Luis", "h", "de la Cerda", "Dávila", "ana-maria-ribera", "", "", { nac: { fecha: "1607-10-25", lugar: "madrid", ...WI }, def: { fecha: "1671-03-07", ...WI }, boda: { fecha: "1625-11-28", ...WI }, oficio: { texto: "Duque de Medinaceli" } }],
    ["ana-maria-ribera", "Ana María Luisa", "m", "Enríquez de Ribera", "Portocarrero", "antonio-juan-cerda", "pedro-giron-ribera", "antonia-portocarrero", { nac: { fecha: "1613" }, def: { fecha: "1645" }, oficio: { texto: "Duquesa de Alcalá de los Gazules" }, historia: "Heredó la Casa de Pilatos de Sevilla en 1639 y la llevó a los Medinaceli." }],
    ["pedro-giron-ribera", "Pedro", "h", "Girón de Ribera", "", "antonia-portocarrero", "fernando-ribera-tarifa", "ana-tellez-giron", { historia: "Era hermano del duque de Alcalá, el dueño de la Casa de Pilatos." }],
    ["antonia-portocarrero", "Antonia", "m", "Portocarrero", "Cárdenas", "pedro-giron-ribera", "", "", { oficio: { texto: "Marquesa de Alcalá de la Alameda" }, estados: { "nombre": ["probable", "wikipedia"] } }]
  ]);
  grupo(DOC, "pares", [
    ["fernando-ribera-tarifa", "Fernando", "h", "Enríquez de Ribera", "Cortés", "ana-tellez-giron", "fernando-ribera", "juana-cortes", { oficio: { texto: "Marqués de Tarifa" }, historia: "Era el hijo mayor de {{juana-cortes|Juana Cortés}} y nieto de {{hernan-cortes|Hernán Cortés}}." }],
    ["ana-tellez-giron", "Ana", "m", TG, "Guzmán", "fernando-ribera-tarifa", "pedro-tellez-i", "leonor-guzman"]
  ]);

  // De los reyes de Castilla a Catalina de Aragón: base de la Casa de Medinaceli y Real Academia de la Historia
  grupo("confirmado por documento", "basemed", [
    ["juan-i-castilla", "Juan I", "h", "Castilla", "", "leonor-aragon-reina", "enrique-ii", "juana-manuel", { nac: { fecha: "1358-08-24" }, def: { fecha: "1390-10-09" }, oficio: { texto: "Rey de Castilla" }, historia: "Nació en Épila, en Zaragoza, y murió en Alcalá de Henares. Se casó con {{leonor-aragon-reina|Leonor de Aragón}}." }],
    ["fernando-i-aragon", "Fernando I", "h", "Aragón", "", "leonor-alburquerque", "juan-i-castilla", "leonor-aragon-reina", { nac: { fecha: "1380-11-27" }, def: { fecha: "1416-04" }, oficio: { texto: "Rey de Aragón" }, historia: "Lo llamaban el de Antequera. Era el segundo hijo del rey de Castilla y lo eligieron rey de Aragón en el Compromiso de Caspe. Nació en Medina del Campo y murió en Igualada. La Academia de la Historia dice que nació en 1379." }],
    ["enrique-infante", "Enrique", "h", "Aragón", "", "beatriz-pimentel", "fernando-i-aragon", "leonor-alburquerque", { nac: { fecha: "1400", aprox: true }, def: { fecha: "1445-06-15" }, oficio: { texto: "Infante de Aragón. Maestre de Santiago", estado: "confirmado por documento", fuente: "rahmas" }, historia: "Murió en Calatayud, meses antes de que naciera su hijo. Se casó con {{beatriz-pimentel|Beatriz Pimentel}}." }],
    ["infante-fortuna", "Enrique", "h", "Aragón", "Pimentel", "guiomar-portugal", "enrique-infante", "beatriz-pimentel", { nac: { fecha: "1445-11-11" }, def: { fecha: "1522" }, oficio: { texto: "Primer duque de Segorbe. Virrey de Cataluña" }, historia: "Lo llamaban el Infante Fortuna. Estuvo preso en Barcelona y se escapó. Era primo hermano de Fernando el Católico. Se casó con {{guiomar-portugal|Guiomar de Portugal}}." }],
    ["alfonso-segorbe", "Alfonso", "h", "Aragón", "Portugal", "juana-cardona", "infante-fortuna", "guiomar-portugal", { nac: { fecha: "1489" }, def: { fecha: "1563-10-16" }, boda: { fecha: "1516-04-30" }, oficio: { texto: "Duque de Segorbe. Virrey de Valencia" }, historia: "Se casó con {{juana-cardona|Juana Folch de Cardona}}. Murió en El Puig, en Valencia." }],
    ["juana-segorbe", "Juana", "m", "Aragón", "Cardona", "diego-comares", "alfonso-segorbe", "juana-cardona", { nac: { fecha: "1543", aprox: true }, def: { fecha: "1608-08-16" }, oficio: { texto: "Duquesa de Segorbe y de Cardona" }, historia: "Nació en Segorbe y murió en Barcelona. Se casó con {{diego-comares|Diego Fernández de Córdoba}}, marqués de Comares, al que llamaban el Africano." }],
    ["luis-ramon-prades", "Luis Ramón", "h", "Aragón", "Córdoba", "ana-enriquez-cabrera", "diego-comares", "juana-segorbe", { nac: { fecha: "1568", lugar: "cordoba" }, def: { fecha: "1596-10-01", lugar: "madrid" }, oficio: { texto: "Conde de Prades" }, historia: "Murió antes que su madre y no llegó a ser duque. Se casó con {{ana-enriquez-cabrera|Ana Enríquez de Cabrera}}." }],
    ["enrique-segorbe", "Enrique", "h", "Aragón", "Enríquez de Cabrera", "catalina-cordoba-figueroa", "luis-ramon-prades", "ana-enriquez-cabrera", { nac: { fecha: "1588-08-12" }, def: { fecha: "1640-07-22" }, oficio: { texto: "Duque de Segorbe y de Cardona. Virrey de Cataluña" }, historia: "Nació en Lucena, en Córdoba, y murió en Perpiñán. La Academia de la Historia dice que nació en 1585. Se casó en 1606 con {{catalina-cordoba-figueroa|Catalina Fernández de Córdoba}}." }],
    ["luis-ramon-segorbe", "Luis Ramón", "h", "Aragón", "Córdoba", "mariana-sandoval", "enrique-segorbe", "catalina-cordoba-figueroa", { nac: { fecha: "1608-01-04" }, def: { fecha: "1670-01", lugar: "madrid" }, boda: { fecha: "1630-10-21", lugar: "madrid" }, oficio: { texto: "Duque de Segorbe y de Cardona" }, historia: "Nació en Lucena, en Córdoba. Se casó con {{mariana-sandoval|Mariana de Sandoval}}, duquesa de Lerma. Está enterrado en el monasterio de Poblet." }]
  ]);

  // Las madres de los reyes y la línea hasta Fernando III y Jaime I
  grupo("confirmado por documento", "basemed", [
    ["juana-manuel", "Juana", "m", "Manuel", "", "enrique-ii", "", "", {"nac":{"fecha":"1339"},"def":{"fecha":"1381-03-27"},"boda":{"fecha":"1350-07-27"},"oficio":{"texto":"Reina de Castilla. Señora de Villena"},"historia":"Era hija de don Juan Manuel, el escritor de «El conde Lucanor». Murió en Salamanca."}],
    ["leonor-aragon-reina", "Leonor", "m", "Aragón", "", "juan-i-castilla", "", "", {"nac":{"fecha":"1358-02-20"},"def":{"fecha":"1382-09-13"},"boda":{"fecha":"1375-06-18","lugar":"soria"},"oficio":{"texto":"Reina de Castilla"},"historia":"Era hija del rey Pedro IV de Aragón. Nació en El Puig, en Valencia, y murió en Cuéllar."}],
    ["leonor-alburquerque", "Leonor", "m", "Alburquerque", "", "fernando-i-aragon", "", "", {"nac":{"fecha":"1374"},"def":{"fecha":"1435-12-16"},"boda":{"fecha":"1393"},"oficio":{"texto":"Reina de Aragón"},"historia":"La llamaban la Rica Hembra. Era hija del conde Sancho de Castilla. Murió en Medina del Campo."}],
    ["beatriz-pimentel", "Beatriz", "m", "Pimentel", "", "enrique-infante", "", "", {"nac":{"fecha":"1416"},"def":{"fecha":"1490"},"boda":{"fecha":"1444-09-01"},"historia":"Nació en Benavente. Se casó en Tordesillas y se quedó viuda antes de que naciera su hijo."}],
    ["guiomar-portugal", "Guiomar", "m", "Portugal", "", "infante-fortuna", "", "", {"nac":{"fecha":"1468"},"def":{"fecha":"1516-08-01"},"boda":{"fecha":"1488","aprox":true},"oficio":{"texto":"Duquesa de Segorbe"},"historia":"Era hija del conde de Faro. Murió en Segorbe."}],
    ["juana-cardona", "Juana", "m", "Folch de Cardona", "Manrique", "alfonso-segorbe", "", "", {"nac":{"fecha":"1504"},"def":{"fecha":"1564-08-30"},"oficio":{"texto":"Duquesa de Cardona"},"historia":"Se casó y murió en Segorbe."}],
    ["diego-comares", "Diego", "h", "Fernández de Córdoba", "", "juana-segorbe", "", "", {"nac":{"fecha":"1524"},"def":{"fecha":"1601-09-27"},"oficio":{"texto":"Marqués de Comares. Gobernador de Orán"},"historia":"Lo llamaban el Africano, porque nació en Orán. Murió en Arbeca, en Lérida. La Fundación Medinaceli pone su boda hacia 1557, y la Academia de la Historia, hacia 1565."}],
    ["ana-enriquez-cabrera", "Ana", "m", "Enríquez de Cabrera", "Mendoza", "luis-ramon-prades", "", "", {"nac":{"fecha":"1561","aprox":true},"def":{"fecha":"1607-03-05","lugar":"madrid"},"boda":{"fecha":"1578","lugar":"madrid"},"oficio":{"texto":"Condesa de Prades"},"historia":"Nació en Alcalá de Henares."}],
    ["catalina-cordoba-figueroa", "Catalina", "m", "Fernández de Córdoba", "Figueroa", "enrique-segorbe", "pedro-priego", "juana-ribera-cortes", {"nac":{"fecha":"1589-11-04"},"def":{"fecha":"1646-08-11"},"boda":{"fecha":"1606-02-12","lugar":"cordoba"},"oficio":{"texto":"Duquesa de Segorbe y de Cardona"},"historia":"Se casó en Montilla y murió en Zaragoza. Por su madre era bisnieta de {{hernan-cortes|Hernán Cortés}}."}],
    ["mariana-sandoval", "Mariana", "m", "Sandoval", "Enríquez de Cabrera", "luis-ramon-segorbe", "", "", {"nac":{"fecha":"1614-11-18","lugar":"madrid"},"def":{"fecha":"1651-03-12"},"oficio":{"texto":"Duquesa de Lerma"},"historia":"Murió en Lucena, en Córdoba. La Fundación Medinaceli dice que era hija del segundo duque de Lerma, y la Academia de la Historia, que del primero."}],
    ["pedro-priego", "Pedro", "h", "Fernández de Córdoba", "Figueroa", "juana-ribera-cortes", "", "", {"nac":{"fecha":"1563-12-31","lugar":"cordoba"},"def":{"fecha":"1606-08-24","lugar":"cordoba"},"oficio":{"texto":"Cuarto marqués de Priego"},"historia":"Nació y murió en Montilla."}],
    ["juana-ribera-cortes", "Juana", "m", "Enríquez de Ribera", "Cortés", "pedro-priego", "fernando-ribera", "juana-cortes", {"def":{"fecha":"1635-11-17","lugar":"cordoba"},"oficio":{"texto":"Marquesa de Priego"},"historia":"Era nieta de {{hernan-cortes|Hernán Cortés}}. Murió en Montilla."}],
    ["alfonso-xi", "Alfonso XI", "h", "Castilla", "", "leonor-guzman-xi", "fernando-iv", "constanza-portugal", {"nac":{"fecha":"1311-08-13"},"def":{"fecha":"1350-03-26"},"oficio":{"texto":"Rey de Castilla y León"},"historia":"Lo llamaban el Justiciero. Nació en Salamanca y murió de peste en el cerco de Gibraltar. La Academia de la Historia dice que murió un día después. No estaba casado con {{leonor-guzman-xi|Leonor de Guzmán}}: su mujer era María de Portugal."}],
    ["leonor-guzman-xi", "Leonor", "m", "Guzmán", "", "alfonso-xi", "", "", {"nac":{"fecha":"1310"},"def":{"fecha":"1351"},"historia":"Fue la compañera del rey {{alfonso-xi|Alfonso XI}} durante más de veinte años, sin casarse, y le dio muchos hijos. Murió en Talavera."}],
    ["fernando-iv", "Fernando IV", "h", "Castilla", "", "constanza-portugal", "sancho-iv", "maria-molina", {"nac":{"fecha":"1285-12-06","lugar":"sevilla"},"def":{"fecha":"1312-09-07","lugar":"jaen"},"boda":{"fecha":"1302-01-23"},"oficio":{"texto":"Rey de Castilla y León"},"historia":"Lo llamaban el Emplazado. La leyenda dice que dos hermanos a los que condenó a muerte le dieron treinta días para presentarse ante Dios."}],
    ["constanza-portugal", "Constanza", "m", "Portugal", "", "fernando-iv", "dionis-portugal", "isabel-portugal", {"nac":{"fecha":"1290-01-03"},"def":{"fecha":"1313-11-18"},"oficio":{"texto":"Reina de Castilla y León"},"historia":"Murió en Sahagún, un año después que su marido."}],
    ["sancho-iv", "Sancho IV", "h", "Castilla", "", "maria-molina", "alfonso-x", "violante-aragon", {"nac":{"fecha":"1258-05-12"},"def":{"fecha":"1295-04-25"},"boda":{"fecha":"1281"},"oficio":{"texto":"Rey de Castilla y León"},"historia":"Lo llamaban el Bravo. Se casó y murió en Toledo. La Fundación Medinaceli dice que nació en Valladolid, y la Academia de la Historia, en Sevilla."}],
    ["maria-molina", "María", "m", "Molina", "", "sancho-iv", "", "", {"nac":{"fecha":"1264","aprox":true},"def":{"fecha":"1321-07-01"},"oficio":{"texto":"Reina de Castilla y León"},"historia":"Gobernó por su hijo {{fernando-iv|Fernando IV}} y por su nieto {{alfonso-xi|Alfonso XI}} cuando eran niños. Murió en Valladolid. La Academia de la Historia cree que nació hacia 1260."}],
    ["alfonso-x", "Alfonso X", "h", "Castilla", "", "violante-aragon", "fernando-iii", "beatriz-suabia", {"nac":{"fecha":"1221-11-23"},"def":{"fecha":"1284-04-04","lugar":"sevilla"},"boda":{"fecha":"1249-01-29"},"oficio":{"texto":"Rey de Castilla y León"},"historia":"Es Alfonso X el Sabio. Nació en Toledo."}],
    ["violante-aragon", "Violante", "m", "Aragón", "Hungría", "alfonso-x", "jaime-i", "violante-hungria", {"nac":{"fecha":"1236","aprox":true},"def":{"fecha":"1302","aprox":true},"oficio":{"texto":"Reina de Castilla y León"},"historia":"Murió en Roncesvalles. La Academia de la Historia dice que en 1300."}],
    ["fernando-iii", "Fernando III", "h", "Castilla", "", "beatriz-suabia", "", "", {"nac":{"fecha":"1199","aprox":true},"def":{"fecha":"1252-05-30","lugar":"sevilla"},"boda":{"fecha":"1219-11-30"},"oficio":{"texto":"Rey de Castilla y León"},"historia":"Es Fernando III el Santo. Conquistó Córdoba, Jaén y Sevilla. La Academia de la Historia dice que nació el 24 de junio de 1201."}],
    ["beatriz-suabia", "Beatriz", "m", "Suabia", "", "fernando-iii", "", "", {"nac":{"fecha":"1205"},"def":{"fecha":"1235-11-05"},"oficio":{"texto":"Reina de Castilla y León"},"historia":"Nació en Alemania y murió en Toro. La Academia de la Historia dice que nació en 1198."}],
    ["dionis-portugal", "Dionís", "h", "Portugal", "", "isabel-portugal", "", "", {"nac":{"fecha":"1261-10-09"},"def":{"fecha":"1325-01-07"},"boda":{"fecha":"1282-06-24"},"oficio":{"texto":"Rey de Portugal"},"historia":"Lo llamaban el Labrador. Nació en Lisboa y murió en Santarém."}],
    ["isabel-portugal", "Isabel", "m", "Aragón", "", "dionis-portugal", "", "", {"nac":{"fecha":"1271-01-04"},"def":{"fecha":"1336-07-04"},"oficio":{"texto":"Reina de Portugal"},"historia":"Es Santa Isabel de Portugal. Nació en Zaragoza y murió en Estremoz."}],
    ["jaime-i", "Jaime I", "h", "Aragón", "", "violante-hungria", "", "", {"nac":{"fecha":"1208-02-02"},"def":{"fecha":"1276-07-27"},"boda":{"fecha":"1235"},"oficio":{"texto":"Rey de Aragón, de Valencia y de Mallorca"},"historia":"Es Jaime I el Conquistador. Nació en Montpellier y murió en Valencia."}],
    ["violante-hungria", "Violante", "m", "Hungría", "", "jaime-i", "", "", {"nac":{"fecha":"1215","aprox":true},"def":{"fecha":"1251-10-12"},"oficio":{"texto":"Reina de Aragón"},"historia":"Murió en Huesca."}]
  ]),

  // Los padres de Miguel Lasso de la Vega
  grupo(DOC, "villacis", [
    ["miguel-lasso-porres", "Miguel", "h", "Lasso de la Vega", "Porres", "ignacia-santillan", "antonio-lasso-porres", "francisca-lasso-cansinos", { nac: { fecha: "1701-10-30" }, def: { fecha: "1749-12", lugar: "sevilla" }, boda: { fecha: "1720-10-28", lugar: "sevilla" }, oficio: { texto: "Alguacil mayor de Carmona" }, historia: "Nació en Carmona, en Sevilla." }],
    ["ignacia-santillan", "Ignacia Josefa", "m", "Fernández de Santillán", "Villacís", "miguel-lasso-porres", "francisco-santillan", "ines-villacis", { nac: { fecha: "1705-07-13", lugar: "sevilla" }, def: { fecha: "1782-09", lugar: "sevilla" }, historia: "Era la hermana mayor de {{ignacio-santillan|Ignacio José}}. Los dos son antepasados nuestros." }],
    ["antonio-lasso-porres", "Antonio", "h", "Lasso de la Vega", "Porres", "francisca-lasso-cansinos", "", "", { lugares: ["sevilla"], historia: "Era de Carmona, en Sevilla." }],
    ["francisca-lasso-cansinos", "Francisca", "m", "Lasso de la Vega", "Cansinos", "antonio-lasso-porres", "", "", { lugares: ["sevilla"], historia: "Era de Carmona, en Sevilla." }]
  ]);
  grupo("probable", "wikipedia", [
    ["antonio-lasso", "Antonio", "h", "Lasso de la Vega", "Fernández de Santillán", "constanza-madariaga", "miguel-lasso-porres", "ignacia-santillan", { firme: "rahmas" }],
    ["constanza-madariaga", "Constanza", "m", "Madariaga", "Fernández Galindo", "antonio-lasso", "andres-francisco-madariaga", "josefa-galindo", { firme: "rahmas", historia: "Nació en Sevilla." }],
    ["andres-francisco-madariaga", "Andrés Francisco", "h", "Madariaga", "Bucarelli", "josefa-galindo", "juan-bautista-madariaga", "constanza-bucarelli", { firme: "consejos", def: { fecha: "1781-06-25", estado: "probable", fuente: "wikipedia" }, boda: { fecha: "1747-02-02", estado: "probable", fuente: "wikipedia" }, oficio: { texto: "Marqués de las Torres de la Pressa" }, historia: "En 1746 su madre pidió dinero prestado para pagar los gastos de su boda." }],
    ["josefa-galindo", "Josefa", "m", "Fernández Galindo", "Alfonso de Sousa", "andres-francisco-madariaga", "", "", { firme: "consejos", def: { fecha: "1769-07-01", estado: "probable", fuente: "wikipedia" }, oficio: { texto: "Condesa de Casa Galindo" }, historia: "Era la única hija de Bartolomé Galindo, conde de Casa Galindo." }],
    ["juan-bautista-madariaga", "Juan Bautista", "h", "Madariaga", "Ramírez", "constanza-bucarelli", "andres-madariaga-iii", "adriana-ramirez", { firme: "consejos", boda: { fecha: "1717-07-04" }, oficio: { texto: "Marqués de las Torres de la Presa" }, historia: "Murió antes de 1746.", estados: { "nombre de pila": ["probable", "wikipedia"], "padres": ["probable", "wikipedia"] } }],
    ["constanza-bucarelli", "Constanza", "m", "Bucarelli", "Ursúa", "juan-bautista-madariaga", "", "", { firme: "consejos", historia: "En 1746 ya era viuda." }],
    ["andres-madariaga-iii", "Andrés", "h", "Madariaga", "Fernández Marmolejo", "adriana-ramirez", "francisco-madariaga", "beatriz-marmolejo", { oficio: { texto: "Marqués de las Torres de la Pressa" }, estados: { "padres": ["confirmado por documento", "consejos"] } }],
    ["adriana-ramirez", "Adriana", "m", "Ramírez de Carrizosa", "Ursúa", "andres-madariaga-iii"],
    ["francisco-madariaga", "Francisco", "h", "Madariaga", "Gaviria", "beatriz-marmolejo", "andres-madariaga-iturbe", "catalina-gaviria", { firme: "consejos", def: { fecha: "1680-04-24", estado: "probable", fuente: "wikipedia" }, boda: { fecha: "1658-09-02" }, oficio: { texto: "Marqués de las Torres de la Pressa" }, estados: { "padres": ["probable", "wikipedia"] } }],
    ["beatriz-marmolejo", "Beatriz", "m", "Fernández Marmolejo", "", "francisco-madariaga", "", "", { firme: "consejos" }],
    ["andres-madariaga-iturbe", "Andrés", "h", "Madariaga", "Iturbe", "catalina-gaviria", "", "", { boda: { fecha: "1632-04-28" } }],
    ["catalina-gaviria", "Catalina", "m", "Gaviria", "López de Zubizarreta", "andres-madariaga-iturbe", "", "", { oficio: { texto: "Primera marquesa de las Torres de la Pressa" } }]
  ]);
})();
