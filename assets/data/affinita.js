// Astrinrete — Affinità di coppia e tra amici
// Percentuali simmetriche (media dei due valori del sito attuale, 27 dicembre 2026); testi riscritti senza duplicati, da approvare da Adolfo.
const ASTRINRETE_AFFINITA = {
  "Ariete": {
    "Ariete": {
      "coppia": {
        "percentuale": 75,
        "testo": "Due fuochi che si riconoscono al primo sguardo: l'entusiasmo dell'uno accende quello dell'altro e la noia fatica a trovare spazio. La scintilla da gestire è la fretta condivisa: quando entrambi volete partire subito, una pausa breve evita che la discussione diventi una gara."
      },
      "amici": {
        "percentuale": 95,
        "testo": "Tra voi l'amicizia ha il passo di una corsa fatta insieme, con incoraggiamenti sinceri e voglia di provare. Il punto delicato è la competizione scherzosa che può diventare seria: ridere di chi arriva prima mantiene il gioco leggero."
      }
    },
    "Toro": {
      "coppia": {
        "percentuale": 84,
        "testo": "Lo slancio dell'Ariete incontra la calma concreta del Toro e trova un terreno dove costruire senza spegnersi. Vi unisce il desiderio di cose vere e tangibili; la differenza è nei tempi, rapidi da una parte e pazienti dall'altra, da accordare senza forzare."
      },
      "amici": {
        "percentuale": 78,
        "testo": "Come amici vi compensate bene: uno propone l'avventura, l'altro sceglie il posto giusto e porta la merenda. Serve solo rispettare i ritmi, perché l'insistenza di chi ha fretta può stancare chi ama assaporare le cose con calma."
      }
    },
    "Gemelli": {
      "coppia": {
        "percentuale": 72,
        "testo": "Curiosità e movimento vi tengono svegli: insieme le idee nascono in fretta e diventano subito progetti da provare. La differenza da curare è la dispersione, perché entrambi rischiate di iniziare molto e finire poco se non vi date un punto d'arrivo comune."
      },
      "amici": {
        "percentuale": 72,
        "testo": "La vostra complicità vive di battute, notizie scambiate e piani improvvisati che spesso riescono meglio del previsto. Quando le opinioni si accavallano, ascoltare fino in fondo la frase dell'altro evita malintesi inutili."
      }
    },
    "Cancro": {
      "coppia": {
        "percentuale": 90,
        "testo": "Energia e tenerezza si cercano in voi: l'Ariete porta coraggio, il Cancro porta calore e memoria dei gesti che contano. La differenza è nel modo di reagire alle ferite, diretto da una parte e riservato dall'altra; parole dolci al momento giusto sciolgono quasi tutto."
      },
      "amici": {
        "percentuale": 84,
        "testo": "Tra amici siete una squadra protettiva: uno difende, l'altro consola, e chi vi sta vicino si sente al sicuro. Solo, chi è più sensibile ha bisogno di non essere travolto dall'entusiasmo altrui quando desidera quiete."
      }
    },
    "Leone": {
      "coppia": {
        "percentuale": 90,
        "testo": "Due segni di fuoco che si ammirano: insieme avete presenza, generosità e voglia di celebrare la vita in grande. La differenza da gestire è il bisogno di riconoscimento di entrambi; applaudirvi a vicenda, senza contare i turni, mantiene viva la luce."
      },
      "amici": {
        "percentuale": 91,
        "testo": "La vostra amicizia è luminosa e leale, di quelle che trascinano il gruppo e trasformano una serata qualunque in un ricordo. Attenzione solo a non rubarvi la scena: c'è spazio per brillare in due."
      }
    },
    "Vergine": {
      "coppia": {
        "percentuale": 80,
        "testo": "L'impulso dell'Ariete trova nella Vergine una mente lucida che trasforma l'entusiasmo in risultati concreti. Vi unisce il desiderio di migliorare le cose; la differenza è tra partire subito e controllare prima, e si supera decidendo insieme quando è il momento di agire."
      },
      "amici": {
        "percentuale": 87,
        "testo": "Come amici funzionate come motore e mappa: uno spinge, l'altro indica la strada più sensata. Le critiche, se dette con dolcezza e non nel calore dell'azione, diventano il vostro modo di aiutarvi davvero."
      }
    },
    "Bilancia": {
      "coppia": {
        "percentuale": 88,
        "testo": "Segni opposti che si attraggono: l'Ariete porta decisione, la Bilancia porta grazia e senso della misura. Vi unisce il gusto per la bellezza e per le scelte condivise; la differenza è tra dire tutto subito e cercare la forma giusta, e si compone ascoltando prima di rispondere."
      },
      "amici": {
        "percentuale": 81,
        "testo": "Tra amici siete complementari: uno rompe il ghiaccio, l'altro mette tutti a proprio agio. Il piccolo rischio è rimandare le decisioni per non scontentare nessuno; una scelta chiara, anche imperfetta, vi libera entrambi."
      }
    },
    "Scorpione": {
      "coppia": {
        "percentuale": 86,
        "testo": "Intensità è la parola che vi somiglia: entrambi vivete le emozioni senza mezze misure e cercate verità, non apparenze. La differenza è tra l'apertura immediata dell'Ariete e la riservatezza dello Scorpione; la fiducia cresce quando nessuno dei due forza i tempi dell'altro."
      },
      "amici": {
        "percentuale": 90,
        "testo": "La vostra amicizia è profonda e protettiva, di quelle in cui ci si confida l'essenziale senza bisogno di tante parole. Quando nasce un attrito, chiarirlo presto evita che il silenzio lo renda più grande."
      }
    },
    "Sagittario": {
      "coppia": {
        "percentuale": 88,
        "testo": "Avventura, schiettezza e risate: insieme il mondo sembra più grande e ogni progetto una partenza possibile. La differenza da gestire è la franchezza di entrambi, che a volte arriva prima della delicatezza; dirsi le cose con un sorriso le rende più leggere."
      },
      "amici": {
        "percentuale": 70,
        "testo": "Come amici siete compagni di viaggio ideali, curiosi e pronti a partire anche con poco preavviso. Il punto fragile sono gli impegni presi sull'onda dell'entusiasmo: confermarli a mente fredda evita delusioni reciproche."
      }
    },
    "Capricorno": {
      "coppia": {
        "percentuale": 76,
        "testo": "Ambizione e concretezza vi avvicinano: l'Ariete accende l'idea, il Capricorno la porta fino in fondo con costanza. La differenza è tra il tutto subito e il passo dopo passo; riconoscere il valore di entrambi i ritmi trasforma la tensione in forza."
      },
      "amici": {
        "percentuale": 82,
        "testo": "Tra amici vi rispettate per la serietà con cui affrontate le cose, anche quando scherzate. Chi è più prudente può sembrare frenante a chi vuole partire: spiegare le ragioni, invece di imporsi, mantiene l'equilibrio."
      }
    },
    "Acquario": {
      "coppia": {
        "percentuale": 80,
        "testo": "Originalità e coraggio si alimentano a vicenda: insieme osate pensare diversamente e difendere le vostre idee. La differenza è tra il calore immediato dell'Ariete e il distacco riflessivo dell'Acquario; lasciare spazio senza allontanarsi è la vostra chiave."
      },
      "amici": {
        "percentuale": 84,
        "testo": "La vostra amicizia è stimolante e libera, fatta di progetti insoliti e conversazioni che aprono la mente. Quando uno dei due si chiude nelle proprie idee, una domanda sincera riapre il dialogo meglio di una discussione."
      }
    },
    "Pesci": {
      "coppia": {
        "percentuale": 80,
        "testo": "Fuoco e acqua che si cercano: l'Ariete porta slancio, i Pesci portano immaginazione e dolcezza. Vi unisce una sensibilità nascosta sotto l'energia; la differenza è tra agire e sognare, e si supera proteggendo i sogni con gesti concreti."
      },
      "amici": {
        "percentuale": 90,
        "testo": "Come amici vi fate bene in modo complementare: uno incoraggia a osare, l'altro insegna ad ascoltare ciò che si muove dentro. Serve delicatezza nelle parole, perché chi è più sensibile registra anche i toni più lievi."
      }
    }
  },
  "Toro": {
    "Ariete": {
      "coppia": {
        "percentuale": 84,
        "testo": "La solidità del Toro offre all'Ariete un porto sicuro, e in cambio riceve movimento e nuove partenze. Vi unisce il gusto per le cose fatte bene; la differenza è la pazienza, abbondante da una parte e scarsa dall'altra, da dosare con affetto."
      },
      "amici": {
        "percentuale": 78,
        "testo": "Tra amici siete diversi ma affidabili: uno trascina, l'altro tiene i piedi per terra e ricorda le cose importanti. Se l'entusiasmo diventa pressione, dirlo con calma evita che l'amicizia si irrigidisca."
      }
    },
    "Toro": {
      "coppia": {
        "percentuale": 86,
        "testo": "Due terre che si capiscono senza spiegazioni: condividete il valore della stabilità, dei sensi e delle piccole gioie quotidiane. La differenza da gestire è l'ostinazione di entrambi quando avete idee diverse; cedere a turno, senza viverlo come una sconfitta, vi rende più forti."
      },
      "amici": {
        "percentuale": 72,
        "testo": "La vostra amicizia è lenta e profonda, costruita su presenza costante e piaceri semplici condivisi. Il rischio è chiudervi nelle abitudini: ogni tanto una novità scelta insieme rinfresca il legame."
      }
    },
    "Gemelli": {
      "coppia": {
        "percentuale": 81,
        "testo": "Concretezza e leggerezza si incontrano: il Toro dà sostanza alle idee dei Gemelli, che in cambio portano aria nuova e curiosità. La differenza è tra restare e cambiare; si supera alternando radici e scoperte, senza pretendere che l'altro rinunci alla propria natura."
      },
      "amici": {
        "percentuale": 78,
        "testo": "Come amici vi divertite proprio perché siete diversi: uno racconta, l'altro ascolta e poi prepara qualcosa di buono. Attenzione agli appuntamenti spostati all'ultimo momento, che chi ama la stabilità vive come una piccola mancanza di riguardo."
      }
    },
    "Cancro": {
      "coppia": {
        "percentuale": 84,
        "testo": "Terra e acqua in armonia: condividete il bisogno di sicurezza, cura e gesti che parlano più delle parole. Vi unisce la fedeltà silenziosa; la differenza è tra la riservatezza del Toro e la sensibilità del Cancro, che chiede rassicurazioni esplicite e merita di riceverle."
      },
      "amici": {
        "percentuale": 72,
        "testo": "Tra amici siete un rifugio reciproco, presenti nei momenti difficili senza bisogno di essere chiamati due volte. Solo, non date per scontato che l'altro capisca tutto: una parola chiara ogni tanto fa bene a entrambi."
      }
    },
    "Leone": {
      "coppia": {
        "percentuale": 86,
        "testo": "Sensualità, orgoglio e gusto per la vita bella vi avvicinano molto. Vi unisce la lealtà e il desiderio di costruire qualcosa che duri; la differenza è tra la discrezione del Toro e il bisogno di scena del Leone, da equilibrare con ammirazione reciproca."
      },
      "amici": {
        "percentuale": 90,
        "testo": "La vostra amicizia è generosa e festosa, con tavole apparecchiate e storie da raccontare. Il punto delicato è chi decide: alternare le scelte mantiene il piacere di stare insieme."
      }
    },
    "Vergine": {
      "coppia": {
        "percentuale": 86,
        "testo": "Due terre che si intendono al volo: ordine, affidabilità e cura dei dettagli sono il vostro linguaggio comune. Vi unisce il piacere delle cose fatte bene; la differenza è tra il ritmo lento del Toro e l'ansia di perfezione della Vergine, da ammorbidire con un po' di indulgenza."
      },
      "amici": {
        "percentuale": 76,
        "testo": "Come amici siete la coppia che organizza tutto e non dimentica nessuno. Il rischio è trasformare ogni incontro in un elenco di cose da sistemare: lasciare spazio al puro piacere vi ricarica."
      }
    },
    "Bilancia": {
      "coppia": {
        "percentuale": 85,
        "testo": "Venere vi accomuna: bellezza, armonia e piacere dei sensi sono valori che condividete profondamente. Vi unisce il desiderio di una vita serena e ben curata; la differenza è tra la concretezza del Toro e l'indecisione della Bilancia, che si scioglie con scelte semplici e condivise."
      },
      "amici": {
        "percentuale": 83,
        "testo": "Tra amici avete gusto e misura: insieme scegliete bene luoghi, musiche e compagnie. Quando una decisione si rimanda troppo, chi è più concreto può proporre due opzioni chiare e lasciare all'altro la scelta finale."
      }
    },
    "Scorpione": {
      "coppia": {
        "percentuale": 78,
        "testo": "Segni opposti e magnetici: entrambi cercate profondità, fedeltà e legami che non siano superficiali. Vi unisce la determinazione; la differenza è tra la calma apparente del Toro e l'intensità sotterranea dello Scorpione, e si gestisce con onestà senza ultimatum."
      },
      "amici": {
        "percentuale": 83,
        "testo": "La vostra amicizia è riservata e leale, di quelle che durano perché fondate sulla fiducia vera. Il punto fragile è la gelosia per il tempo e le attenzioni: parlarne apertamente la rende innocua."
      }
    },
    "Sagittario": {
      "coppia": {
        "percentuale": 79,
        "testo": "Stabilità e orizzonti lontani si sfidano e si incuriosiscono: il Toro offre radici, il Sagittario porta vento e racconti. Vi unisce l'amore per la natura e per le esperienze autentiche; la differenza è tra restare e partire, da vivere come ricchezza e non come minaccia."
      },
      "amici": {
        "percentuale": 73,
        "testo": "Come amici vi allargate la vita a vicenda: uno fa scoprire luoghi nuovi, l'altro li rende accoglienti. Serve rispettare i bisogni diversi di movimento e di quiete, senza prenderli sul personale."
      }
    },
    "Capricorno": {
      "coppia": {
        "percentuale": 84,
        "testo": "Due terre ambiziose e pazienti: insieme costruite con metodo e guardate lontano senza fretta. Vi unisce il senso del dovere e della parola data; la differenza è tra il piacere presente del Toro e la rinuncia strategica del Capricorno, da bilanciare concedendovi anche la gioia."
      },
      "amici": {
        "percentuale": 80,
        "testo": "Tra amici siete solidissimi: ci si può contare in ogni stagione, e i consigli reciproci valgono oro. Attenzione a non parlare solo di impegni e progetti; ridere insieme è parte della vostra forza."
      }
    },
    "Acquario": {
      "coppia": {
        "percentuale": 84,
        "testo": "Tradizione e futuro si guardano con curiosità: il Toro custodisce ciò che vale, l'Acquario immagina ciò che potrebbe essere. Vi unisce la lealtà alle proprie idee; la differenza è tra abitudine e cambiamento, e si supera introducendo le novità un passo alla volta."
      },
      "amici": {
        "percentuale": 75,
        "testo": "La vostra amicizia unisce concretezza e originalità, spesso con risultati sorprendenti. Chi ama le certezze può sentirsi spiazzato dalle svolte improvvise: avvisare prima è un gesto di cura."
      }
    },
    "Pesci": {
      "coppia": {
        "percentuale": 80,
        "testo": "Dolcezza e concretezza si abbracciano: il Toro protegge i sogni dei Pesci, che in cambio portano poesia e tenerezza nelle giornate. Vi unisce la sensibilità ai piaceri semplici; la differenza è tra restare con i piedi per terra e lasciarsi trasportare, da accordare con gentilezza."
      },
      "amici": {
        "percentuale": 84,
        "testo": "Come amici siete accoglienti e senza giudizio, bravi ad ascoltare e a consolare. Il piccolo rischio è rimandare le decisioni pratiche: fissare insieme una data e mantenerla vi dà serenità."
      }
    }
  },
  "Gemelli": {
    "Ariete": {
      "coppia": {
        "percentuale": 72,
        "testo": "Mente veloce e cuore impetuoso: insieme le conversazioni volano e i progetti nascono parlando. Vi unisce l'energia degli inizi; la differenza è tra riflettere ad alta voce e decidere d'istinto, e si compone dando a entrambi il tempo di dire la propria."
      },
      "amici": {
        "percentuale": 72,
        "testo": "Tra amici siete scintillanti e pieni di iniziative, capaci di animare qualsiasi gruppo. Quando le battute diventano punzecchiature, fermarsi un attimo e chiarire mantiene il divertimento pulito."
      }
    },
    "Toro": {
      "coppia": {
        "percentuale": 81,
        "testo": "Parole e sostanza si cercano: i Gemelli portano curiosità e leggerezza, il Toro porta calma e senso pratico. Vi unisce il piacere della compagnia e delle cose buone; la differenza è tra cambiare spesso e restare fedeli alle abitudini, da negoziare con ironia."
      },
      "amici": {
        "percentuale": 78,
        "testo": "La vostra amicizia è equilibrata: uno apre finestre, l'altro tiene la casa accogliente. Chi è più mobile deve ricordare che per l'altro la costanza è una forma di affetto, non di noia."
      }
    },
    "Gemelli": {
      "coppia": {
        "percentuale": 87,
        "testo": "Due menti che si inseguono e si divertono: insieme non mancano mai argomenti, risate e idee nuove. Vi unisce la curiosità per tutto; la differenza da gestire è la dispersione condivisa, perché qualcuno dovrà pur ricordare dove eravate rimasti."
      },
      "amici": {
        "percentuale": 72,
        "testo": "Come amici siete un duo brillante, sempre aggiornato e pronto a improvvisare. Il punto fragile è la profondità: ogni tanto fermarsi su un argomento serio rafforza il legame più di mille chiacchiere."
      }
    },
    "Cancro": {
      "coppia": {
        "percentuale": 84,
        "testo": "Ragione e sentimento si parlano in voi: i Gemelli portano parole e leggerezza, il Cancro porta ascolto e profondità emotiva. Vi unisce la voglia di capirsi davvero; la differenza è tra sdrammatizzare e sentire tutto, da rispettare senza minimizzare le emozioni."
      },
      "amici": {
        "percentuale": 73,
        "testo": "Tra amici vi completate: uno alleggerisce le giornate pesanti, l'altro offre un porto quando serve silenzio. Attenzione alle battute nei momenti delicati, che possono ferire più del previsto."
      }
    },
    "Leone": {
      "coppia": {
        "percentuale": 90,
        "testo": "Brillantezza e calore si accendono a vicenda: insieme avete fascino, humour e voglia di condividere la scena. Vi unisce l'entusiasmo per la vita sociale; la differenza è tra la leggerezza dei Gemelli e il bisogno di riconoscimento del Leone, da nutrire con complimenti sinceri."
      },
      "amici": {
        "percentuale": 91,
        "testo": "La vostra amicizia è solare e generosa, di quelle che fanno ridere anche nei giorni storti. Solo, evitate di trasformare ogni racconto in una gara a chi la sa più lunga."
      }
    },
    "Vergine": {
      "coppia": {
        "percentuale": 90,
        "testo": "Due segni di Mercurio che si capiscono al volo: analisi, parole precise e voglia di capire come funzionano le cose. Vi unisce l'intelligenza pratica; la differenza è tra la dispersione dei Gemelli e il perfezionismo della Vergine, che insieme possono diventare un ottimo metodo."
      },
      "amici": {
        "percentuale": 89,
        "testo": "Come amici siete utilissimi l'uno per l'altro: consigli chiari, informazioni giuste e aiuto concreto quando serve. Il rischio è correggervi troppo: a volte un incoraggiamento vale più di un'osservazione esatta."
      }
    },
    "Bilancia": {
      "coppia": {
        "percentuale": 76,
        "testo": "Aria con aria: conversazione, eleganza e curiosità per le persone sono il vostro terreno comune. Vi unisce il piacere di stare in compagnia; la differenza è tra la rapidità dei Gemelli e la ricerca di equilibrio della Bilancia, da accordare senza fretta nelle scelte importanti."
      },
      "amici": {
        "percentuale": 80,
        "testo": "Tra amici siete affiatati e diplomatici, bravi a mettere d'accordo anche gli altri. Quando dovete decidere per voi, fissare un limite di tempo evita che le opzioni si moltiplichino all'infinito."
      }
    },
    "Scorpione": {
      "coppia": {
        "percentuale": 93,
        "testo": "Superficie brillante e profondità intensa si attraggono: i Gemelli portano domande, lo Scorpione porta risposte che vanno al cuore delle cose. Vi unisce la curiosità per i misteri umani; la differenza è tra raccontare tutto e custodire, da rispettare come due modi di proteggersi."
      },
      "amici": {
        "percentuale": 92,
        "testo": "La vostra amicizia è stimolante e mai banale, con conversazioni che lasciano il segno. Chi è più riservato ha bisogno di scegliere cosa condividere: non insistere è il modo migliore per meritarsi la sua fiducia."
      }
    },
    "Sagittario": {
      "coppia": {
        "percentuale": 88,
        "testo": "Segni opposti e complementari: i Gemelli raccolgono idee vicine, il Sagittario cerca orizzonti lontani, e insieme la mappa si allarga. Vi unisce l'amore per il sapere e per il viaggio; la differenza è tra dettaglio e visione d'insieme, ricchezza se vi ascoltate davvero."
      },
      "amici": {
        "percentuale": 75,
        "testo": "Come amici siete curiosi e pieni di storie, capaci di trasformare una passeggiata in un'esplorazione. Il punto delicato è la schiettezza: detta con un sorriso, resta una vostra qualità."
      }
    },
    "Capricorno": {
      "coppia": {
        "percentuale": 88,
        "testo": "Leggerezza e serietà si rispettano più di quanto sembri: i Gemelli portano idee e contatti, il Capricorno porta metodo e visione lunga. Vi unisce l'ambizione intelligente; la differenza è tra improvvisare e pianificare, da comporre con accordi chiari e flessibili."
      },
      "amici": {
        "percentuale": 86,
        "testo": "Tra amici siete una squadra efficace: uno apre porte, l'altro costruisce ciò che serve per attraversarle. Chi è più serio può sembrare distante; un po' di gioco condiviso scioglie ogni rigidità."
      }
    },
    "Acquario": {
      "coppia": {
        "percentuale": 78,
        "testo": "Due arie che si intendono: idee, futuro e libertà di pensiero sono il vostro linguaggio naturale. Vi unisce la curiosità per le persone e per ciò che verrà; la differenza è tra la vivacità dei Gemelli e il distacco dell'Acquario, da colmare con presenza concreta nei momenti importanti."
      },
      "amici": {
        "percentuale": 80,
        "testo": "La vostra amicizia è aperta e stimolante, piena di progetti e conversazioni che non annoiano mai. Attenzione a non restare solo nel mondo delle idee: vedersi e fare cose insieme la rende più vera."
      }
    },
    "Pesci": {
      "coppia": {
        "percentuale": 86,
        "testo": "Mente e immaginazione si inseguono: i Gemelli portano parole e logica, i Pesci portano intuizione e poesia. Vi unisce la sensibilità per le storie degli altri; la differenza è tra spiegare e sentire, e si supera lasciando spazio a entrambi i modi di capire."
      },
      "amici": {
        "percentuale": 74,
        "testo": "Come amici siete delicati e fantasiosi, bravi a consolarvi e a inventare mondi. Il piccolo rischio sono i malintesi: ripetere con calma ciò che si è capito evita equivoci inutili."
      }
    }
  },
  "Cancro": {
    "Ariete": {
      "coppia": {
        "percentuale": 90,
        "testo": "La dolcezza del Cancro incontra lo slancio dell'Ariete e nasce una tenerezza che non resta ferma: sa proteggere e anche ripartire. La differenza sta nei tempi, perché uno ha bisogno di sentire sicurezza e l'altro di agire in fretta; dirsi prima le paure aiuta a non trasformarle in attrito."
      },
      "amici": {
        "percentuale": 84,
        "testo": "Tra Cancro e Ariete l'amicizia ha il calore di chi si incoraggia senza indugi. Il Cancro offre ascolto e memoria delle cose importanti, l'Ariete porta coraggio quando serve una spinta; basta non scambiare la prudenza per freddezza né l'impulso per disattenzione."
      }
    },
    "Toro": {
      "coppia": {
        "percentuale": 84,
        "testo": "Cancro e Toro condividono il gusto delle cose semplici fatte con cura: una presenza costante, gesti concreti, fiducia che cresce piano. La differenza è che il Toro cerca stabilità visibile, mentre il Cancro vive anche di atmosfere e ricordi; nominare i bisogni evita silenzi pieni di attese."
      },
      "amici": {
        "percentuale": 72,
        "testo": "Come amici, Cancro e Toro si capiscono nel valore della lealtà quotidiana. Uno custodisce le emozioni, l'altro rende le giornate più solide; quando i ritmi rallentano troppo, un piccolo progetto comune rimette in moto la complicità."
      }
    },
    "Gemelli": {
      "coppia": {
        "percentuale": 84,
        "testo": "Il Cancro porta profondità e il Gemelli porta aria nuova: insieme le emozioni trovano parole e le parole acquistano cuore. La differenza sta nel bisogno di quiete da una parte e di movimento dall'altra; concedersi spazi diversi rende il ritorno più dolce."
      },
      "amici": {
        "percentuale": 73,
        "testo": "Nell'amicizia tra Cancro e Gemelli, la curiosità incontra la sensibilità e le conversazioni diventano un rifugio leggero. Il Gemelli alleggerisce i pensieri pesanti, il Cancro ricorda ciò che conta; la delicatezza sta nel non scherzare su ciò che per l'altro è fragile."
      }
    },
    "Cancro": {
      "coppia": {
        "percentuale": 91,
        "testo": "Due Cancro si riconoscono senza molte spiegazioni: intuizione, protezione e desiderio di un nido emotivo li uniscono in profondità. La differenza da gestire è la tendenza a chiudersi nello stesso momento; una parola chiesta con dolcezza può aprire ciò che il silenzio rende più grande."
      },
      "amici": {
        "percentuale": 87,
        "testo": "Tra due Cancro l'amicizia è fatta di presenza discreta e memoria affettiva. Ci si capisce anche con uno sguardo, ma proprio per questo conviene dire le cose importanti invece di aspettare che vengano indovinate."
      }
    },
    "Leone": {
      "coppia": {
        "percentuale": 77,
        "testo": "Il Cancro offre intimità e il Leone porta luce: insieme possono creare un legame tenero e luminoso, dove sentirsi accolti e anche celebrati. La differenza è tra il bisogno di riservatezza e quello di espressione; rispettare i momenti privati rende più autentica la gioia condivisa."
      },
      "amici": {
        "percentuale": 83,
        "testo": "Come amici, Cancro e Leone si scambiano calore in due modi diversi: uno ascolta in profondità, l'altro incoraggia a brillare. La gentilezza sta nel non chiedere al Cancro di esporsi sempre e nel non spegnere l'entusiasmo del Leone."
      }
    },
    "Vergine": {
      "coppia": {
        "percentuale": 88,
        "testo": "Cancro e Vergine si uniscono nella cura: uno sente i bisogni prima che vengano detti, l'altra li trasforma in gesti ordinati e concreti. La differenza è tra emozione e analisi; quando le parole diventano troppo precise, un abbraccio o una pausa possono dire il resto."
      },
      "amici": {
        "percentuale": 72,
        "testo": "Nell'amicizia tra Cancro e Vergine, la fiducia nasce da piccole prove ripetute. Il Cancro porta empatia, la Vergine porta affidabilità; evitare di correggere ogni emozione aiuta a mantenere il legame morbido e sincero."
      }
    },
    "Bilancia": {
      "coppia": {
        "percentuale": 90,
        "testo": "La sensibilità del Cancro e il senso dell'armonia della Bilancia creano una coppia attenta alla bellezza dei gesti e alla pace del cuore. La differenza sta nel modo di affrontare i conflitti: uno li sente dentro, l'altra cerca equilibrio fuori; parlarne presto evita distanze silenziose."
      },
      "amici": {
        "percentuale": 87,
        "testo": "Tra Cancro e Bilancia l'amicizia fiorisce nella gentilezza e nel gusto di stare bene insieme. Il Cancro rende il legame più intimo, la Bilancia lo rende più sereno; la differenza da accogliere è il bisogno di tempo per decidere."
      }
    },
    "Scorpione": {
      "coppia": {
        "percentuale": 86,
        "testo": "Cancro e Scorpione condividono un mondo emotivo intenso, dove la fiducia si costruisce in profondità e senza mezze misure. La differenza è che uno cerca rassicurazione tenera e l'altro verità senza veli; la sincerità detta con calma protegge entrambi i bisogni."
      },
      "amici": {
        "percentuale": 68,
        "testo": "Come amici, Cancro e Scorpione si riconoscono nella lealtà e nella capacità di custodire i segreti. Il legame è forte proprio perché non è superficiale; conviene però non lasciare che una ferita non detta diventi distanza."
      }
    },
    "Sagittario": {
      "coppia": {
        "percentuale": 94,
        "testo": "Il Cancro custodisce le radici e il Sagittario guarda l'orizzonte: insieme possono unire casa del cuore e desiderio di scoperta. La differenza sta nel bisogno di sicurezza e in quello di libertà; accordarsi su spazi e ritorni rende l'avventura più serena."
      },
      "amici": {
        "percentuale": 72,
        "testo": "Nell'amicizia tra Cancro e Sagittario, la dolcezza incontra l'entusiasmo e nascono ricordi che restano. Il Sagittario invita a osare, il Cancro dà un luogo emotivo dove tornare; la franchezza va dosata per non ferire la sensibilità."
      }
    },
    "Capricorno": {
      "coppia": {
        "percentuale": 82,
        "testo": "Cancro e Capricorno si completano tra sentimento e costruzione: uno scalda, l'altro dà forma e continuità. La differenza è che il Capricorno mostra affetto con i fatti, mentre il Cancro ha bisogno anche di parole tenere; imparare i due linguaggi rende il legame più sicuro."
      },
      "amici": {
        "percentuale": 72,
        "testo": "Tra Cancro e Capricorno l'amicizia è sobria e affidabile, fatta di rispetto e presenza nei momenti concreti. Il Cancro ammorbidisce le rigidità, il Capricorno sostiene nei passaggi difficili; chiedere aiuto senza vergogna rafforza la fiducia."
      }
    },
    "Acquario": {
      "coppia": {
        "percentuale": 86,
        "testo": "La profondità del Cancro e l'originalità dell'Acquario possono creare un'intesa sorprendente, tra memoria affettiva e idee nuove. La differenza sta nel bisogno di vicinanza e in quello di indipendenza; lasciare respiro senza allontanarsi è la chiave gentile."
      },
      "amici": {
        "percentuale": 85,
        "testo": "Come amici, Cancro e Acquario si offrono sguardi diversi sul mondo: uno legge le emozioni, l'altro immagina possibilità. La complicità cresce quando la libertà dell'Acquario non viene letta come distacco e la sensibilità del Cancro non viene giudicata eccessiva."
      }
    },
    "Pesci": {
      "coppia": {
        "percentuale": 81,
        "testo": "Cancro e Pesci si incontrano in una tenerezza quasi telepatica, fatta di intuizione, sogni e protezione reciproca. La differenza da gestire è il confine: quando le emozioni si confondono, dirsi che cosa appartiene a ciascuno aiuta a restare vicini senza perdersi."
      },
      "amici": {
        "percentuale": 70,
        "testo": "Nell'amicizia tra Cancro e Pesci, l'empatia è naturale e le parole possono essere poche. Uno accoglie, l'altro ispira; proprio perché ci si sente molto, conviene chiarire le attese prima che diventino malintesi."
      }
    }
  },
  "Leone": {
    "Ariete": {
      "coppia": {
        "percentuale": 90,
        "testo": "Leone e Ariete condividono fuoco, generosità e voglia di vivere le cose in grande, con entusiasmo contagioso. La differenza sta nel bisogno di riconoscimento: quando nessuno vuole cedere la scena, un gesto di ammirazione reciproca rimette il legame al centro."
      },
      "amici": {
        "percentuale": 91,
        "testo": "Tra Leone e Ariete l'amicizia è energia pura, fatta di sfide amichevoli e sostegno leale. Uno accende, l'altro rilancia; la differenza da gestire è la fretta di decidere, che si ammorbidisce ascoltando prima di partire."
      }
    },
    "Toro": {
      "coppia": {
        "percentuale": 86,
        "testo": "Il Leone porta calore e presenza, il Toro porta costanza e senso del concreto: insieme possono costruire un affetto solido e luminoso. La differenza è tra desiderio di novità e bisogno di stabilità; trovare rituali condivisi aiuta a non sentirsi frenati o trascurati."
      },
      "amici": {
        "percentuale": 90,
        "testo": "Come amici, Leone e Toro si stimano per lealtà e forza tranquilla. Il Leone incoraggia a osare, il Toro ricorda il valore della pazienza; la testardaggine si scioglie meglio con umorismo che con prove di forza."
      }
    },
    "Gemelli": {
      "coppia": {
        "percentuale": 90,
        "testo": "Leone e Gemelli si uniscono nella gioia di comunicare: uno mette cuore e presenza, l'altro idee e leggerezza. La differenza sta tra bisogno di attenzione profonda e desiderio di varietà; ascoltarsi davvero rende la brillantezza anche intimità."
      },
      "amici": {
        "percentuale": 91,
        "testo": "Nell'amicizia tra Leone e Gemelli non mancano risate, progetti e conversazioni che accendono la giornata. Il Gemelli tiene viva la curiosità, il Leone dà calore e fiducia; la delicatezza sta nel mantenere le promesse piccole."
      }
    },
    "Cancro": {
      "coppia": {
        "percentuale": 77,
        "testo": "Il Leone offre luce e coraggio, il Cancro offre tenerezza e ascolto: insieme possono sentirsi visti e protetti. La differenza è tra espressione aperta e bisogno di riservatezza; chiedere che cosa serve, invece di indovinarlo, rende l'affetto più sicuro."
      },
      "amici": {
        "percentuale": 83,
        "testo": "Tra Leone e Cancro l'amicizia unisce entusiasmo e sensibilità. Uno invita a uscire allo scoperto, l'altro ricorda il valore della quiete; rispettare i tempi emotivi evita che l'incoraggiamento sembri pressione."
      }
    },
    "Leone": {
      "coppia": {
        "percentuale": 95,
        "testo": "Due Leone condividono generosità, orgoglio buono e desiderio di costruire qualcosa che brilli. La differenza da gestire è lo spazio per l'ammirazione: quando ciascuno si sente riconosciuto, la competizione lascia posto a una squadra affettuosa."
      },
      "amici": {
        "percentuale": 93,
        "testo": "Come amici, due Leone si capiscono nel bisogno di lealtà e di celebrare le vittorie altrui. Il legame è caldo e protettivo; conviene però lasciare che anche la fragilità abbia voce, senza dover sempre apparire forti."
      }
    },
    "Vergine": {
      "coppia": {
        "percentuale": 80,
        "testo": "Leone e Vergine si incontrano tra slancio e precisione: uno ispira, l'altra rende le idee realizzabili con cura. La differenza sta tra bisogno di apprezzamento e tendenza a correggere; riconoscere prima il valore e poi il dettaglio mantiene dolce il dialogo."
      },
      "amici": {
        "percentuale": 80,
        "testo": "Nell'amicizia tra Leone e Vergine, la fiducia nasce da gesti concreti e incoraggiamenti sinceri. La Vergine aiuta a mettere ordine, il Leone ricorda di credere in sé; la critica va offerta solo quando è desiderata."
      }
    },
    "Bilancia": {
      "coppia": {
        "percentuale": 74,
        "testo": "Il Leone porta calore diretto e la Bilancia porta grazia e misura: insieme possono creare un legame elegante e affettuoso. La differenza è tra decisione immediata e bisogno di valutare; concedere tempo alla scelta rende più serena anche la passione."
      },
      "amici": {
        "percentuale": 86,
        "testo": "Tra Leone e Bilancia l'amicizia è fatta di piacere condiviso, bellezza e conversazioni armoniose. Uno dà slancio, l'altra equilibrio; la differenza da accogliere è il modo di dire no, che per la Bilancia richiede più delicatezza."
      }
    },
    "Scorpione": {
      "coppia": {
        "percentuale": 74,
        "testo": "Leone e Scorpione condividono intensità e lealtà, con un'attrazione verso ciò che è autentico e profondo. La differenza sta tra bisogno di luce aperta e bisogno di controllo emotivo; la fiducia cresce quando nessuno usa il silenzio come prova di forza."
      },
      "amici": {
        "percentuale": 76,
        "testo": "Come amici, Leone e Scorpione si rispettano per coraggio e fedeltà. Uno porta entusiasmo visibile, l'altro presenza silenziosa nei momenti veri; chiarire le gelosie o i fraintendimenti evita ombre inutili."
      }
    },
    "Sagittario": {
      "coppia": {
        "percentuale": 82,
        "testo": "Leone e Sagittario si uniscono nell'entusiasmo, nella franchezza e nel desiderio di orizzonti larghi. La differenza è tra bisogno di essere al centro del cuore e bisogno di libertà; lasciare spazio senza perdere calore mantiene vivo il legame."
      },
      "amici": {
        "percentuale": 80,
        "testo": "Nell'amicizia tra Leone e Sagittario, l'energia è generosa e le avventure diventano ricordi luminosi. Uno incoraggia, l'altro allarga lo sguardo; la sincerità funziona meglio quando resta anche gentile."
      }
    },
    "Capricorno": {
      "coppia": {
        "percentuale": 72,
        "testo": "Il Leone porta visione e calore, il Capricorno porta struttura e perseveranza: insieme possono trasformare un sogno in percorso. La differenza sta tra riconoscimento emotivo e riservatezza; apprezzare i risultati e anche i sentimenti rende la coppia più unita."
      },
      "amici": {
        "percentuale": 77,
        "testo": "Tra Leone e Capricorno l'amicizia unisce ambizione e rispetto. Il Leone ricorda il piacere di celebrare, il Capricorno insegna la costanza; la differenza da gestire è il ritmo, tra slancio immediato e costruzione paziente."
      }
    },
    "Acquario": {
      "coppia": {
        "percentuale": 87,
        "testo": "Leone e Acquario si attraggono tra cuore e idea: uno cerca calore personale, l'altro guarda al futuro e alle cause comuni. La differenza sta nel bisogno di vicinanza e in quello di autonomia; accordarsi sui tempi di presenza evita freddezze immaginarie."
      },
      "amici": {
        "percentuale": 78,
        "testo": "Come amici, Leone e Acquario possono ispirarsi a vicenda con creatività e coraggio. Il Leone rende le idee più umane, l'Acquario le rende più nuove; la testardaggine si ammorbidisce ricordando lo scopo comune."
      }
    },
    "Pesci": {
      "coppia": {
        "percentuale": 91,
        "testo": "Il Leone offre protezione e luce, i Pesci portano dolcezza e immaginazione: insieme il legame può essere tenero e ispirato. La differenza è tra bisogno di chiarezza e tendenza a sfumare; parole semplici e rassicuranti aiutano i sogni a non diventare attese confuse."
      },
      "amici": {
        "percentuale": 80,
        "testo": "Nell'amicizia tra Leone e Pesci, la generosità incontra la sensibilità. Uno incoraggia a credere, l'altro insegna ad ascoltare ciò che non si vede; la delicatezza sta nel non prendere sul personale i momenti di ritiro."
      }
    }
  },
  "Vergine": {
    "Ariete": {
      "coppia": {
        "percentuale": 80,
        "testo": "La Vergine porta attenzione e misura, l'Ariete porta impulso e coraggio: insieme possono unire desiderio e concretezza. La differenza sta nei tempi, tra riflettere prima e partire subito; un piccolo accordo sulle priorità evita che la prudenza sembri freno."
      },
      "amici": {
        "percentuale": 87,
        "testo": "Tra Vergine e Ariete l'amicizia funziona quando la precisione incontra l'energia. Uno aiuta a organizzare, l'altro a osare; la differenza da gestire è il tono diretto dell'Ariete, che la Vergine può accogliere meglio se resta rispettoso."
      }
    },
    "Toro": {
      "coppia": {
        "percentuale": 86,
        "testo": "Vergine e Toro condividono terra, affidabilità e piacere delle cose fatte bene con calma. La differenza è tra bisogno di migliorare e bisogno di lasciare le cose come sono; scegliere insieme che cosa cambiare rende la stabilità più viva."
      },
      "amici": {
        "percentuale": 76,
        "testo": "Come amici, Vergine e Toro si capiscono nella lealtà pratica e nei gesti che contano. Uno porta analisi, l'altro pazienza; quando la routine pesa, una novità semplice può rinnovare la complicità."
      }
    },
    "Gemelli": {
      "coppia": {
        "percentuale": 90,
        "testo": "Vergine e Gemelli condividono la mente curiosa: uno approfondisce, l'altro collega idee e parole con leggerezza. La differenza sta tra precisione e dispersione; lasciare spazio al gioco mentale senza perdere il filo rende il dialogo più affettuoso."
      },
      "amici": {
        "percentuale": 89,
        "testo": "Nell'amicizia tra Vergine e Gemelli, le conversazioni possono essere brillanti e utili insieme. Il Gemelli alleggerisce, la Vergine chiarisce; la delicatezza sta nel non trasformare ogni scambio in una correzione."
      }
    },
    "Cancro": {
      "coppia": {
        "percentuale": 88,
        "testo": "La Vergine offre cura concreta e il Cancro offre calore emotivo: insieme possono creare un rifugio ordinato e tenero. La differenza è tra analizzare i sentimenti e viverli subito; ascoltare prima di risolvere aiuta il cuore a sentirsi accolto."
      },
      "amici": {
        "percentuale": 72,
        "testo": "Tra Vergine e Cancro l'amicizia è fatta di piccole attenzioni e fiducia silenziosa. Uno ricorda i dettagli, l'altro ricorda le emozioni; chiedere esplicitamente di che cosa si ha bisogno evita attese non dette."
      }
    },
    "Leone": {
      "coppia": {
        "percentuale": 80,
        "testo": "Vergine e Leone si incontrano tra precisione e slancio: uno rende le cose migliori, l'altro le rende luminose. La differenza sta tra critica costruttiva e bisogno di apprezzamento; cominciare dal riconoscimento rende ogni osservazione più facile da accogliere."
      },
      "amici": {
        "percentuale": 80,
        "testo": "Come amici, Vergine e Leone possono sostenersi con lealtà e senso pratico. Il Leone incoraggia a esporsi, la Vergine aiuta a prepararsi; la differenza da gestire è l'orgoglio, che si calma con rispetto reciproco."
      }
    },
    "Vergine": {
      "coppia": {
        "percentuale": 85,
        "testo": "Due Vergine condividono attenzione, senso del dovere affettuoso e desiderio di migliorare la vita comune nei dettagli. La differenza da gestire è l'eccesso di analisi: concedersi imperfezione e riposo rende il legame più dolce."
      },
      "amici": {
        "percentuale": 73,
        "testo": "Nell'amicizia tra due Vergine, la fiducia nasce da affidabilità e comprensione sottile. Ci si aiuta senza clamore, ma conviene anche celebrare ciò che va bene invece di notare solo ciò che manca."
      }
    },
    "Bilancia": {
      "coppia": {
        "percentuale": 87,
        "testo": "La Vergine porta chiarezza e la Bilancia porta armonia: insieme possono unire cura dei dettagli e bellezza del stare insieme. La differenza sta tra decidere con logica e decidere cercando accordo; dare tempo a entrambe le esigenze rende la scelta più serena."
      },
      "amici": {
        "percentuale": 78,
        "testo": "Tra Vergine e Bilancia l'amicizia è gentile, ordinata e attenta alle forme del rispetto. Uno aiuta a mettere a fuoco, l'altra a mantenere pace; la differenza da accogliere è il bisogno di non deludere nessuno."
      }
    },
    "Scorpione": {
      "coppia": {
        "percentuale": 84,
        "testo": "Vergine e Scorpione condividono profondità e serietà affettiva: uno osserva i dettagli, l'altro sente le correnti nascoste. La differenza sta tra bisogno di chiarezza e bisogno di mistero; la fiducia cresce quando le verità vengono dette con calma."
      },
      "amici": {
        "percentuale": 88,
        "testo": "Come amici, Vergine e Scorpione si stimano per lealtà e capacità di andare oltre la superficie. Uno porta discernimento, l'altro intensità; evitare sospetti non detti mantiene pulito il legame."
      }
    },
    "Sagittario": {
      "coppia": {
        "percentuale": 78,
        "testo": "La Vergine custodisce il concreto e il Sagittario cerca il senso grande delle cose: insieme possono unire pratica e visione. La differenza sta tra precisione e slancio filosofico; tradurre i sogni in passi piccoli aiuta entrambi a sentirsi compresi."
      },
      "amici": {
        "percentuale": 89,
        "testo": "Nell'amicizia tra Vergine e Sagittario, l'onestà è un punto forte e la curiosità tiene vivo il dialogo. Uno mette ordine, l'altro allarga gli orizzonti; la franchezza va accompagnata da tatto per non ferire."
      }
    },
    "Capricorno": {
      "coppia": {
        "percentuale": 86,
        "testo": "Vergine e Capricorno condividono terra, responsabilità e desiderio di costruire con serietà e cura. La differenza è tra perfezionare i dettagli e puntare al risultato; ricordarsi anche la tenerezza evita che il legame diventi solo efficienza."
      },
      "amici": {
        "percentuale": 92,
        "testo": "Tra Vergine e Capricorno l'amicizia è solida, rispettosa e capace di durare nelle prove concrete. Uno porta precisione, l'altro perseveranza; concedersi leggerezza ogni tanto rende la fiducia più calda."
      }
    },
    "Acquario": {
      "coppia": {
        "percentuale": 81,
        "testo": "La Vergine porta metodo e l'Acquario porta invenzione: insieme possono trovare soluzioni nuove senza perdere concretezza. La differenza sta tra bisogno di ordine e bisogno di libertà mentale; lasciare che le idee respirino prima di valutarle aiuta l'intesa."
      },
      "amici": {
        "percentuale": 90,
        "testo": "Come amici, Vergine e Acquario si stimolano tra analisi e immaginazione sociale. Uno chiarisce, l'altro propone strade diverse; la differenza da gestire è il distacco apparente dell'Acquario, da non leggere come disinteresse."
      }
    },
    "Pesci": {
      "coppia": {
        "percentuale": 74,
        "testo": "Vergine e Pesci si completano tra realtà e sogno: uno dà forma, l'altro dà anima e compassione. La differenza sta tra bisogno di confini chiari e tendenza a confondersi nelle emozioni; parole gentili e accordi semplici proteggono la tenerezza."
      },
      "amici": {
        "percentuale": 86,
        "testo": "Nell'amicizia tra Vergine e Pesci, la cura pratica incontra l'empatia profonda. Uno aiuta a orientarsi, l'altro a sentire; la delicatezza sta nel non chiedere ai Pesci più precisione di quanta ne possano dare in quel momento."
      }
    }
  },
  "Bilancia": {
    "Ariete": {
      "coppia": {
        "percentuale": 88,
        "testo": "Bilancia porta misura e ascolto, Ariete accende iniziativa e desiderio di partire: insieme il legame ha movimento senza perdere grazia. La differenza da curare è il ritmo, perché una decisione presa in fretta può lasciare l'altra parte indietro; una pausa breve prima di scegliere vi rimette sullo stesso passo."
      },
      "amici": {
        "percentuale": 81,
        "testo": "Come amici vi stimolate: Bilancia offre diplomazia, Ariete coraggio di esporsi. A volte la franchezza di Ariete può sembrare brusca e la prudenza di Bilancia può sembrare esitazione; dirsi le cose con parole semplici scioglie quasi ogni attrito."
      }
    },
    "Toro": {
      "coppia": {
        "percentuale": 85,
        "testo": "Tra Bilancia e Toro l'affetto cresce nelle cose concrete: un ambiente curato, tempi rispettati, gesti che si ripetono con dolcezza. Bilancia cerca varietà e confronto, Toro cerca stabilità; alternare novità e abitudini rassicuranti tiene vivo il piacere di stare insieme."
      },
      "amici": {
        "percentuale": 83,
        "testo": "L'amicizia tra Bilancia e Toro ha un passo tranquillo e affidabile, fatto di presenza più che di grandi dichiarazioni. Bilancia può desiderare più stimoli sociali, Toro più quiete; accordarvi prima su programmi e tempi evita piccole delusioni."
      }
    },
    "Gemelli": {
      "coppia": {
        "percentuale": 76,
        "testo": "Bilancia e Gemelli si incontrano nella parola: conversazioni leggere, curiosità condivisa, voglia di capire il mondo in due. Il rischio è restare in superficie quando servirebbe parlare di ciò che conta davvero; ogni tanto, una domanda sincera vale più di mille battute."
      },
      "amici": {
        "percentuale": 80,
        "testo": "In amicizia siete una compagnia brillante, capace di trasformare un pomeriggio qualunque in una scoperta. La dispersione è il punto debole comune: scegliere una cosa alla volta rende i vostri incontri ancora più piacevoli."
      }
    },
    "Cancro": {
      "coppia": {
        "percentuale": 90,
        "testo": "Bilancia offre serenità e senso dell'equilibrio, Cancro porta memoria affettiva e cura profonda: il legame si sente accogliente. Bilancia tende a ragionare, Cancro a sentire prima di parlare; lasciare spazio alle emozioni senza volerle subito sistemare crea una fiducia rara."
      },
      "amici": {
        "percentuale": 87,
        "testo": "Tra Bilancia e Cancro l'amicizia è delicata e leale, con un'intesa che spesso non ha bisogno di spiegazioni. Cancro può chiudersi quando si sente ferito e Bilancia può non accorgersene; un messaggio gentile, anche breve, riapre la porta."
      }
    },
    "Leone": {
      "coppia": {
        "percentuale": 74,
        "testo": "Bilancia ammira la generosità luminosa di Leone, Leone apprezza l'eleganza e la capacità di mediare di Bilancia. Leone cerca riconoscimento, Bilancia cerca armonia: dirsi con chiarezza di che cosa avete bisogno evita che l'orgoglio parli al posto vostro."
      },
      "amici": {
        "percentuale": 86,
        "testo": "In compagnia portate allegria e stile in ogni compagnia, con un gusto naturale per le cose belle. Leone ama stare al centro, Bilancia preferisce condividere la scena; alternarvi senza competere rende il rapporto leggero e sincero."
      }
    },
    "Vergine": {
      "coppia": {
        "percentuale": 87,
        "testo": "Bilancia e Vergine si completano nel desiderio di fare bene le cose: una porta visione d'insieme, l'altra attenzione al dettaglio. Vergine può diventare critica, Bilancia può rimandare le scelte; accogliere le osservazioni come aiuto e decidere con tempi chiari vi fa sentire una squadra."
      },
      "amici": {
        "percentuale": 78,
        "testo": "L'amicizia tra Bilancia e Vergine nasce spesso da interessi comuni e da una stima discreta. Vergine ha bisogno di ordine, Bilancia di respiro sociale; rispettare questi bisogni diversi rende la frequentazione serena e duratura."
      }
    },
    "Bilancia": {
      "coppia": {
        "percentuale": 71,
        "testo": "Due Bilancia insieme cercano bellezza, equità e un dialogo che non ferisca: il clima tende a essere gentile e raffinato. Il punto delicato è la decisione, perché rimandare in due è facile; stabilire chi sceglie, a turno, trasforma l'indecisione in gioco condiviso."
      },
      "amici": {
        "percentuale": 95,
        "testo": "Tra amici vi capite al volo su gusti, maniere e desiderio di armonia. Quando nasce un disaccordo, entrambe le parti tendono a evitarlo; affrontarlo presto, con calma, protegge una sintonia che vale molto."
      }
    },
    "Scorpione": {
      "coppia": {
        "percentuale": 91,
        "testo": "Bilancia porta luce e misura, Scorpione porta intensità e profondità emotiva: l'attrazione nasce proprio dal contrasto. Scorpione chiede verità senza sconti, Bilancia chiede forme gentili; unire sincerità e delicatezza permette di dirsi tutto senza ferirsi."
      },
      "amici": {
        "percentuale": 75,
        "testo": "Tra Bilancia e Scorpione l'amicizia si fonda sulla fiducia guadagnata con il tempo, non sulle apparenze. Scorpione custodisce molto dentro, Bilancia ha bisogno di confronto; rispettare i silenzi e poi parlarne con calma rafforza il legame."
      }
    },
    "Sagittario": {
      "coppia": {
        "percentuale": 92,
        "testo": "Bilancia e Sagittario condividono il gusto per le idee, i viaggi mentali e le conversazioni che allargano l'orizzonte. Sagittario dice le cose come vengono, Bilancia le pesa: la franchezza accolta con un sorriso e la diplomazia senza paura rendono la coppia vivace e libera."
      },
      "amici": {
        "percentuale": 80,
        "testo": "In amicizia siete curiosi e ottimisti, capaci di ridere anche degli imprevisti. Sagittario può promettere più di quanto riesce a mantenere, Bilancia può restarci male in silenzio; meglio pochi piani chiari che tante promesse vaghe."
      }
    },
    "Capricorno": {
      "coppia": {
        "percentuale": 80,
        "testo": "Bilancia addolcisce la determinazione di Capricorno, Capricorno offre a Bilancia concretezza e senso di direzione. Capricorno mostra affetto con i fatti, Bilancia anche con le parole; riconoscere questi due linguaggi evita di sentirsi trascurati quando l'affetto c'è, ma si esprime diversamente."
      },
      "amici": {
        "percentuale": 68,
        "testo": "L'amicizia tra Bilancia e Capricorno è sobria e affidabile, costruita su rispetto e impegni mantenuti. Capricorno può sembrare distante nei periodi pieni, Bilancia può cercare più calore; un invito semplice, senza pretese, mantiene vivo il contatto."
      }
    },
    "Acquario": {
      "coppia": {
        "percentuale": 82,
        "testo": "Bilancia e Acquario si riconoscono nella libertà di pensiero e nel rispetto reciproco: il legame respira e non soffoca. Acquario può apparire distaccato sul piano emotivo, Bilancia cerca più vicinanza; piccoli gesti di attenzione, detti a voce, colmano la distanza senza togliere autonomia."
      },
      "amici": {
        "percentuale": 68,
        "testo": "Da amici condividete idee originali e un sincero interesse per le persone e per il futuro. Acquario cambia spesso programma, Bilancia ama un minimo di prevedibilità; avvisarsi in tempo è il gesto che tiene insieme spontaneità e rispetto."
      }
    },
    "Pesci": {
      "coppia": {
        "percentuale": 73,
        "testo": "Bilancia e Pesci si incontrano nella sensibilità per la bellezza e per gli stati d'animo: insieme il clima è poetico e accogliente. Pesci può perdersi nelle emozioni, Bilancia cerca equilibrio con la ragione; ascoltarsi senza giudicare e poi dare un nome alle cose porta chiarezza e tenerezza."
      },
      "amici": {
        "percentuale": 88,
        "testo": "Tra Bilancia e Pesci l'amicizia è empatica e immaginativa, fatta di confidenze e gentilezza. Pesci tende a dire di sì anche quando le energie sono poche, Bilancia può non rendersene conto; chiedere apertamente come stanno le cose protegge chi dà molto."
      }
    }
  },
  "Scorpione": {
    "Ariete": {
      "coppia": {
        "percentuale": 86,
        "testo": "Scorpione e Ariete condividono intensità e coraggio: quando si scelgono, lo fanno senza mezze misure. Tutti e due i segni vogliono guidare, e qui serve gentilezza; alternare le decisioni e riconoscere la forza dell'altra parte trasforma la sfida in complicità."
      },
      "amici": {
        "percentuale": 90,
        "testo": "In amicizia siete leali e diretti, capaci di sostenervi nei momenti difficili senza giri di parole. La competizione può accendersi in fretta; ricordare che siete dalla stessa parte rende la vostra energia una risorsa, non un duello."
      }
    },
    "Toro": {
      "coppia": {
        "percentuale": 78,
        "testo": "Scorpione porta profondità emotiva, Toro porta stabilità e sensualità tranquilla: il legame ha radici e calore. Toro fatica a cambiare, Scorpione fatica a fidarsi del tutto; la pazienza reciproca, dimostrata nei fatti, costruisce una sicurezza che cresce con il tempo."
      },
      "amici": {
        "percentuale": 83,
        "testo": "L'amicizia tra Scorpione e Toro è solida e discreta, con una fedeltà che si misura negli anni. Toro può irrigidirsi sulle proprie posizioni e Scorpione chiudersi nel silenzio; un confronto calmo, senza ultimatum, scioglie le resistenze."
      }
    },
    "Gemelli": {
      "coppia": {
        "percentuale": 93,
        "testo": "Scorpione è attratto dalla mente vivace di Gemelli, Gemelli dalla profondità magnetica di Scorpione: insieme non ci si annoia. Gemelli ha bisogno di leggerezza e varietà, Scorpione di esclusività emotiva; concedersi spazi personali senza viverli come distacco mantiene viva la curiosità."
      },
      "amici": {
        "percentuale": 92,
        "testo": "In amicizia vi stimolate con domande, ironia e conversazioni che vanno oltre la superficie. Gemelli può scherzare su temi che Scorpione sente delicati; segnalare con chiarezza i confini permette di ridere insieme senza ferite nascoste."
      }
    },
    "Cancro": {
      "coppia": {
        "percentuale": 86,
        "testo": "Scorpione e Cancro parlano la lingua delle emozioni: intuizione, protezione e memoria affettiva creano un legame profondo. Il rischio è chiudersi in due e interpretare i silenzi come rifiuti; dirsi apertamente che cosa si prova alleggerisce anche i momenti più intensi."
      },
      "amici": {
        "percentuale": 68,
        "testo": "Tra Scorpione e Cancro l'amicizia è intima e protettiva, con una comprensione quasi telepatica degli umori. Cancro può diventare possessivo delle attenzioni, Scorpione riservato; dosare vicinanza e autonomia mantiene il rapporto dolce e libero."
      }
    },
    "Leone": {
      "coppia": {
        "percentuale": 74,
        "testo": "Scorpione e Leone si riconoscono nella fierezza e nella passione: il legame ha presenza e calore. Leone cerca applausi e trasparenza, Scorpione custodisce il proprio mondo interiore; ammirazione sincera e rispetto per i tempi dell'altra parte evitano scontri di orgoglio."
      },
      "amici": {
        "percentuale": 76,
        "testo": "In compagnia siete generosi e protettivi, capaci di difendervi a vicenda con convinzione. Leone ama essere riconosciuto, Scorpione preferisce agire nell'ombra; valorizzare i due stili rende la squadra forte e senza invidie."
      }
    },
    "Vergine": {
      "coppia": {
        "percentuale": 84,
        "testo": "Scorpione apprezza la precisione e la lealtà di Vergine, Vergine trova sicurezza nella profondità di Scorpione. Vergine analizza, Scorpione intuisce: unendo ragione e istinto trovate risposte che da soli non vedreste, purché le critiche restino costruttive e mai taglienti."
      },
      "amici": {
        "percentuale": 88,
        "testo": "L'amicizia tra Scorpione e Vergine è affidabile e concreta, fatta di aiuto reciproco e confidenze custodite bene. Vergine può preoccuparsi troppo, Scorpione trattenere troppo; condividere pensieri e timori in piccole dosi alleggerisce i cuori di chi li vive."
      }
    },
    "Bilancia": {
      "coppia": {
        "percentuale": 91,
        "testo": "Scorpione è affascinato dall'armonia di Bilancia, Bilancia è attratta dalla profondità di Scorpione: il contrasto crea una chimica elegante. Scorpione chiede intensità e verità, Bilancia chiede equilibrio e gentilezza; incontrarsi a metà strada, senza rinunciare a sé, rende il legame maturo e vivo."
      },
      "amici": {
        "percentuale": 75,
        "testo": "Tra Scorpione e Bilancia l'amicizia unisce diplomazia e lealtà profonda, utile anche nei momenti delicati. Bilancia cerca approvazione, Scorpione diffida delle apparenze; la sincerità detta con garbo è il ponte che vi tiene vicini."
      }
    },
    "Scorpione": {
      "coppia": {
        "percentuale": 73,
        "testo": "Due Scorpione insieme si capiscono senza spiegazioni: intensità, lealtà e desiderio di verità sono condivisi. Il punto delicato è la fiducia, perché la gelosia può crescere nel silenzio; trasparenza e parole chiare trasformano la profondità comune in forza, non in sospetto."
      },
      "amici": {
        "percentuale": 84,
        "testo": "In amicizia siete riservati e fedelissimi, capaci di custodire segreti e di esserci nei momenti bui. Quando qualcosa non va, il silenzio può durare troppo; fare il primo passo, anche con un messaggio breve, riapre un canale prezioso."
      }
    },
    "Sagittario": {
      "coppia": {
        "percentuale": 83,
        "testo": "Scorpione porta profondità e mistero, Sagittario porta slancio e orizzonti aperti: insieme il legame è un viaggio tra interiorità e mondo. Sagittario ha bisogno di libertà, Scorpione di legame esclusivo; fidarsi senza controllare e tornare sempre a raccontarsi mantiene accesa la fiamma."
      },
      "amici": {
        "percentuale": 85,
        "testo": "Come amici vi compensate: Sagittario alleggerisce, Scorpione dà spessore alle esperienze condivise. Sagittario può essere troppo diretto, Scorpione troppo silenzioso; dirsi le cose con onestà e un pizzico di umorismo evita malintesi."
      }
    },
    "Capricorno": {
      "coppia": {
        "percentuale": 74,
        "testo": "Scorpione e Capricorno condividono ambizione, autocontrollo e senso della realtà: il legame è serio e resistente. Capricorno mostra poco le emozioni, Scorpione le vive in profondità; concedersi momenti di tenerezza dichiarata impedisce che la solidità diventi freddezza."
      },
      "amici": {
        "percentuale": 86,
        "testo": "L'amicizia tra Scorpione e Capricorno si basa su rispetto, discrezione e obiettivi condivisi. Capricorno può sembrare calcolatore, Scorpione diffidente; la prova dei fatti, ripetuta nel tempo, costruisce una fiducia quasi incrollabile."
      }
    },
    "Acquario": {
      "coppia": {
        "percentuale": 86,
        "testo": "Scorpione e Acquario si attraggono per la forza delle convinzioni: uno scava nelle emozioni, l'altro nelle idee. Acquario difende la propria indipendenza, Scorpione cerca fusione emotiva; rispettare gli spazi senza rinunciare alla vicinanza è la chiave di un legame originale e intenso."
      },
      "amici": {
        "percentuale": 88,
        "testo": "In amicizia siete anticonformisti e leali, capaci di sostenere cause e progetti con passione. Acquario può apparire distaccato, Scorpione troppo coinvolto; spiegare i propri bisogni invece di pretenderli rende la differenza una ricchezza."
      }
    },
    "Pesci": {
      "coppia": {
        "percentuale": 84,
        "testo": "Scorpione e Pesci si incontrano in un mondo emotivo ricco di intuizione, empatia e immaginazione. Pesci può assorbire gli umori dell'altra parte, Scorpione può diventare protettivo fino a chiudere; confini gentili e parole sincere proteggono una sintonia delicata e profonda."
      },
      "amici": {
        "percentuale": 80,
        "testo": "Tra Scorpione e Pesci l'amicizia è sensibile e solidale, con una comprensione che va oltre le parole. Pesci tende a evitare i conflitti, Scorpione a rimuginarci; affrontare i nodi presto, con dolcezza, impedisce che piccole ombre crescano."
      }
    }
  },
  "Sagittario": {
    "Ariete": {
      "coppia": {
        "percentuale": 88,
        "testo": "Sagittario e Ariete condividono entusiasmo, franchezza e voglia di partire: insieme la vita ha il sapore dell'avventura. Tutti e due i segni decidono in fretta e possono trascurare i dettagli; fermarsi un momento a verificare le cose pratiche rende i vostri slanci ancora più felici."
      },
      "amici": {
        "percentuale": 70,
        "testo": "In amicizia siete energici e incoraggianti, pronti a dire di sì a una proposta nuova. La sincerità può diventare eccessiva nei momenti di stanchezza; scegliere le parole con un minimo di cura mantiene intatta una complicità preziosa."
      }
    },
    "Toro": {
      "coppia": {
        "percentuale": 79,
        "testo": "Sagittario porta movimento e ottimismo, Toro porta calma, concretezza e piacere dei sensi: il legame unisce orizzonte e radici. Sagittario si annoia nella routine, Toro si inquieta nei cambiamenti improvvisi; programmare novità con un po' di anticipo accontenta i bisogni di tutte e due le parti."
      },
      "amici": {
        "percentuale": 73,
        "testo": "L'amicizia tra Sagittario e Toro è calda e ospitale, fatta di risate, buona tavola e presenza affidabile. Toro può frenare gli entusiasmi, Sagittario può sembrare incostante; mantenere le promesse e rispettare i tempi rende il rapporto sereno."
      }
    },
    "Gemelli": {
      "coppia": {
        "percentuale": 88,
        "testo": "Sagittario e Gemelli si incontrano nella curiosità: domande, idee e conversazioni che non finiscono mai. Gemelli cambia spesso direzione, Sagittario cerca un senso più grande; ascoltarsi senza interrompere trasforma la vivacità comune in vera comprensione reciproca."
      },
      "amici": {
        "percentuale": 75,
        "testo": "In amicizia siete brillanti e divertenti, con un'amicizia che si nutre di novità e ironia. Il rischio è disperdersi in mille impegni e vedersi poco; fissare un appuntamento e mantenerlo dà continuità alla vostra allegria."
      }
    },
    "Cancro": {
      "coppia": {
        "percentuale": 94,
        "testo": "Sagittario illumina la sensibilità di Cancro con ottimismo, Cancro offre a Sagittario accoglienza e profondità affettiva. Cancro ha bisogno di sicurezza, Sagittario di libertà; tornare a casa l'uno dell'altra, metaforicamente e non solo, rende il legame caldo senza diventare una gabbia."
      },
      "amici": {
        "percentuale": 72,
        "testo": "Tra Sagittario e Cancro l'amicizia unisce allegria e cura: uno sdrammatizza, l'altro accoglie. Cancro può offendersi per una battuta, Sagittario può non accorgersene; chiedere scusa senza orgoglio e spiegarsi con calma rafforza la fiducia."
      }
    },
    "Leone": {
      "coppia": {
        "percentuale": 82,
        "testo": "Sagittario e Leone condividono calore, generosità e gusto per la vita: insieme il legame è luminoso e pieno di slancio. Leone cerca riconoscimento, Sagittario cerca verità anche scomode; ammirazione sincera e franchezza gentile evitano che l'orgoglio rovini la festa."
      },
      "amici": {
        "percentuale": 80,
        "testo": "In compagnia siete espansivi e leali, capaci di trasformare ogni incontro in un piccolo evento. In due amate guidare il gruppo; alternarvi con naturalezza rende la vostra energia contagiosa invece che competitiva."
      }
    },
    "Vergine": {
      "coppia": {
        "percentuale": 78,
        "testo": "Sagittario porta visione e fiducia nel futuro, Vergine porta metodo e attenzione ai dettagli: insieme i sogni trovano una strada pratica. Vergine può sembrare critica, Sagittario approssimativo; apprezzare le qualità opposte invece di correggerle di continuo crea un equilibrio sorprendentemente tenero."
      },
      "amici": {
        "percentuale": 89,
        "testo": "L'amicizia tra Sagittario e Vergine è utile e sincera: uno allarga gli orizzonti, l'altra aiuta a mettere ordine. Vergine ha bisogno di precisione, Sagittario di flessibilità; accordarvi su orari e impegni evita attriti e lascia spazio al divertimento."
      }
    },
    "Bilancia": {
      "coppia": {
        "percentuale": 92,
        "testo": "Sagittario e Bilancia condividono amore per le idee, la bellezza e le conversazioni che aprono la mente. Sagittario è diretto fino alla rudezza, Bilancia diplomatica fino all'esitazione; incontrarsi nel mezzo, con onestà e garbo, rende il legame libero e raffinato insieme."
      },
      "amici": {
        "percentuale": 80,
        "testo": "In amicizia siete socievoli e curiosi, con un gusto comune per cultura, viaggi e nuove conoscenze. Bilancia cerca approvazione, Sagittario dice ciò che pensa; la franchezza detta con affetto viene accolta come un dono, non come un giudizio."
      }
    },
    "Scorpione": {
      "coppia": {
        "percentuale": 83,
        "testo": "Sagittario è attratto dalla profondità di Scorpione, Scorpione dalla luce e dalla libertà di Sagittario: il legame ha intensità e respiro. Scorpione chiede esclusività, Sagittario spazi aperti; fiducia dichiarata e ritorni sinceri permettono a ciascuna parte di sentirsi scelta senza sentirsi chiusi."
      },
      "amici": {
        "percentuale": 85,
        "testo": "Tra Sagittario e Scorpione l'amicizia è leale e stimolante, capace di affrontare anche i temi più difficili. Sagittario scherza, Scorpione osserva in silenzio; rispettare i tempi e i confini dell'altra parte mantiene viva una stima profonda."
      }
    },
    "Sagittario": {
      "coppia": {
        "percentuale": 79,
        "testo": "Due Sagittario insieme condividono orizzonti, risate e desiderio di verità: il legame è libero e pieno di progetti. Il punto debole è la costanza, perché l'entusiasmo iniziale può spegnersi; scegliere pochi impegni importanti e portarli avanti in due dà solidità alla vostra libertà."
      },
      "amici": {
        "percentuale": 95,
        "testo": "In amicizia siete compagni di avventura ideali, pronti a partire e a ridere degli imprevisti. In due tendete a rimandare le cose noiose; aiutarvi a turno nelle incombenze rende l'amicizia completa, non solo divertente."
      }
    },
    "Capricorno": {
      "coppia": {
        "percentuale": 82,
        "testo": "Sagittario porta visione e ottimismo, Capricorno porta struttura e perseveranza: insieme potete costruire lontano guardando in alto. Capricorno può sembrare rigido, Sagittario incostante; riconoscere che servono sia le ali sia le fondamenta trasforma la differenza in progetto comune."
      },
      "amici": {
        "percentuale": 87,
        "testo": "L'amicizia tra Sagittario e Capricorno è rispettosa e stimolante: uno incoraggia a osare, l'altro insegna a durare. Capricorno ha bisogno di serietà negli impegni, Sagittario di leggerezza; mantenere la parola data è il gesto che unisce questi due mondi."
      }
    },
    "Acquario": {
      "coppia": {
        "percentuale": 90,
        "testo": "Sagittario e Acquario condividono indipendenza, idee nuove e desiderio di un mondo più giusto e aperto. Acquario può sembrare distaccato, Sagittario troppo esuberante; lasciare spazio alle differenze di temperamento, senza interpretarle come freddezza o eccesso, mantiene il legame fresco e sincero."
      },
      "amici": {
        "percentuale": 67,
        "testo": "In amicizia siete originali e generosi, con conversazioni che spaziano dal futuro alla filosofia. Acquario cambia spesso piani, Sagittario improvvisa volentieri; un minimo di coordinamento evita che la libertà condivisa diventi disorganizzazione."
      }
    },
    "Pesci": {
      "coppia": {
        "percentuale": 80,
        "testo": "Sagittario porta luce e fiducia, Pesci porta empatia e immaginazione: insieme il legame è dolce e ispirato. Pesci può perdersi nei sogni, Sagittario correre troppo avanti; camminare allo stesso passo, ascoltando emozioni e desideri, rende la tenerezza reciproca una guida affidabile."
      },
      "amici": {
        "percentuale": 73,
        "testo": "Tra Sagittario e Pesci l'amicizia è gentile e creativa, fatta di confidenze, musica e piccoli gesti di cura. Pesci evita i conflitti, Sagittario li affronta di petto; scegliere toni morbidi per le verità importanti protegge una sensibilità che vale molto."
      }
    }
  },
  "Capricorno": {
    "Ariete": {
      "coppia": {
        "percentuale": 76,
        "testo": "L'energia dell'Ariete accende la pazienza del Capricorno, e insieme nasce una voglia di costruire che non resta ferma alle intenzioni. I tempi però differiscono: uno parte subito, l'altro vuole prima capire dove mettere i piedi. Se la fretta lascia spazio a un respiro, l'entusiasmo trova una strada solida su cui correre."
      },
      "amici": {
        "percentuale": 82,
        "testo": "Come amici vi spronate senza farvi sconti: l'Ariete propone, il Capricorno rende possibile. Può nascere qualche attrito quando l'impulso incontra la prudenza, ma la stima reciproca rimette presto le cose in ordine. È un'amicizia che fa crescere entrambi, un traguardo alla volta."
      }
    },
    "Toro": {
      "coppia": {
        "percentuale": 84,
        "testo": "Due segni di terra che si riconoscono nella lealtà e nel gusto delle cose fatte bene: qui la fiducia cresce piano, ma quando arriva resta. La differenza è sottile, il Capricorno guarda lontano e il Toro custodisce il presente. Lasciare a ciascuno il suo ritmo trasforma la prudenza condivisa in un rifugio, non in un freno."
      },
      "amici": {
        "percentuale": 80,
        "testo": "Da amici condividete concretezza e parola mantenuta, qualità rare che vi fanno sentire al sicuro. Il rischio è rimandare troppo le novità, chiudendovi nelle abitudini conosciute. Ogni tanto un piccolo cambiamento scelto insieme ravviva il legame senza turbarlo."
      }
    },
    "Gemelli": {
      "coppia": {
        "percentuale": 88,
        "testo": "La curiosità dei Gemelli porta aria fresca nella serietà del Capricorno, che in cambio offre direzione alle mille idee. Uno cambia argomento in fretta, l'altro ha bisogno di arrivare in fondo alle cose. Se il dialogo resta leggero senza diventare superficiale, la coppia trova un equilibrio vivace e sorprendente."
      },
      "amici": {
        "percentuale": 86,
        "testo": "Come amici vi completate nelle conversazioni: i Gemelli aprono finestre, il Capricorno tiene i piedi per terra. Qualche appuntamento saltato può irritare chi ama l'ordine, meglio dirlo con un sorriso che accumulare. La vostra intesa vive di parole scambiate e progetti abbozzati ridendo."
      }
    },
    "Cancro": {
      "coppia": {
        "percentuale": 82,
        "testo": "Il Cancro porta calore e memoria del cuore, il Capricorno protezione concreta e presenza affidabile: insieme create un senso di casa. Uno ha bisogno di parole dolci, l'altro mostra affetto soprattutto con i fatti. Imparare a tradurre questi due linguaggi rende il legame più tenero e meno frainteso."
      },
      "amici": {
        "percentuale": 72,
        "testo": "Da amici siete un approdo sicuro l'uno per l'altro, soprattutto nei momenti fragili. Il Cancro può chiudersi quando è ferito e il Capricorno tende a risolvere invece di ascoltare. Con un po' di pazienza reciproca, il silenzio diventa fiducia e non distanza."
      }
    },
    "Leone": {
      "coppia": {
        "percentuale": 72,
        "testo": "La luce del Leone scalda la riservatezza del Capricorno, che offre in cambio costanza e rispetto profondo. Uno ama essere riconosciuto, l'altro preferisce restare dietro le quinte. Se l'ammirazione viene detta apertamente, senza gelosie di ruolo, la coppia brilla senza che nessuno debba spegnersi."
      },
      "amici": {
        "percentuale": 77,
        "testo": "Come amici vi date coraggio a vicenda: il Leone invita a osare, il Capricorno ricorda che la costanza paga. La differenza sta nei modi, teatrali da una parte e sobri dall'altra. Ridere di queste diversità, invece di correggerle, tiene l'amicizia leggera e sincera."
      }
    },
    "Vergine": {
      "coppia": {
        "percentuale": 86,
        "testo": "Precisione e senso del dovere vi avvicinano: Capricorno e Vergine si capiscono al volo quando c'è da organizzare e migliorare. Il punto delicato è l'eccesso di controllo, che può togliere spontaneità ai momenti belli. Lasciare qualche imperfezione senza correggerla restituisce respiro e dolcezza alla coppia."
      },
      "amici": {
        "percentuale": 92,
        "testo": "Da amici siete affidabili e attenti ai dettagli che contano, una combinazione preziosa. Entrambi rischiate di rimuginare troppo sugli errori, propri e altrui. Ricordarvi a vicenda che non tutto deve essere perfetto rende la compagnia più serena e umana."
      }
    },
    "Bilancia": {
      "coppia": {
        "percentuale": 80,
        "testo": "L'eleganza della Bilancia ammorbidisce le spigolosità del Capricorno, che porta stabilità alle sue indecisioni. Uno cerca armonia a ogni costo, l'altro va dritto al punto anche quando è scomodo. Parlare con garbo delle cose difficili, senza rimandarle, mantiene la coppia equilibrata e gentile."
      },
      "amici": {
        "percentuale": 68,
        "testo": "Come amici condividete il gusto del bello e delle buone maniere, e insieme state bene anche in silenzio. La Bilancia può esitare a lungo prima di scegliere, il Capricorno vorrebbe decidere subito. Darsi tempo senza premere trasforma l'attesa in un'occasione di ascolto."
      }
    },
    "Scorpione": {
      "coppia": {
        "percentuale": 74,
        "testo": "Profondità e determinazione vi uniscono: con lo Scorpione il Capricorno non deve spiegare troppo, perché l'intensità si riconosce. Entrambi però tendono a trattenere ciò che provano, e il non detto può pesare. Aprirsi un poco alla volta, senza forzature, rende l'intimità più libera e luminosa."
      },
      "amici": {
        "percentuale": 86,
        "testo": "Da amici la lealtà è assoluta e le confidenze restano custodite come un tesoro. Il rischio è chiudervi in un circolo troppo stretto, escludendo chi vi vuole bene. Lasciare entrare un po' d'aria nuova non indebolisce il legame, lo rende più vivo."
      }
    },
    "Sagittario": {
      "coppia": {
        "percentuale": 82,
        "testo": "L'ottimismo del Sagittario allarga gli orizzonti del Capricorno, che in cambio dà forma concreta ai suoi sogni. Uno ama partire senza mappa, l'altro vuole sapere dove si arriva. Se il viaggio lascia spazio sia all'avventura sia alla sicurezza, la coppia scopre un entusiasmo che dura."
      },
      "amici": {
        "percentuale": 87,
        "testo": "Come amici vi divertite a immaginare mete lontane, anche restando seduti allo stesso tavolo. Il Sagittario può essere troppo diretto e il Capricorno prenderla sul personale. Una battuta detta con affetto, e accettata con ironia, scioglie in fretta ogni piccolo nodo."
      }
    },
    "Capricorno": {
      "coppia": {
        "percentuale": 80,
        "testo": "Due Capricorno si intendono senza molte parole: valori, impegno e rispetto reciproco sono il terreno comune. La differenza da gestire è la stessa per entrambi, la tendenza a mettere il dovere prima del piacere. Concedervi pause e tenerezza senza sentirvi in colpa rende il legame più caldo e completo."
      },
      "amici": {
        "percentuale": 87,
        "testo": "Da amici siete una squadra seria e affidabile, di quelle che non mancano mai quando serve. Il rischio è parlare solo di impegni e scadenze, dimenticando la leggerezza. Un pomeriggio senza programmi, ogni tanto, ricorda a entrambi perché vi siete scelti."
      }
    },
    "Acquario": {
      "coppia": {
        "percentuale": 86,
        "testo": "L'originalità dell'Acquario intriga il Capricorno, che offre radici a chi ama volare alto. Uno difende la propria libertà, l'altro cerca certezze e continuità. Se le regole della coppia vengono scritte insieme, senza imposizioni, la diversità diventa una ricchezza e non una distanza."
      },
      "amici": {
        "percentuale": 84,
        "testo": "Come amici unite visione e concretezza: l'Acquario immagina il futuro, il Capricorno capisce come arrivarci. Qualche incomprensione nasce dai modi, distaccati da una parte e riservati dall'altra. Dirsi le cose con semplicità mantiene l'amicizia chiara e stimolante."
      }
    },
    "Pesci": {
      "coppia": {
        "percentuale": 74,
        "testo": "La dolcezza dei Pesci scioglie la corazza del Capricorno, che in cambio offre protezione e punti fermi. Uno vive di emozioni e intuizioni, l'altro ha bisogno di fatti e chiarezza. Accogliere i sogni senza giudicarli, e le paure senza minimizzarle, rende la coppia un luogo sicuro per entrambi."
      },
      "amici": {
        "percentuale": 80,
        "testo": "Da amici vi ascoltate in profondità: i Pesci colgono ciò che non viene detto, il Capricorno sa stare vicino senza invadere. Il rischio è che uno si perda nelle malinconie e l'altro si chiuda nel silenzio. Una parola gentile al momento giusto riapre la strada del cuore."
      }
    }
  },
  "Acquario": {
    "Ariete": {
      "coppia": {
        "percentuale": 80,
        "testo": "Idee nuove e coraggio di provarle: con l'Ariete l'Acquario sente che tutto può ricominciare. Entrambi amate la libertà, ma uno la vive d'impulso e l'altro con la testa tra le nuvole. Rispettare i tempi di ciascuno, senza inseguirsi né sparire, mantiene viva la scintilla e la fiducia."
      },
      "amici": {
        "percentuale": 84,
        "testo": "Da amici siete una coppia di pionieri, sempre pronti a sostenere una causa o un progetto insolito. La differenza è nei ritmi: l'Ariete decide in un attimo, l'Acquario vuole capire il senso. Confrontarvi senza voler vincere rende l'amicizia energica e leale."
      }
    },
    "Toro": {
      "coppia": {
        "percentuale": 84,
        "testo": "La calma del Toro offre all'Acquario un porto tranquillo, mentre la sua originalità porta novità in una vita ordinata. Uno ama le abitudini rassicuranti, l'altro si annoia se tutto resta uguale. Piccoli cambiamenti condivisi, senza stravolgere le certezze, tengono la coppia serena e curiosa insieme."
      },
      "amici": {
        "percentuale": 75,
        "testo": "Come amici vi bilanciate: il Toro ricorda il valore delle cose semplici, l'Acquario apre prospettive nuove. Qualche testardaggine da entrambe le parti può bloccare le decisioni. Cedere a turno, con un sorriso, trasforma la fermezza in rispetto reciproco."
      }
    },
    "Gemelli": {
      "coppia": {
        "percentuale": 78,
        "testo": "Due menti curiose che si accendono a vicenda: con i Gemelli l'Acquario trova dialogo, ironia e voglia di esplorare. Il punto delicato è la dispersione, tante idee e poche conclusioni, anche nei sentimenti. Fermarsi ogni tanto a dirsi che cosa conta davvero dà profondità a una coppia brillante."
      },
      "amici": {
        "percentuale": 80,
        "testo": "Da amici le conversazioni non finiscono mai e ogni incontro porta una scoperta. Entrambi rischiate di rimandare gli impegni presi con leggerezza. Una promessa mantenuta, anche piccola, rafforza la fiducia più di mille parole ingegnose."
      }
    },
    "Cancro": {
      "coppia": {
        "percentuale": 86,
        "testo": "La sensibilità del Cancro tocca corde che l'Acquario di solito tiene nascoste, e la sua visione ampia consola le paure più intime. Uno cerca vicinanza e protezione, l'altro ha bisogno di spazi propri. Dirsi con dolcezza quando serve un abbraccio e quando serve aria evita silenzi pieni di fraintendimenti."
      },
      "amici": {
        "percentuale": 85,
        "testo": "Come amici siete capaci di una tenerezza discreta, fatta di gesti piccoli e ricordati a lungo. Il Cancro può sentirsi trascurato dai modi distaccati dell'Acquario. Un messaggio in più, senza essere richiesto, basta a far sentire la presenza e la cura."
      }
    },
    "Leone": {
      "coppia": {
        "percentuale": 87,
        "testo": "Due segni che guardano lontano: il Leone porta calore e orgoglio, l'Acquario idee e indipendenza. Entrambi avete bisogno di sentirvi speciali, ma in modi opposti, uno al centro e l'altro fuori dal coro. Ammirarvi senza competere trasforma la diversità in una coppia luminosa e generosa."
      },
      "amici": {
        "percentuale": 78,
        "testo": "Da amici vi incoraggiate a essere voi stessi, senza maschere e senza invidia. Qualche scontro nasce quando entrambi volete avere l'ultima parola. Lasciare spazio all'altro, anche nelle piccole cose, mantiene l'amicizia forte e gioiosa."
      }
    },
    "Vergine": {
      "coppia": {
        "percentuale": 81,
        "testo": "La precisione della Vergine dà forma alle intuizioni dell'Acquario, che in cambio allarga il suo sguardo sul mondo. Uno analizza ogni dettaglio, l'altro salta subito alla visione d'insieme. Incontrarsi a metà strada, senza correggersi di continuo, rende la coppia efficace e sorprendentemente tenera."
      },
      "amici": {
        "percentuale": 90,
        "testo": "Come amici unite spirito critico e apertura mentale, una miscela utile in ogni progetto. La Vergine può sembrare troppo severa, l'Acquario troppo distratto. Riconoscere il valore dei modi diversi, invece di giudicarli, fa crescere la stima reciproca."
      }
    },
    "Bilancia": {
      "coppia": {
        "percentuale": 82,
        "testo": "Armonia e idee condivise vi avvicinano: con la Bilancia l'Acquario trova eleganza, dialogo e gusto per la bellezza. Entrambi evitate i conflitti aperti, e questo può lasciare questioni irrisolte sotto la superficie. Dirsi la verità con garbo, prima che diventi distanza, mantiene la coppia limpida e vicina."
      },
      "amici": {
        "percentuale": 68,
        "testo": "Da amici condividete interessi, conversazioni raffinate e il piacere della compagnia scelta. La differenza è nelle decisioni: la Bilancia pesa tutto, l'Acquario segue l'intuizione. Darsi un tempo per scegliere, senza fretta né rinvii infiniti, aiuta entrambi."
      }
    },
    "Scorpione": {
      "coppia": {
        "percentuale": 86,
        "testo": "Intensità e mistero attraggono l'Acquario, che porta allo Scorpione una boccata d'aria e di libertà. Uno vuole fondersi, l'altro mantenere la propria autonomia. Se la fiducia cresce senza controlli né fughe, la coppia scopre una profondità rara, fatta di rispetto e desiderio di capirsi."
      },
      "amici": {
        "percentuale": 88,
        "testo": "Come amici siete leali e capaci di conversazioni che vanno sotto la superficie delle cose. Lo Scorpione può chiudersi a riccio, l'Acquario allontanarsi senza spiegare. Un chiarimento sincero, anche breve, impedisce che il silenzio diventi un muro."
      }
    },
    "Sagittario": {
      "coppia": {
        "percentuale": 90,
        "testo": "Libertà, viaggi e grandi domande: con il Sagittario l'Acquario respira a pieni polmoni. Entrambi amate gli orizzonti larghi, ma uno li cerca con il cuore e l'altro con la mente. Lasciare spazio alle avventure personali, raccontandosele poi, tiene la coppia viva senza legarla troppo stretta."
      },
      "amici": {
        "percentuale": 67,
        "testo": "Da amici condividete entusiasmo e voglia di imparare, e insieme ridete facilmente. Il Sagittario può essere brusco nelle parole, l'Acquario ferirsi in silenzio. Dirsi le cose con franchezza e un pizzico di ironia conserva la leggerezza del legame."
      }
    },
    "Capricorno": {
      "coppia": {
        "percentuale": 86,
        "testo": "La solidità del Capricorno rassicura l'Acquario, che in cambio porta idee nuove in una vita ben organizzata. Uno costruisce passo dopo passo, l'altro immagina salti improvvisi. Se i progetti tengono insieme prudenza e visione, la coppia diventa capace di cose che da soli non avreste osato."
      },
      "amici": {
        "percentuale": 84,
        "testo": "Come amici vi stimate per qualità opposte e complementari: concretezza da una parte, inventiva dall'altra. Qualche attrito nasce dai modi, riservati e tradizionali contro liberi e anticonformisti. Ascoltarvi senza pregiudizi trasforma la differenza in una risorsa preziosa."
      }
    },
    "Acquario": {
      "coppia": {
        "percentuale": 85,
        "testo": "Due Acquario si riconoscono nella libertà di pensiero e nel rispetto degli spazi altrui. La differenza da gestire è comune a entrambi: la tendenza a rifugiarsi nelle idee quando le emozioni chiedono presenza. Tornare ogni tanto con i piedi per terra, e dirsi ciò che si prova, rende il legame più caldo e vero."
      },
      "amici": {
        "percentuale": 73,
        "testo": "Da amici condividete cause, curiosità e un modo tutto vostro di guardare il mondo. Il rischio è perdersi in progetti futuri dimenticando di esserci nel presente. Un gesto concreto di vicinanza, ogni tanto, vale più di tante teorie condivise."
      }
    },
    "Pesci": {
      "coppia": {
        "percentuale": 86,
        "testo": "La compassione dei Pesci ammorbidisce il distacco dell'Acquario, che offre in cambio visione e speranza. Uno sente tutto intensamente, l'altro osserva da lontano per capire. Avvicinarsi senza invadere, e allontanarsi senza sparire, crea una coppia delicata dove entrambi possono respirare."
      },
      "amici": {
        "percentuale": 76,
        "testo": "Come amici unite immaginazione e sensibilità verso chi soffre, e insieme sognate mondi più gentili. I Pesci possono restare feriti da una parola fredda, l'Acquario non accorgersene. Una maggiore attenzione ai toni mantiene l'amicizia dolce e sincera."
      }
    }
  },
  "Pesci": {
    "Ariete": {
      "coppia": {
        "percentuale": 80,
        "testo": "L'energia dell'Ariete risveglia i Pesci, che in cambio insegnano l'ascolto e la tenerezza. Uno decide in fretta e parla chiaro, l'altro ha bisogno di tempo e di modi gentili. Se la schiettezza si veste di dolcezza, la coppia unisce slancio e sensibilità senza ferirsi."
      },
      "amici": {
        "percentuale": 90,
        "testo": "Da amici vi date coraggio in modi opposti: l'Ariete spinge ad agire, i Pesci ricordano di sentire. Qualche parola troppo diretta può lasciare il segno in chi è più sensibile. Chiarire subito, con affetto, mantiene l'amicizia sincera e protettiva."
      }
    },
    "Toro": {
      "coppia": {
        "percentuale": 80,
        "testo": "La calma del Toro è un approdo per i Pesci, che portano poesia e dolcezza nelle giornate condivise. Uno ama le certezze concrete, l'altro segue le correnti dell'emozione. Creare piccoli rituali rassicuranti, senza rinunciare ai sogni, rende la coppia serena e profondamente affettuosa."
      },
      "amici": {
        "percentuale": 84,
        "testo": "Come amici condividete il piacere delle cose semplici e la capacità di esserci senza clamore. Il Toro può irrigidirsi davanti ai cambiamenti d'umore dei Pesci. Accettare le maree emotive come parte del legame, senza volerle correggere, fa bene a entrambi."
      }
    },
    "Gemelli": {
      "coppia": {
        "percentuale": 86,
        "testo": "La leggerezza dei Gemelli fa sorridere i Pesci, che in cambio portano profondità alle conversazioni. Uno vive di parole e curiosità, l'altro di immagini e intuizioni. Ascoltarsi davvero, senza distrarsi né perdersi nei sogni, trasforma la diversità in una coppia vivace e intima insieme."
      },
      "amici": {
        "percentuale": 74,
        "testo": "Da amici unite fantasia e spirito, e ogni incontro può diventare una storia da raccontare. I Gemelli rischiano di sembrare superficiali, i Pesci di chiudersi senza spiegare. Dirsi che cosa si prova, con semplicità, mantiene la complicità autentica."
      }
    },
    "Cancro": {
      "coppia": {
        "percentuale": 81,
        "testo": "Due segni d'acqua che si capiscono senza parole: con il Cancro i Pesci trovano accoglienza, memoria e tenerezza. Entrambi però assorbite gli umori dell'altro, e le malinconie possono moltiplicarsi. Coltivare anche momenti di leggerezza e di aria aperta rende il legame luminoso, non solo profondo."
      },
      "amici": {
        "percentuale": 70,
        "testo": "Come amici siete un rifugio reciproco, capaci di consolarvi con uno sguardo. Il rischio è chiudervi in un mondo tutto vostro, lontano dagli altri. Lasciare entrare qualche novità condivisa rinnova l'amicizia senza turbare la sua dolcezza."
      }
    },
    "Leone": {
      "coppia": {
        "percentuale": 91,
        "testo": "La generosità del Leone scalda i Pesci, che in cambio offrono ammirazione sincera e ascolto profondo. Uno ama stare al centro, l'altro preferisce l'ombra tranquilla. Se la luce viene condivisa senza gelosie, la coppia trova un equilibrio tra splendore e intimità che fa bene a entrambi."
      },
      "amici": {
        "percentuale": 80,
        "testo": "Da amici vi sostenete con calore: il Leone incoraggia, i Pesci comprendono. Qualche incomprensione nasce quando l'orgoglio incontra la suscettibilità. Un complimento detto al momento giusto, e una scusa sincera, rimettono presto il sereno."
      }
    },
    "Vergine": {
      "coppia": {
        "percentuale": 74,
        "testo": "Segni opposti che si cercano: la Vergine porta ordine nei sogni dei Pesci, che insegnano compassione e fiducia. Uno analizza, l'altro intuisce, e i modi possono sembrare lontanissimi. Rispettare questi due linguaggi, senza volerli rendere uguali, crea una coppia capace di cura e di meraviglia."
      },
      "amici": {
        "percentuale": 86,
        "testo": "Come amici vi completate nelle piccole cose: precisione da una parte, sensibilità dall'altra. La Vergine può sembrare critica, i Pesci troppo vaghi. Dirsi le cose con gentilezza e chiarezza evita che le differenze diventino distanze."
      }
    },
    "Bilancia": {
      "coppia": {
        "percentuale": 73,
        "testo": "L'armonia della Bilancia accoglie la sensibilità dei Pesci, che portano romanticismo e dolcezza nel legame. Entrambi evitate i conflitti, e a volte le cose importanti restano non dette. Parlare con calma anche di ciò che disturba, senza paura di rovinare l'atmosfera, rende la coppia più vera e vicina."
      },
      "amici": {
        "percentuale": 88,
        "testo": "Da amici condividete gusto per la bellezza, buone maniere e conversazioni gentili. La Bilancia può esitare a lungo, i Pesci lasciarsi trasportare dagli umori. Scegliere insieme, con un pizzico di decisione, aiuta l'amicizia a non restare in sospeso."
      }
    },
    "Scorpione": {
      "coppia": {
        "percentuale": 84,
        "testo": "Profondità e intuizione vi uniscono: con lo Scorpione i Pesci sentono di poter mostrare anche le parti più nascoste. Entrambi vivete le emozioni intensamente, e la gelosia può offuscare la fiducia. Lasciare spazio e dirsi la verità con dolcezza mantiene il legame forte senza diventare una prigione."
      },
      "amici": {
        "percentuale": 80,
        "testo": "Come amici la lealtà è totale e le confidenze trovano sempre ascolto. Il rischio è alimentare a vicenda pensieri cupi nei momenti difficili. Ricordarvi le cose belle che avete condiviso riporta luce anche nelle giornate più pesanti."
      }
    },
    "Sagittario": {
      "coppia": {
        "percentuale": 80,
        "testo": "L'ottimismo del Sagittario solleva i Pesci, che in cambio portano empatia e immaginazione nel viaggio comune. Uno cerca orizzonti lontani, l'altro profondità interiori. Se l'avventura lascia posto anche alla quiete, la coppia scopre che partire e restare possono andare d'accordo."
      },
      "amici": {
        "percentuale": 73,
        "testo": "Da amici unite sogni e risate, e insieme guardate il mondo con occhi curiosi. Il Sagittario può ferire con la sua franchezza, i Pesci chiudersi in silenzio. Dirlo subito, con un sorriso, impedisce che una battuta diventi una ferita."
      }
    },
    "Capricorno": {
      "coppia": {
        "percentuale": 74,
        "testo": "La concretezza del Capricorno dà ai Pesci un punto fermo, mentre la loro dolcezza ammorbidisce le sue rigidità. Uno pianifica, l'altro segue il cuore, e i tempi raramente coincidono. Fidarsi delle qualità diverse, senza pretendere di cambiarle, costruisce una coppia stabile e tenera insieme."
      },
      "amici": {
        "percentuale": 80,
        "testo": "Come amici vi bilanciate: i Pesci portano immaginazione, il Capricorno senso pratico. Qualche attrito nasce quando i sogni sembrano troppo vaghi o le regole troppo strette. Incontrarsi a metà strada, con pazienza, rende l'amicizia affidabile e affettuosa."
      }
    },
    "Acquario": {
      "coppia": {
        "percentuale": 86,
        "testo": "La visione dell'Acquario ispira i Pesci, che in cambio portano calore umano alle sue idee. Uno osserva il mondo da lontano, l'altro lo sente sulla pelle. Avvicinarsi senza invadere gli spazi, e allontanarsi senza sparire, crea una coppia originale dove libertà e tenerezza convivono."
      },
      "amici": {
        "percentuale": 76,
        "testo": "Da amici condividete compassione e voglia di un mondo più giusto e gentile. L'Acquario può sembrare freddo, i Pesci troppo emotivi. Un gesto di vicinanza detto con semplicità scioglie le distanze e rafforza la fiducia reciproca."
      }
    },
    "Pesci": {
      "coppia": {
        "percentuale": 85,
        "testo": "Due Pesci si riconoscono nella sensibilità e nella capacità di sognare insieme. La differenza da gestire è la stessa per entrambi: perdersi nelle emozioni e rimandare le decisioni pratiche. Ancora qualche punto fermo condiviso, senza rinunciare alla poesia, rende il legame dolce e capace di durare."
      },
      "amici": {
        "percentuale": 76,
        "testo": "Come amici vi capite al volo e sapete consolarvi senza molte parole. Il rischio è alimentare a vicenda malinconie e indecisioni. Un progetto concreto da fare insieme, anche piccolo, riporta energia e allegria nella vostra intesa."
      }
    }
  }
};
