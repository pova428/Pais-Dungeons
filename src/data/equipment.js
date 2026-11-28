export const EQUIPMENT_ITEMS = [
    {id:"copper-ring",asset:"water-bottle",name:"Botella de agua",rarity:"Común",icon:"◉",type:"Suministro",price:35,description:"Agua fresca para mantener el ritmo durante la expedición.",bonuses:{defense:1}},
    {id:"worn-gloves",asset:"mixed-sandwich",name:"Bocadillo mixto",rarity:"Común",icon:"♧",type:"Alimento",price:38,description:"Un bocadillo contundente para recuperar fuerzas entre salas.",bonuses:{attack:1,agility:1}},
    {id:"dusty-grimoire",asset:"steel-wrench",name:"Llave inglesa",rarity:"Común",icon:"▤",type:"Herramienta",price:40,description:"Una llave resistente que sirve para ajustar mecanismos.",bonuses:{magic:1}},
    {id:"hunter-boots",asset:"red-bull-can",name:"Lata de Red Bull",rarity:"Poco común",icon:"⌁",type:"Bebida energética",price:75,description:"Un impulso de energía para reaccionar antes que el enemigo.",bonuses:{speed:2,agility:1}},
    {id:"bone-pendant",asset:"aged-cheese",name:"Cuña de queso curado",rarity:"Poco común",icon:"♢",type:"Alimento",price:82,description:"Queso curado, pequeño pero muy nutritivo.",bonuses:{magic:2,defense:1}},
    {id:"thorn-band",asset:"sunglasses",name:"Gafas de sol",rarity:"Poco común",icon:"✥",type:"Accesorio",price:88,description:"Protegen la vista de destellos y ataques cegadores.",bonuses:{attack:2}},
    {id:"bastion-buckle",asset:"diamond-pickaxe",name:"Pico de diamante",rarity:"Rara",icon:"⬟",type:"Herramienta",price:145,description:"Un pico resistente capaz de abrirse paso entre obstáculos.",bonuses:{defense:3,attack:1}},
    {id:"ember-tome",asset:"pokeball",name:"Poké Ball",rarity:"Rara",icon:"♨",type:"Dispositivo",price:155,description:"Una cápsula lista para guardar una criatura escurridiza.",bonuses:{magic:3}},
    {id:"eagle-charm",asset:"five-star-dragon-ball",name:"Bola Dragón de cinco estrellas",rarity:"Rara",icon:"⌖",type:"Reliquia",price:165,description:"Una esfera legendaria que concentra energía extraordinaria.",bonuses:{agility:2,critChance:.04}},
    {id:"ash-crown",asset:"red-lightsaber",name:"Sable láser rojo",rarity:"Épica",icon:"♛",type:"Arma",price:260,description:"Una hoja de energía que corta el aire con un brillo carmesí.",bonuses:{magic:3,defense:2,speed:1}},
    {id:"duelist-sash",asset:"infinity-gauntlet",name:"Guantelete del infinito",rarity:"Épica",icon:"╱",type:"Guantes",price:275,description:"Un guantelete cósmico que reúne un poder casi ilimitado.",bonuses:{attack:3,agility:2}},
    {id:"green-cross",asset:"death-note",name:"Cuaderno de la muerte",rarity:"Épica",icon:"✚",type:"Reliquia",price:290,description:"Un cuaderno oscuro cuyas páginas parecen conocer cada destino.",bonuses:{magic:2,healingBonus:.12}},
    {id:"bloodfang",asset:"mjolnir-hammer",name:"Martillo de Mjölnir",rarity:"Legendaria",icon:"牙",type:"Arma",price:440,description:"Un martillo de trueno que golpea con la fuerza de una tormenta.",bonuses:{attack:4,agility:2,critChance:.08}},
    {id:"titan-core",asset:"spartan-helmet",name:"Casco espartano",rarity:"Legendaria",icon:"⬢",type:"Cabeza",price:465,description:"Un casco de combate con visor reforzado y protección avanzada.",bonuses:{defense:5,shieldBonus:.12}},
    {id:"star-heart",asset:"deathly-hallows-symbol",name:"Símbolo de las reliquias",rarity:"Legendaria",icon:"✦",type:"Amuleto",price:490,description:"Un símbolo antiguo que une tres reliquias legendarias.",bonuses:{magic:4,healingBonus:.08}},
    {id:"navaja-de-ala",asset:"golden-knife",name:"Navaja dorada de Ala",rarity:"Hyperrara",icon:"⚔",type:"Arma única",price:0,character:"duelist",description:"La navaja dorada de Salim, ligera y precisa en cada movimiento.",bonuses:{attack:5,speed:3,agility:3,critChance:.12}},
    {id:"varita-aula-prohibida",asset:"android-phone",name:"Móvil Android del aula prohibida",rarity:"Hyperrara",icon:"✧",type:"Tecnología única",price:0,character:"guardian",description:"Un móvil del instituto que canaliza energía mágica para Pol.",bonuses:{magic:5,speed:2,agility:2,critChance:.08}},
    {id:"antivirus-raiz",asset:"crutches",name:"Muletas de raíz",rarity:"Hyperrara",icon:"✚",type:"Reliquia única",price:0,character:"arcanist",description:"Unas muletas reforzadas que ayudan a Igor a sostener a la compañía.",bonuses:{magic:4,defense:3,healingBonus:.25}},
    {id:"escudo-de-los-cinco",asset:"rtx-5090",name:"RTX 5090 de los Cinco",rarity:"Hyperrara",icon:"⬡",type:"Tecnología única",price:0,character:"tracker",description:"Una gráfica de potencia imposible que refuerza la defensa de Ivan.",bonuses:{defense:7,speed:2,shieldBonus:.25}},
    {id:"balon-del-ultimo-gol",asset:"cola-glass",name:"Vaso de cola del Último Gol",rarity:"Hyperrara",icon:"⚽",type:"Consumible único",price:0,character:"alchemist",description:"La bebida favorita de Alex le da impulso en los momentos decisivos.",bonuses:{attack:4,defense:2,speed:3,critChance:.08}},
    {"id":"linen-hood",asset:"duct-tape",name:"Cinta americana","rarity":"Común","icon":"♟",type:"Herramienta","price":42,description:"Un rollo de cinta para reparar y sujetar piezas.","bonuses":{"defense":1,"agility":1}},
    {"id":"scout-boots",asset:"red-lighter",name:"Mechero rojo","rarity":"Común","icon":"⌁",type:"Herramienta","price":46,description:"Una llama pequeña que siempre viene bien en la oscuridad.","bonuses":{"speed":1,"agility":1}},
    {"id":"iron-dagger",asset:"winston-cigarettes",name:"Cigarrillos Winston","rarity":"Común","icon":"†",type:"Suministro","price":50,description:"Una cajetilla encontrada en un cajón del bastión.","bonuses":{"attack":2}},
    {"id":"healing-flask",asset:"black-headphones",name:"Auriculares negros","rarity":"Común","icon":"♧",type:"Tecnología","price":48,description:"Aíslan del ruido y ayudan a mantener la concentración.","bonuses":{"magic":1,"healingBonus":0.03}},
    {"id":"wooden-shield",asset:"blue-pen",name:"Bolígrafo azul","rarity":"Común","icon":"⬡",type:"Herramienta","price":53,description:"Un bolígrafo fiable para anotar pistas y contraseñas.","bonuses":{"defense":2}},
    {"id":"lucky-coin",asset:"sim-card",name:"Tarjeta SIM","rarity":"Común","icon":"◉",type:"Tecnología","price":45,description:"Una tarjeta con señal de una red que no debería existir.","bonuses":{"critChance":0.02,"agility":1}},
    {"id":"leather-belt",asset:"toilet-paper-roll",name:"Rollo de papel higiénico","rarity":"Común","icon":"═",type:"Suministro","price":44,description:"Un básico de supervivencia que puede salvar la expedición.","bonuses":{"defense":1,"speed":1}},
    {"id":"silver-sabre",asset:"silver-cross-necklace",name:"Colgante de cruz","rarity":"Poco común","icon":"⚔",type:"Amuleto","price":92,description:"Una cruz de plata que ayuda a mantener la mente firme.","bonuses":{"attack":2,"agility":1}},
    {"id":"moss-cloak",asset:"leather-wallet",name:"Cartera de cuero","rarity":"Poco común","icon":"◈",type:"Accesorio","price":98,description:"Guarda unas monedas y un recuerdo que da confianza.","bonuses":{"defense":2,"speed":1}},
    {"id":"rune-vial",asset:"barca-jersey",name:"Camiseta blaugrana","rarity":"Poco común","icon":"♜",type:"Ropa","price":101,description:"Una camiseta de partido que inspira a todo el grupo.","bonuses":{"magic":2,"healingBonus":0.04}},
    {"id":"gambler-die",asset:"jbl-speaker",name:"Altavoz JBL","rarity":"Poco común","icon":"▪",type:"Tecnología","price":88,description:"Su música anima al grupo y marca el ritmo del combate.","bonuses":{"critChance":0.04,"agility":1}},
    {"id":"hunter-mask",asset:"flip-flops",name:"Chanclas","rarity":"Poco común","icon":"◒",type:"Calzado","price":105,description:"Cómodas y ligeras, permiten moverse con agilidad.","bonuses":{"defense":2,"agility":1}},
    {"id":"longbow-recurve",asset:"mahou-can",name:"Lata de Mahou","rarity":"Poco común","icon":"⌒",type:"Bebida","price":109,description:"Una lata fría para recuperar el ánimo durante la ruta.","bonuses":{"attack":2,"speed":1}},
    {"id":"silver-brooch",asset:"red-bandana",name:"Pañuelo rojo","rarity":"Poco común","icon":"✦",type:"Ropa","price":96,description:"Un pañuelo resistente que protege del polvo y el viento.","bonuses":{"magic":1,"defense":1,"healingBonus":0.04}},
    {"id":"moon-axe",asset:"straw-hat",name:"Sombrero de paja","rarity":"Rara","icon":"◐",type:"Cabeza","price":168,description:"Un sombrero ligero que protege del sol durante la expedición.","bonuses":{"attack":3,"defense":1}},
    {"id":"frost-ring",asset:"ninja-headband",name:"Bandana ninja","rarity":"Rara","icon":"◉",type:"Cabeza","price":158,description:"Una cinta de combate que mantiene la concentración.","bonuses":{"magic":2,"defense":1}},
    {"id":"guardian-gauntlets",asset:"game-controller",name:"Mando de consola","rarity":"Rara","icon":"♧",type:"Tecnología","price":176,description:"Un mando firme para reaccionar con precisión en cada desafío.","bonuses":{"attack":2,"defense":2}},
    {"id":"arcane-orb",asset:"red-mushroom",name:"Champiñón rojo","rarity":"Rara","icon":"◌",type:"Consumible","price":180,description:"Un hongo extraño cargado de energía.","bonuses":{"magic":3}},
    {"id":"shadow-cape",asset:"command-block",name:"Bloque de comandos","rarity":"Rara","icon":"◈",type:"Reliquia","price":171,description:"Un cubo de control que parece alterar las reglas del entorno.","bonuses":{"agility":2,"speed":2}},
    {"id":"crystal-spear",asset:"master-sword",name:"Espada maestra","rarity":"Rara","icon":"↟",type:"Arma","price":183,description:"Una hoja legendaria forjada para enfrentarse a la oscuridad.","bonuses":{"attack":2,"magic":2}},
    {"id":"sun-medallion",asset:"creeper",name:"Creeper","rarity":"Rara","icon":"☼",type:"Reliquia","price":165,description:"Una criatura explosiva convertida en talismán de combate.","bonuses":{"magic":2,"healingBonus":0.06}},
    {"id":"obsidian-scepter",asset:"flame-cape",name:"Capa de llamas","rarity":"Épica","icon":"♜",type:"Capa","price":292,description:"Una capa ardiente que protege y potencia la magia.","bonuses":{"magic":4,"speed":1}},
    {"id":"phoenix-feather",asset:"green-survey-cape",name:"Capa de exploración verde","rarity":"Épica","icon":"❧",type:"Capa","price":278,description:"Una capa resistente que representa a una compañía de exploradores.","bonuses":{"magic":3,"healingBonus":0.1}},
    {"id":"warden-shield",asset:"golden-snitch",name:"Snitch dorada","rarity":"Épica","icon":"⬡",type:"Reliquia","price":315,description:"Una esfera alada, veloz y muy difícil de atrapar.","bonuses":{"defense":4,"shieldBonus":0.08}},
    {"id":"storm-bow",asset:"orange-gi",name:"Uniforme de combate naranja","rarity":"Épica","icon":"⌒",type:"Armadura","price":304,description:"Un uniforme de entrenamiento que potencia fuerza y velocidad.","bonuses":{"attack":3,"speed":2,"critChance":0.04}},
    {"id":"witch-hat",asset:"sharingan-eye",name:"Sharingan","rarity":"Épica","icon":"♠",type:"Amuleto","price":286,description:"Un ojo legendario que anticipa los movimientos del rival.","bonuses":{"magic":3,"defense":2}},
    {"id":"ruby-gauntlets",asset:"blue-lightsaber",name:"Sable láser azul","rarity":"Épica","icon":"♧",type:"Arma","price":320,description:"Una hoja de energía precisa que protege a quien la empuña.","bonuses":{"attack":3,"agility":2}},
    {"id":"hourglass-charm",asset:"hylian-shield",name:"Escudo hyliano","rarity":"Épica","icon":"⌛",type:"Escudo","price":298,description:"Un escudo emblemático diseñado para detener golpes poderosos.","bonuses":{"speed":3,"agility":2}},
    {"id":"dragon-scale-mail",asset:"one-ring",name:"Anillo Único","rarity":"Legendaria","icon":"⬟",type:"Anillo","price":468,description:"Un anillo dorado cuyo poder crece cuanto más se usa.","bonuses":{"defense":5,"attack":2}},
    {"id":"sunforged-blade",asset:"assault-rifle",name:"Fusil de asalto","rarity":"Legendaria","icon":"⚔",type:"Arma","price":495,description:"Un rifle equilibrado para enfrentarse a grupos de enemigos.","bonuses":{"attack":5,"critChance":0.06}},
    {"id":"stormglass-orb",asset:"iron-man-helmet",name:"Casco de Iron Man","rarity":"Legendaria","icon":"◉",type:"Cabeza","price":482,description:"Un casco tecnológico que analiza cada amenaza al instante.","bonuses":{"magic":5,"speed":2}},
    {"id":"guardian-wings",asset:"sniper-rifle",name:"Fusil de precisión","rarity":"Legendaria","icon":"♢",type:"Arma","price":515,description:"Un rifle de largo alcance para acertar desde lejos.","bonuses":{"defense":3,"speed":3,"shieldBonus":0.1}},
    {"id":"void-crown",asset:"sword-in-stone",name:"Espada en la piedra","rarity":"Legendaria","icon":"♛",type:"Arma","price":530,description:"Una espada sellada que solo responde ante quien la merece.","bonuses":{"magic":4,"defense":3}},
    {"id":"phoenix-heart",asset:"purple-cube",name:"Cubo violeta","rarity":"Legendaria","icon":"♥",type:"Reliquia","price":540,description:"Un cubo misterioso que guarda energía en cada una de sus caras.","bonuses":{"magic":3,"healingBonus":0.14,"defense":2}},
    {"id":"titan-hammer",asset:"omnitrix-watch",name:"Omnitrix","rarity":"Legendaria","icon":"⚒",type:"Amuleto","price":550,description:"Un reloj alienígena que contiene transformaciones extraordinarias.","bonuses":{"attack":6,"defense":2}}
];
export const RARITY_ORDER=["Común","Poco común","Rara","Épica","Legendaria","Hyperrara"];
export const GACHA_RARITY_RATES=[
    {rarity:"Común",chance:50},{rarity:"Poco común",chance:25},{rarity:"Rara",chance:15},
    {rarity:"Épica",chance:7},{rarity:"Legendaria",chance:2.5},{rarity:"Hyperrara",chance:.5}
  ];
export const GACHA_COST=100,SHOP_REFRESH_COST=35,SHOP_STOCK_SIZE=4,MAX_EQUIPPED_ITEMS=5;
export const GACHA_ANIMATION_DURATIONS={spin:1350,drop:850,open:720};

export const items = [
    {id:"ration",name:"Ración de marcha",desc:"Comida seca para recuperar fuerzas en el bastión.",price:15,icon:"✚",kind:"rations"},
    {id:"bandage",name:"Venda de lino",desc:"Un paquete de vendas limpias para futuras expediciones.",price:20,icon:"╱",kind:"bandage"},
    {id:"tonic",name:"Tónico de raíz negra",desc:"Un frasco amargo de uso medicinal. Su fórmula es inestable.",price:35,icon:"⚗",kind:"tonic"},
    {id:"oil",name:"Aceite de lámpara",desc:"Combustible para no caminar a oscuras.",price:12,icon:"♨",kind:"oil"}
  ];

