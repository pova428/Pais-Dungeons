export const EQUIPMENT_ITEMS = [
    {id:"copper-ring",name:"Anillo de cobre",rarity:"Común",icon:"◉",type:"Anillo",price:35,description:"Un aro sencillo que protege contra golpes pequeños.",bonuses:{defense:1}},
    {id:"worn-gloves",name:"Guantes gastados",rarity:"Común",icon:"♧",type:"Guantes",price:38,description:"Mejor agarre para armas y herramientas.",bonuses:{attack:1,agility:1}},
    {id:"dusty-grimoire",name:"Grimorio polvoriento",rarity:"Común",icon:"▤",type:"Reliquia",price:40,description:"Unas pocas páginas aún conservan energía.",bonuses:{magic:1}},
    {id:"hunter-boots",name:"Botas del rastreador",rarity:"Poco común",icon:"⌁",type:"Botas",price:75,description:"Su suela ligera permite reaccionar antes.",bonuses:{speed:2,agility:1}},
    {id:"bone-pendant",name:"Colgante de hueso",rarity:"Poco común",icon:"♢",type:"Amuleto",price:82,description:"Un fragmento tallado que estabiliza la magia.",bonuses:{magic:2,defense:1}},
    {id:"thorn-band",name:"Banda de espinas",rarity:"Poco común",icon:"✥",type:"Anillo",price:88,description:"Duele llevarla, pero endurece el brazo.",bonuses:{attack:2}},
    {id:"bastion-buckle",name:"Hebilla del bastión",rarity:"Rara",icon:"⬟",type:"Armadura",price:145,description:"Una pieza de metal recuperada de una antigua guardia.",bonuses:{defense:3,attack:1}},
    {id:"ember-tome",name:"Tomo de brasa",rarity:"Rara",icon:"♨",type:"Reliquia",price:155,description:"Sus páginas guardan calor arcano.",bonuses:{magic:3}},
    {id:"eagle-charm",name:"Amuleto del águila",rarity:"Rara",icon:"⌖",type:"Amuleto",price:165,description:"Afina los reflejos y favorece los golpes precisos.",bonuses:{agility:2,critChance:.04}},
    {id:"ash-crown",name:"Corona de ceniza",rarity:"Épica",icon:"♛",type:"Reliquia",price:260,description:"Una corona quemada que aún conserva poder.",bonuses:{magic:3,defense:2,speed:1}},
    {id:"duelist-sash",name:"Faja del duelista",rarity:"Épica",icon:"╱",type:"Armadura",price:275,description:"Ligera y flexible, acompaña cada movimiento.",bonuses:{attack:3,agility:2}},
    {id:"green-cross",name:"Cruz de savia",rarity:"Épica",icon:"✚",type:"Amuleto",price:290,description:"Aumenta la energía de las curaciones.",bonuses:{magic:2,healingBonus:.12}},
    {id:"bloodfang",name:"Colmillo carmesí",rarity:"Legendaria",icon:"牙",type:"Arma",price:440,description:"Un filo antiguo que premia la agresividad.",bonuses:{attack:4,agility:2,critChance:.08}},
    {id:"titan-core",name:"Núcleo del titán",rarity:"Legendaria",icon:"⬢",type:"Armadura",price:465,description:"Una piedra pesada que refuerza cualquier defensa.",bonuses:{defense:5,shieldBonus:.12}},
    {id:"star-heart",name:"Corazón estelar",rarity:"Legendaria",icon:"✦",type:"Reliquia",price:490,description:"Concentra una gran cantidad de energía mágica.",bonuses:{magic:4,healingBonus:.08}},
    {id:"navaja-de-ala",name:"Navaja de Ala",rarity:"Hyperrara",icon:"⚔",type:"Arma única",price:0,character:"duelist",description:"La navaja legendaria de Salim. Su filo parece moverse antes que la mano.",bonuses:{attack:5,speed:3,agility:3,critChance:.12}},
    {id:"varita-aula-prohibida",name:"Varita del Aula Prohibida",rarity:"Hyperrara",icon:"✧",type:"Báculo único",price:0,character:"guardian",description:"La magia olvidada del instituto responde a Pol.",bonuses:{magic:5,speed:2,agility:2,critChance:.08}},
    {id:"antivirus-raiz",name:"Antivirus Raíz",rarity:"Hyperrara",icon:"✚",type:"Reliquia única",price:0,character:"arcanist",description:"Un núcleo curativo que limpia cualquier corrupción.",bonuses:{magic:4,defense:3,healingBonus:.25}},
    {id:"escudo-de-los-cinco",name:"Escudo de los Cinco",rarity:"Hyperrara",icon:"⬡",type:"Escudo único",price:0,character:"tracker",description:"El bastión de Ivan convertido en una defensa imposible de quebrar.",bonuses:{defense:7,speed:2,shieldBonus:.25}},
    {id:"balon-del-ultimo-gol",name:"Balón del Último Gol",rarity:"Hyperrara",icon:"⚽",type:"Reliquia única",price:0,character:"alchemist",description:"El balón que convierte cada remate de Alex en una jugada decisiva.",bonuses:{attack:4,defense:2,speed:3,critChance:.08}},
    {"id":"linen-hood","name":"Capucha de lino","rarity":"Común","icon":"♟","type":"Cabeza","price":42,"description":"Tela remendada que protege del polvo y el frío.","bonuses":{"defense":1,"agility":1}},
    {"id":"scout-boots","name":"Botas de explorador","rarity":"Común","icon":"⌁","type":"Botas","price":46,"description":"Cuero flexible con clavos de repuesto.","bonuses":{"speed":1,"agility":1}},
    {"id":"iron-dagger","name":"Daga de hierro","rarity":"Común","icon":"†","type":"Arma","price":50,"description":"Hoja corta, pesada y fácil de afilar.","bonuses":{"attack":2}},
    {"id":"healing-flask","name":"Frasco de hierbas","rarity":"Común","icon":"♧","type":"Consumible","price":48,"description":"Un remedio sencillo para estabilizar el pulso.","bonuses":{"magic":1,"healingBonus":0.03}},
    {"id":"wooden-shield","name":"Rodela de roble","rarity":"Común","icon":"⬡","type":"Escudo","price":53,"description":"Madera dura reforzada con dos bandas de hierro.","bonuses":{"defense":2}},
    {"id":"lucky-coin","name":"Moneda de la suerte","rarity":"Común","icon":"◉","type":"Amuleto","price":45,"description":"Una moneda gastada con una estrella grabada.","bonuses":{"critChance":0.02,"agility":1}},
    {"id":"leather-belt","name":"Cinturón de cuero","rarity":"Común","icon":"═","type":"Armadura","price":44,"description":"Hebilla sencilla y bolsillos para herramientas.","bonuses":{"defense":1,"speed":1}},
    {"id":"silver-sabre","name":"Sable de plata","rarity":"Poco común","icon":"⚔","type":"Arma","price":92,"description":"Una hoja curva que refleja la luz de las antorchas.","bonuses":{"attack":2,"agility":1}},
    {"id":"moss-cloak","name":"Capa de musgo","rarity":"Poco común","icon":"◈","type":"Capa","price":98,"description":"Se mezcla con los muros húmedos de las ruinas.","bonuses":{"defense":2,"speed":1}},
    {"id":"rune-vial","name":"Vial de runas","rarity":"Poco común","icon":"♜","type":"Reliquia","price":101,"description":"Pequeñas marcas brillan dentro del cristal.","bonuses":{"magic":2,"healingBonus":0.04}},
    {"id":"gambler-die","name":"Dado del tahúr","rarity":"Poco común","icon":"▪","type":"Amuleto","price":88,"description":"Sus caras esconden una pequeña bendición.","bonuses":{"critChance":0.04,"agility":1}},
    {"id":"hunter-mask","name":"Máscara del cazador","rarity":"Poco común","icon":"◒","type":"Cabeza","price":105,"description":"Una máscara de cuero con lentes ámbar.","bonuses":{"defense":2,"agility":1}},
    {"id":"longbow-recurve","name":"Arco recurvo","rarity":"Poco común","icon":"⌒","type":"Arma","price":109,"description":"Madera laminada y cuerda trenzada.","bonuses":{"attack":2,"speed":1}},
    {"id":"silver-brooch","name":"Broche de plata","rarity":"Poco común","icon":"✦","type":"Amuleto","price":96,"description":"Un broche con una piedra de río pulida.","bonuses":{"magic":1,"defense":1,"healingBonus":0.04}},
    {"id":"moon-axe","name":"Hacha de luna","rarity":"Rara","icon":"◐","type":"Arma","price":168,"description":"Su filo ancho lleva grabadas fases lunares.","bonuses":{"attack":3,"defense":1}},
    {"id":"frost-ring","name":"Anillo de escarcha","rarity":"Rara","icon":"◉","type":"Anillo","price":158,"description":"Una gema helada enfría la piel sin dañarla.","bonuses":{"magic":2,"defense":1}},
    {"id":"guardian-gauntlets","name":"Guanteletes del guardián","rarity":"Rara","icon":"♧","type":"Guantes","price":176,"description":"Dedos articulados y placas de acero azul.","bonuses":{"attack":2,"defense":2}},
    {"id":"arcane-orb","name":"Orbe arcano","rarity":"Rara","icon":"◌","type":"Reliquia","price":180,"description":"Una esfera de cristal guarda un núcleo luminoso.","bonuses":{"magic":3}},
    {"id":"shadow-cape","name":"Manto de penumbra","rarity":"Rara","icon":"◈","type":"Capa","price":171,"description":"La tela oscura absorbe la luz de las salas.","bonuses":{"agility":2,"speed":2}},
    {"id":"crystal-spear","name":"Lanza de cristal","rarity":"Rara","icon":"↟","type":"Arma","price":183,"description":"La punta facetada concentra energía mágica.","bonuses":{"attack":2,"magic":2}},
    {"id":"sun-medallion","name":"Medallón solar","rarity":"Rara","icon":"☼","type":"Amuleto","price":165,"description":"Un disco dorado calienta a quien lo lleva.","bonuses":{"magic":2,"healingBonus":0.06}},
    {"id":"obsidian-scepter","name":"Cetro de obsidiana","rarity":"Épica","icon":"♜","type":"Báculo","price":292,"description":"Una gema oscura corona su empuñadura tallada.","bonuses":{"magic":4,"speed":1}},
    {"id":"phoenix-feather","name":"Pluma del fénix","rarity":"Épica","icon":"❧","type":"Reliquia","price":278,"description":"Una pluma encendida que nunca termina de arder.","bonuses":{"magic":3,"healingBonus":0.1}},
    {"id":"warden-shield","name":"Escudo del alcaide","rarity":"Épica","icon":"⬡","type":"Escudo","price":315,"description":"Cinco remaches protegen un emblema antiguo.","bonuses":{"defense":4,"shieldBonus":0.08}},
    {"id":"storm-bow","name":"Arco de tormenta","rarity":"Épica","icon":"⌒","type":"Arma","price":304,"description":"La cuerda vibra con electricidad azul.","bonuses":{"attack":3,"speed":2,"critChance":0.04}},
    {"id":"witch-hat","name":"Sombrero de la bruja gris","rarity":"Épica","icon":"♠","type":"Cabeza","price":286,"description":"El ala protege de maldiciones y lluvia.","bonuses":{"magic":3,"defense":2}},
    {"id":"ruby-gauntlets","name":"Guantes de rubí","rarity":"Épica","icon":"♧","type":"Guantes","price":320,"description":"Guanteletes articulados con gemas rojas.","bonuses":{"attack":3,"agility":2}},
    {"id":"hourglass-charm","name":"Amuleto de arena","rarity":"Épica","icon":"⌛","type":"Amuleto","price":298,"description":"Un reloj de arena minúsculo ralentiza el peligro.","bonuses":{"speed":3,"agility":2}},
    {"id":"dragon-scale-mail","name":"Malla de escamas dracónicas","rarity":"Legendaria","icon":"⬟","type":"Armadura","price":468,"description":"Escamas rojas ensambladas como una armadura ligera.","bonuses":{"defense":5,"attack":2}},
    {"id":"sunforged-blade","name":"Hoja solar","rarity":"Legendaria","icon":"⚔","type":"Arma","price":495,"description":"El filo dorado deja una estela de luz cálida.","bonuses":{"attack":5,"critChance":0.06}},
    {"id":"stormglass-orb","name":"Orbe de tormenta","rarity":"Legendaria","icon":"◉","type":"Reliquia","price":482,"description":"Un relámpago permanece atrapado en su interior.","bonuses":{"magic":5,"speed":2}},
    {"id":"guardian-wings","name":"Alas del guardián","rarity":"Legendaria","icon":"♢","type":"Capa","price":515,"description":"Plumas metálicas desvían golpes y proyectiles.","bonuses":{"defense":3,"speed":3,"shieldBonus":0.1}},
    {"id":"void-crown","name":"Corona del vacío","rarity":"Legendaria","icon":"♛","type":"Cabeza","price":530,"description":"Puntas de obsidiana rodean una gema violeta.","bonuses":{"magic":4,"defense":3}},
    {"id":"phoenix-heart","name":"Corazón de fénix","rarity":"Legendaria","icon":"♥","type":"Reliquia","price":540,"description":"Una brasa viva devuelve fuerza a la compañía.","bonuses":{"magic":3,"healingBonus":0.14,"defense":2}},
    {"id":"titan-hammer","name":"Martillo del titán","rarity":"Legendaria","icon":"⚒","type":"Arma","price":550,"description":"Cabeza de piedra rúnica montada en un mango de hierro.","bonuses":{"attack":6,"defense":2}}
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

