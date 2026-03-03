// Each verb: { infinitive, type, conjugations: { tense: [yo, tú, él, nosotros, vosotros, ellos] } }
// participio: same form in all slots (no person inflection)
// subjuntivo_imp: imperfecto del subjuntivo (-ra form)

const VERBS = [
  // ---- -ar ----
  { infinitive: 'hablar', type: 'ar', conjugations: {
    presente:['hablo','hablas','habla','hablamos','habláis','hablan'],
    preterito:['hablé','hablaste','habló','hablamos','hablasteis','hablaron'],
    imperfecto:['hablaba','hablabas','hablaba','hablábamos','hablabais','hablaban'],
    futuro:['hablaré','hablarás','hablará','hablaremos','hablaréis','hablarán'],
    condicional:['hablaría','hablarías','hablaría','hablaríamos','hablaríais','hablarían'],
    subjuntivo:['hable','hables','hable','hablemos','habléis','hablen'],
    participio:['hablado','hablado','hablado','hablado','hablado','hablado'],
    subjuntivo_imp:['hablara','hablaras','hablara','habláramos','hablarais','hablaran']
  }},
  { infinitive: 'trabajar', type: 'ar', conjugations: {
    presente:['trabajo','trabajas','trabaja','trabajamos','trabajáis','trabajan'],
    preterito:['trabajé','trabajaste','trabajó','trabajamos','trabajasteis','trabajaron'],
    imperfecto:['trabajaba','trabajabas','trabajaba','trabajábamos','trabajabais','trabajaban'],
    futuro:['trabajaré','trabajarás','trabajará','trabajaremos','trabajaréis','trabajarán'],
    condicional:['trabajaría','trabajarías','trabajaría','trabajaríamos','trabajaríais','trabajarían'],
    subjuntivo:['trabaje','trabajes','trabaje','trabajemos','trabajéis','trabajen'],
    participio:['trabajado','trabajado','trabajado','trabajado','trabajado','trabajado'],
    subjuntivo_imp:['trabajara','trabajaras','trabajara','trabajáramos','trabajarais','trabajaran']
  }},
  { infinitive: 'estudiar', type: 'ar', conjugations: {
    presente:['estudio','estudias','estudia','estudiamos','estudiáis','estudian'],
    preterito:['estudié','estudiaste','estudió','estudiamos','estudiasteis','estudiaron'],
    imperfecto:['estudiaba','estudiabas','estudiaba','estudiábamos','estudiabais','estudiaban'],
    futuro:['estudiaré','estudiarás','estudiará','estudiaremos','estudiaréis','estudiarán'],
    condicional:['estudiaría','estudiarías','estudiaría','estudiaríamos','estudiaríais','estudiarían'],
    subjuntivo:['estudie','estudies','estudie','estudiemos','estudiéis','estudien'],
    participio:['estudiado','estudiado','estudiado','estudiado','estudiado','estudiado'],
    subjuntivo_imp:['estudiara','estudiaras','estudiara','estudiáramos','estudiarais','estudiaran']
  }},
  { infinitive: 'comprar', type: 'ar', conjugations: {
    presente:['compro','compras','compra','compramos','compráis','compran'],
    preterito:['compré','compraste','compró','compramos','comprasteis','compraron'],
    imperfecto:['compraba','comprabas','compraba','comprábamos','comprabais','compraban'],
    futuro:['compraré','comprarás','comprará','compraremos','compraréis','comprarán'],
    condicional:['compraría','comprarías','compraría','compraríamos','compraríais','comprarían'],
    subjuntivo:['compre','compres','compre','compremos','compréis','compren'],
    participio:['comprado','comprado','comprado','comprado','comprado','comprado'],
    subjuntivo_imp:['comprara','compraras','comprara','compráramos','comprarais','compraran']
  }},
  { infinitive: 'llamar', type: 'ar', conjugations: {
    presente:['llamo','llamas','llama','llamamos','llamáis','llaman'],
    preterito:['llamé','llamaste','llamó','llamamos','llamasteis','llamaron'],
    imperfecto:['llamaba','llamabas','llamaba','llamábamos','llamabais','llamaban'],
    futuro:['llamaré','llamarás','llamará','llamaremos','llamaréis','llamarán'],
    condicional:['llamaría','llamarías','llamaría','llamaríamos','llamaríais','llamarían'],
    subjuntivo:['llame','llames','llame','llamemos','llaméis','llamen'],
    participio:['llamado','llamado','llamado','llamado','llamado','llamado'],
    subjuntivo_imp:['llamara','llamaras','llamara','llamáramos','llamarais','llamaran']
  }},
  { infinitive: 'buscar', type: 'ar', conjugations: {
    presente:['busco','buscas','busca','buscamos','buscáis','buscan'],
    preterito:['busqué','buscaste','buscó','buscamos','buscasteis','buscaron'],
    imperfecto:['buscaba','buscabas','buscaba','buscábamos','buscabais','buscaban'],
    futuro:['buscaré','buscarás','buscará','buscaremos','buscaréis','buscarán'],
    condicional:['buscaría','buscarías','buscaría','buscaríamos','buscaríais','buscarían'],
    subjuntivo:['busque','busques','busque','busquemos','busquéis','busquen'],
    participio:['buscado','buscado','buscado','buscado','buscado','buscado'],
    subjuntivo_imp:['buscara','buscaras','buscara','buscáramos','buscarais','buscaran']
  }},
  { infinitive: 'sacar', type: 'ar', conjugations: {
    presente:['saco','sacas','saca','sacamos','sacáis','sacan'],
    preterito:['saqué','sacaste','sacó','sacamos','sacasteis','sacaron'],
    imperfecto:['sacaba','sacabas','sacaba','sacábamos','sacabais','sacaban'],
    futuro:['sacaré','sacarás','sacará','sacaremos','sacaréis','sacarán'],
    condicional:['sacaría','sacarías','sacaría','sacaríamos','sacaríais','sacarían'],
    subjuntivo:['saque','saques','saque','saquemos','saquéis','saquen'],
    participio:['sacado','sacado','sacado','sacado','sacado','sacado'],
    subjuntivo_imp:['sacara','sacaras','sacara','sacáramos','sacarais','sacaran']
  }},
  { infinitive: 'llegar', type: 'ar', conjugations: {
    presente:['llego','llegas','llega','llegamos','llegáis','llegan'],
    preterito:['llegué','llegaste','llegó','llegamos','llegasteis','llegaron'],
    imperfecto:['llegaba','llegabas','llegaba','llegábamos','llegabais','llegaban'],
    futuro:['llegaré','llegarás','llegará','llegaremos','llegaréis','llegarán'],
    condicional:['llegaría','llegarías','llegaría','llegaríamos','llegaríais','llegarían'],
    subjuntivo:['llegue','llegues','llegue','lleguemos','lleguéis','lleguen'],
    participio:['llegado','llegado','llegado','llegado','llegado','llegado'],
    subjuntivo_imp:['llegara','llegaras','llegara','llegáramos','llegarais','llegaran']
  }},
  { infinitive: 'tocar', type: 'ar', conjugations: {
    presente:['toco','tocas','toca','tocamos','tocáis','tocan'],
    preterito:['toqué','tocaste','tocó','tocamos','tocasteis','tocaron'],
    imperfecto:['tocaba','tocabas','tocaba','tocábamos','tocabais','tocaban'],
    futuro:['tocaré','tocarás','tocará','tocaremos','tocaréis','tocarán'],
    condicional:['tocaría','tocarías','tocaría','tocaríamos','tocaríais','tocarían'],
    subjuntivo:['toque','toques','toque','toquemos','toquéis','toquen'],
    participio:['tocado','tocado','tocado','tocado','tocado','tocado'],
    subjuntivo_imp:['tocara','tocaras','tocara','tocáramos','tocarais','tocaran']
  }},
  { infinitive: 'pagar', type: 'ar', conjugations: {
    presente:['pago','pagas','paga','pagamos','pagáis','pagan'],
    preterito:['pagué','pagaste','pagó','pagamos','pagasteis','pagaron'],
    imperfecto:['pagaba','pagabas','pagaba','pagábamos','pagabais','pagaban'],
    futuro:['pagaré','pagarás','pagará','pagaremos','pagaréis','pagarán'],
    condicional:['pagaría','pagarías','pagaría','pagaríamos','pagaríais','pagarían'],
    subjuntivo:['pague','pagues','pague','paguemos','paguéis','paguen'],
    participio:['pagado','pagado','pagado','pagado','pagado','pagado'],
    subjuntivo_imp:['pagara','pagaras','pagara','pagáramos','pagarais','pagaran']
  }},

  // ---- -er ----
  { infinitive: 'comer', type: 'er', conjugations: {
    presente:['como','comes','come','comemos','coméis','comen'],
    preterito:['comí','comiste','comió','comimos','comisteis','comieron'],
    imperfecto:['comía','comías','comía','comíamos','comíais','comían'],
    futuro:['comeré','comerás','comerá','comeremos','comeréis','comerán'],
    condicional:['comería','comerías','comería','comeríamos','comeríais','comerían'],
    subjuntivo:['coma','comas','coma','comamos','comáis','coman'],
    participio:['comido','comido','comido','comido','comido','comido'],
    subjuntivo_imp:['comiera','comieras','comiera','comiéramos','comierais','comieran']
  }},
  { infinitive: 'beber', type: 'er', conjugations: {
    presente:['bebo','bebes','bebe','bebemos','bebéis','beben'],
    preterito:['bebí','bebiste','bebió','bebimos','bebisteis','bebieron'],
    imperfecto:['bebía','bebías','bebía','bebíamos','bebíais','bebían'],
    futuro:['beberé','beberás','beberá','beberemos','beberéis','beberán'],
    condicional:['bebería','beberías','bebería','beberíamos','beberíais','beberían'],
    subjuntivo:['beba','bebas','beba','bebamos','bebáis','beban'],
    participio:['bebido','bebido','bebido','bebido','bebido','bebido'],
    subjuntivo_imp:['bebiera','bebieras','bebiera','bebiéramos','bebierais','bebieran']
  }},
  { infinitive: 'aprender', type: 'er', conjugations: {
    presente:['aprendo','aprendes','aprende','aprendemos','aprendéis','aprenden'],
    preterito:['aprendí','aprendiste','aprendió','aprendimos','aprendisteis','aprendieron'],
    imperfecto:['aprendía','aprendías','aprendía','aprendíamos','aprendíais','aprendían'],
    futuro:['aprenderé','aprenderás','aprenderá','aprenderemos','aprenderéis','aprenderán'],
    condicional:['aprendería','aprenderías','aprendería','aprenderíamos','aprenderíais','aprenderían'],
    subjuntivo:['aprenda','aprendas','aprenda','aprendamos','aprendáis','aprendan'],
    participio:['aprendido','aprendido','aprendido','aprendido','aprendido','aprendido'],
    subjuntivo_imp:['aprendiera','aprendieras','aprendiera','aprendiéramos','aprendierais','aprendieran']
  }},
  { infinitive: 'correr', type: 'er', conjugations: {
    presente:['corro','corres','corre','corremos','corréis','corren'],
    preterito:['corrí','corriste','corrió','corrimos','corristeis','corrieron'],
    imperfecto:['corría','corrías','corría','corríamos','corríais','corrían'],
    futuro:['correré','correrás','correrá','correremos','correréis','correrán'],
    condicional:['correría','correrías','correría','correríamos','correríais','correrían'],
    subjuntivo:['corra','corras','corra','corramos','corráis','corran'],
    participio:['corrido','corrido','corrido','corrido','corrido','corrido'],
    subjuntivo_imp:['corriera','corrieras','corriera','corriéramos','corrierais','corrieran']
  }},
  { infinitive: 'leer', type: 'er', conjugations: {
    presente:['leo','lees','lee','leemos','leéis','leen'],
    preterito:['leí','leíste','leyó','leímos','leísteis','leyeron'],
    imperfecto:['leía','leías','leía','leíamos','leíais','leían'],
    futuro:['leeré','leerás','leerá','leeremos','leeréis','leerán'],
    condicional:['leería','leerías','leería','leeríamos','leeríais','leerían'],
    subjuntivo:['lea','leas','lea','leamos','leáis','lean'],
    participio:['leído','leído','leído','leído','leído','leído'],
    subjuntivo_imp:['leyera','leyeras','leyera','leyéramos','leyerais','leyeran']
  }},
  { infinitive: 'vender', type: 'er', conjugations: {
    presente:['vendo','vendes','vende','vendemos','vendéis','venden'],
    preterito:['vendí','vendiste','vendió','vendimos','vendisteis','vendieron'],
    imperfecto:['vendía','vendías','vendía','vendíamos','vendíais','vendían'],
    futuro:['venderé','venderás','venderá','venderemos','venderéis','venderán'],
    condicional:['vendería','venderías','vendería','venderíamos','venderíais','venderían'],
    subjuntivo:['venda','vendas','venda','vendamos','vendáis','vendan'],
    participio:['vendido','vendido','vendido','vendido','vendido','vendido'],
    subjuntivo_imp:['vendiera','vendieras','vendiera','vendiéramos','vendierais','vendieran']
  }},

  // ---- -ir ----
  { infinitive: 'vivir', type: 'ir', conjugations: {
    presente:['vivo','vives','vive','vivimos','vivís','viven'],
    preterito:['viví','viviste','vivió','vivimos','vivisteis','vivieron'],
    imperfecto:['vivía','vivías','vivía','vivíamos','vivíais','vivían'],
    futuro:['viviré','vivirás','vivirá','viviremos','viviréis','vivirán'],
    condicional:['viviría','vivirías','viviría','viviríamos','viviríais','vivirían'],
    subjuntivo:['viva','vivas','viva','vivamos','viváis','vivan'],
    participio:['vivido','vivido','vivido','vivido','vivido','vivido'],
    subjuntivo_imp:['viviera','vivieras','viviera','viviéramos','vivierais','vivieran']
  }},
  { infinitive: 'escribir', type: 'ir', conjugations: {
    presente:['escribo','escribes','escribe','escribimos','escribís','escriben'],
    preterito:['escribí','escribiste','escribió','escribimos','escribisteis','escribieron'],
    imperfecto:['escribía','escribías','escribía','escribíamos','escribíais','escribían'],
    futuro:['escribiré','escribirás','escribirá','escribiremos','escribiréis','escribirán'],
    condicional:['escribiría','escribirías','escribiría','escribiríamos','escribiríais','escribirían'],
    subjuntivo:['escriba','escribas','escriba','escribamos','escribáis','escriban'],
    participio:['escrito','escrito','escrito','escrito','escrito','escrito'],
    subjuntivo_imp:['escribiera','escribieras','escribiera','escribiéramos','escribierais','escribieran']
  }},
  { infinitive: 'abrir', type: 'ir', conjugations: {
    presente:['abro','abres','abre','abrimos','abrís','abren'],
    preterito:['abrí','abriste','abrió','abrimos','abristeis','abrieron'],
    imperfecto:['abría','abrías','abría','abríamos','abríais','abrían'],
    futuro:['abriré','abrirás','abrirá','abriremos','abriréis','abrirán'],
    condicional:['abriría','abrirías','abriría','abriríamos','abriríais','abrirían'],
    subjuntivo:['abra','abras','abra','abramos','abráis','abran'],
    participio:['abierto','abierto','abierto','abierto','abierto','abierto'],
    subjuntivo_imp:['abriera','abrieras','abriera','abriéramos','abrierais','abrieran']
  }},
  { infinitive: 'decidir', type: 'ir', conjugations: {
    presente:['decido','decides','decide','decidimos','decidís','deciden'],
    preterito:['decidí','decidiste','decidió','decidimos','decidisteis','decidieron'],
    imperfecto:['decidía','decidías','decidía','decidíamos','decidíais','decidían'],
    futuro:['decidiré','decidirás','decidirá','decidiremos','decidiréis','decidirán'],
    condicional:['decidiría','decidirías','decidiría','decidiríamos','decidiríais','decidirían'],
    subjuntivo:['decida','decidas','decida','decidamos','decidáis','decidan'],
    participio:['decidido','decidido','decidido','decidido','decidido','decidido'],
    subjuntivo_imp:['decidiera','decidieras','decidiera','decidiéramos','decidierais','decidieran']
  }},
  { infinitive: 'recibir', type: 'ir', conjugations: {
    presente:['recibo','recibes','recibe','recibimos','recibís','reciben'],
    preterito:['recibí','recibiste','recibió','recibimos','recibisteis','recibieron'],
    imperfecto:['recibía','recibías','recibía','recibíamos','recibíais','recibían'],
    futuro:['recibiré','recibirás','recibirá','recibiremos','recibiréis','recibirán'],
    condicional:['recibiría','recibirías','recibiría','recibiríamos','recibiríais','recibirían'],
    subjuntivo:['reciba','recibas','reciba','recibamos','recibáis','reciban'],
    participio:['recibido','recibido','recibido','recibido','recibido','recibido'],
    subjuntivo_imp:['recibiera','recibieras','recibiera','recibiéramos','recibierais','recibieran']
  }},
  { infinitive: 'subir', type: 'ir', conjugations: {
    presente:['subo','subes','sube','subimos','subís','suben'],
    preterito:['subí','subiste','subió','subimos','subisteis','subieron'],
    imperfecto:['subía','subías','subía','subíamos','subíais','subían'],
    futuro:['subiré','subirás','subirá','subiremos','subiréis','subirán'],
    condicional:['subiría','subirías','subiría','subiríamos','subiríais','subirían'],
    subjuntivo:['suba','subas','suba','subamos','subáis','suban'],
    participio:['subido','subido','subido','subido','subido','subido'],
    subjuntivo_imp:['subiera','subieras','subiera','subiéramos','subierais','subieran']
  }},

  // ---- irregular ----
  { infinitive: 'ser', type: 'irregular', conjugations: {
    presente:['soy','eres','es','somos','sois','son'],
    preterito:['fui','fuiste','fue','fuimos','fuisteis','fueron'],
    imperfecto:['era','eras','era','éramos','erais','eran'],
    futuro:['seré','serás','será','seremos','seréis','serán'],
    condicional:['sería','serías','sería','seríamos','seríais','serían'],
    subjuntivo:['sea','seas','sea','seamos','seáis','sean'],
    participio:['sido','sido','sido','sido','sido','sido'],
    subjuntivo_imp:['fuera','fueras','fuera','fuéramos','fuerais','fueran']
  }},
  { infinitive: 'estar', type: 'irregular', conjugations: {
    presente:['estoy','estás','está','estamos','estáis','están'],
    preterito:['estuve','estuviste','estuvo','estuvimos','estuvisteis','estuvieron'],
    imperfecto:['estaba','estabas','estaba','estábamos','estabais','estaban'],
    futuro:['estaré','estarás','estará','estaremos','estaréis','estarán'],
    condicional:['estaría','estarías','estaría','estaríamos','estaríais','estarían'],
    subjuntivo:['esté','estés','esté','estemos','estéis','estén'],
    participio:['estado','estado','estado','estado','estado','estado'],
    subjuntivo_imp:['estuviera','estuvieras','estuviera','estuviéramos','estuvierais','estuvieran']
  }},
  { infinitive: 'ir', type: 'irregular', conjugations: {
    presente:['voy','vas','va','vamos','vais','van'],
    preterito:['fui','fuiste','fue','fuimos','fuisteis','fueron'],
    imperfecto:['iba','ibas','iba','íbamos','ibais','iban'],
    futuro:['iré','irás','irá','iremos','iréis','irán'],
    condicional:['iría','irías','iría','iríamos','iríais','irían'],
    subjuntivo:['vaya','vayas','vaya','vayamos','vayáis','vayan'],
    participio:['ido','ido','ido','ido','ido','ido'],
    subjuntivo_imp:['fuera','fueras','fuera','fuéramos','fuerais','fueran']
  }},
  { infinitive: 'tener', type: 'irregular', conjugations: {
    presente:['tengo','tienes','tiene','tenemos','tenéis','tienen'],
    preterito:['tuve','tuviste','tuvo','tuvimos','tuvisteis','tuvieron'],
    imperfecto:['tenía','tenías','tenía','teníamos','teníais','tenían'],
    futuro:['tendré','tendrás','tendrá','tendremos','tendréis','tendrán'],
    condicional:['tendría','tendrías','tendría','tendríamos','tendríais','tendrían'],
    subjuntivo:['tenga','tengas','tenga','tengamos','tengáis','tengan'],
    participio:['tenido','tenido','tenido','tenido','tenido','tenido'],
    subjuntivo_imp:['tuviera','tuvieras','tuviera','tuviéramos','tuvierais','tuvieran']
  }},
  { infinitive: 'hacer', type: 'irregular', conjugations: {
    presente:['hago','haces','hace','hacemos','hacéis','hacen'],
    preterito:['hice','hiciste','hizo','hicimos','hicisteis','hicieron'],
    imperfecto:['hacía','hacías','hacía','hacíamos','hacíais','hacían'],
    futuro:['haré','harás','hará','haremos','haréis','harán'],
    condicional:['haría','harías','haría','haríamos','haríais','harían'],
    subjuntivo:['haga','hagas','haga','hagamos','hagáis','hagan'],
    participio:['hecho','hecho','hecho','hecho','hecho','hecho'],
    subjuntivo_imp:['hiciera','hicieras','hiciera','hiciéramos','hicierais','hicieran']
  }},
  { infinitive: 'poder', type: 'irregular', conjugations: {
    presente:['puedo','puedes','puede','podemos','podéis','pueden'],
    preterito:['pude','pudiste','pudo','pudimos','pudisteis','pudieron'],
    imperfecto:['podía','podías','podía','podíamos','podíais','podían'],
    futuro:['podré','podrás','podrá','podremos','podréis','podrán'],
    condicional:['podría','podrías','podría','podríamos','podríais','podrían'],
    subjuntivo:['pueda','puedas','pueda','podamos','podáis','puedan'],
    participio:['podido','podido','podido','podido','podido','podido'],
    subjuntivo_imp:['pudiera','pudieras','pudiera','pudiéramos','pudierais','pudieran']
  }},
  { infinitive: 'decir', type: 'irregular', conjugations: {
    presente:['digo','dices','dice','decimos','decís','dicen'],
    preterito:['dije','dijiste','dijo','dijimos','dijisteis','dijeron'],
    imperfecto:['decía','decías','decía','decíamos','decíais','decían'],
    futuro:['diré','dirás','dirá','diremos','diréis','dirán'],
    condicional:['diría','dirías','diría','diríamos','diríais','dirían'],
    subjuntivo:['diga','digas','diga','digamos','digáis','digan'],
    participio:['dicho','dicho','dicho','dicho','dicho','dicho'],
    subjuntivo_imp:['dijera','dijeras','dijera','dijéramos','dijerais','dijeran']
  }},
  { infinitive: 'querer', type: 'irregular', conjugations: {
    presente:['quiero','quieres','quiere','queremos','queréis','quieren'],
    preterito:['quise','quisiste','quiso','quisimos','quisisteis','quisieron'],
    imperfecto:['quería','querías','quería','queríamos','queríais','querían'],
    futuro:['querré','querrás','querrá','querremos','querréis','querrán'],
    condicional:['querría','querrías','querría','querríamos','querríais','querrían'],
    subjuntivo:['quiera','quieras','quiera','queramos','queráis','quieran'],
    participio:['querido','querido','querido','querido','querido','querido'],
    subjuntivo_imp:['quisiera','quisieras','quisiera','quisiéramos','quisierais','quisieran']
  }},
  { infinitive: 'saber', type: 'irregular', conjugations: {
    presente:['sé','sabes','sabe','sabemos','sabéis','saben'],
    preterito:['supe','supiste','supo','supimos','supisteis','supieron'],
    imperfecto:['sabía','sabías','sabía','sabíamos','sabíais','sabían'],
    futuro:['sabré','sabrás','sabrá','sabremos','sabréis','sabrán'],
    condicional:['sabría','sabrías','sabría','sabríamos','sabríais','sabrían'],
    subjuntivo:['sepa','sepas','sepa','sepamos','sepáis','sepan'],
    participio:['sabido','sabido','sabido','sabido','sabido','sabido'],
    subjuntivo_imp:['supiera','supieras','supiera','supiéramos','supierais','supieran']
  }},
  { infinitive: 'poner', type: 'irregular', conjugations: {
    presente:['pongo','pones','pone','ponemos','ponéis','ponen'],
    preterito:['puse','pusiste','puso','pusimos','pusisteis','pusieron'],
    imperfecto:['ponía','ponías','ponía','poníamos','poníais','ponían'],
    futuro:['pondré','pondrás','pondrá','pondremos','pondréis','pondrán'],
    condicional:['pondría','pondrías','pondría','pondríamos','pondríais','pondrían'],
    subjuntivo:['ponga','pongas','ponga','pongamos','pongáis','pongan'],
    participio:['puesto','puesto','puesto','puesto','puesto','puesto'],
    subjuntivo_imp:['pusiera','pusieras','pusiera','pusiéramos','pusierais','pusieran']
  }},
  { infinitive: 'venir', type: 'irregular', conjugations: {
    presente:['vengo','vienes','viene','venimos','venís','vienen'],
    preterito:['vine','viniste','vino','vinimos','vinisteis','vinieron'],
    imperfecto:['venía','venías','venía','veníamos','veníais','venían'],
    futuro:['vendré','vendrás','vendrá','vendremos','vendréis','vendrán'],
    condicional:['vendría','vendrías','vendría','vendríamos','vendríais','vendrían'],
    subjuntivo:['venga','vengas','venga','vengamos','vengáis','vengan'],
    participio:['venido','venido','venido','venido','venido','venido'],
    subjuntivo_imp:['viniera','vinieras','viniera','viniéramos','vinierais','vinieran']
  }},
  { infinitive: 'dar', type: 'irregular', conjugations: {
    presente:['doy','das','da','damos','dais','dan'],
    preterito:['di','diste','dio','dimos','disteis','dieron'],
    imperfecto:['daba','dabas','daba','dábamos','dabais','daban'],
    futuro:['daré','darás','dará','daremos','daréis','darán'],
    condicional:['daría','darías','daría','daríamos','daríais','darían'],
    subjuntivo:['dé','des','dé','demos','deis','den'],
    participio:['dado','dado','dado','dado','dado','dado'],
    subjuntivo_imp:['diera','dieras','diera','diéramos','dierais','dieran']
  }},
  { infinitive: 'salir', type: 'irregular', conjugations: {
    presente:['salgo','sales','sale','salimos','salís','salen'],
    preterito:['salí','saliste','salió','salimos','salisteis','salieron'],
    imperfecto:['salía','salías','salía','salíamos','salíais','salían'],
    futuro:['saldré','saldrás','saldrá','saldremos','saldréis','saldrán'],
    condicional:['saldría','saldrías','saldría','saldríamos','saldríais','saldrían'],
    subjuntivo:['salga','salgas','salga','salgamos','salgáis','salgan'],
    participio:['salido','salido','salido','salido','salido','salido'],
    subjuntivo_imp:['saliera','salieras','saliera','saliéramos','salierais','salieran']
  }},
  { infinitive: 'conocer', type: 'irregular', conjugations: {
    presente:['conozco','conoces','conoce','conocemos','conocéis','conocen'],
    preterito:['conocí','conociste','conoció','conocimos','conocisteis','conocieron'],
    imperfecto:['conocía','conocías','conocía','conocíamos','conocíais','conocían'],
    futuro:['conoceré','conocerás','conocerá','conoceremos','conoceréis','conocerán'],
    condicional:['conocería','conocerías','conocería','conoceríamos','conoceríais','conocerían'],
    subjuntivo:['conozca','conozcas','conozca','conozcamos','conozcáis','conozcan'],
    participio:['conocido','conocido','conocido','conocido','conocido','conocido'],
    subjuntivo_imp:['conociera','conocieras','conociera','conociéramos','conocierais','conocieran']
  }},
  { infinitive: 'dormir', type: 'irregular', conjugations: {
    presente:['duermo','duermes','duerme','dormimos','dormís','duermen'],
    preterito:['dormí','dormiste','durmió','dormimos','dormisteis','durmieron'],
    imperfecto:['dormía','dormías','dormía','dormíamos','dormíais','dormían'],
    futuro:['dormiré','dormirás','dormirá','dormiremos','dormiréis','dormirán'],
    condicional:['dormiría','dormirías','dormiría','dormiríamos','dormiríais','dormirían'],
    subjuntivo:['duerma','duermas','duerma','durmamos','durmáis','duerman'],
    participio:['dormido','dormido','dormido','dormido','dormido','dormido'],
    subjuntivo_imp:['durmiera','durmieras','durmiera','durmiéramos','durmierais','durmieran']
  }},
  { infinitive: 'pedir', type: 'irregular', conjugations: {
    presente:['pido','pides','pide','pedimos','pedís','piden'],
    preterito:['pedí','pediste','pidió','pedimos','pedisteis','pidieron'],
    imperfecto:['pedía','pedías','pedía','pedíamos','pedíais','pedían'],
    futuro:['pediré','pedirás','pedirá','pediremos','pediréis','pedirán'],
    condicional:['pediría','pedirías','pediría','pediríamos','pedirías','pedirían'],
    subjuntivo:['pida','pidas','pida','pidamos','pidáis','pidan'],
    participio:['pedido','pedido','pedido','pedido','pedido','pedido'],
    subjuntivo_imp:['pidiera','pidieras','pidiera','pidiéramos','pidierais','pidieran']
  }}
];
