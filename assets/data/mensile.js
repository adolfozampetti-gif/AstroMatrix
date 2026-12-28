// Astrinrete — Oroscopo mensile, da dicembre 2026 a dicembre 2027.
// Testi rielaborati dai temi del file mensile 2027 e ripuliti prima
// dell'inserimento: nessun duplicato tra i 624 testi, forma neutra,
// nessuna promessa su amore, lavoro, denaro o salute e nessuna
// supposizione su partner, famiglia o impiego. Numero e giorni del
// file sorgente sono stati omessi per non suggerire gioco.
// La pagina sceglie da sola il mese corrente secondo la data italiana.
const ASTRINRETE_MENSILE = {
  "2026-12": {
    "Ariete": {
      "generale": "Le luci di dicembre incontrano il tuo slancio: scegliere una direzione semplice aiuta a chiudere l'anno con la mente più leggera.",
      "amore": "Nei legami, una parola franca e gentile può sciogliere una piccola tensione senza trasformarla in una gara.",
      "lavoro": "Negli impegni, portare a termine una cosa alla volta dà più serenità che aprire nuovi fronti in fretta.",
      "consiglio": "Custodisci un momento di quiete prima di decidere: la calma rende il coraggio più preciso."
    },
    "Toro": {
      "generale": "Il mese invita a rallentare e a riconoscere ciò che hai costruito con pazienza, senza chiedere a ogni giornata di dimostrare qualcosa.",
      "amore": "Un gesto concreto di attenzione, anche piccolo, può dire più di lunghe spiegazioni.",
      "lavoro": "Sistemare con ordine ciò che resta in sospeso crea spazio mentale per il nuovo anno.",
      "consiglio": "Concediti riposo senza sensi di colpa: la costanza ha bisogno anche di respiro."
    },
    "Gemelli": {
      "generale": "Conversazioni e ricordi si intrecciano: ascoltare con curiosità può chiarire un pensiero rimasto in attesa.",
      "amore": "Dire ciò che senti con parole semplici rende i legami più leggeri e sinceri.",
      "lavoro": "Chiudere una pratica o un progetto iniziato da tempo restituisce ordine alle idee.",
      "consiglio": "Scrivi due righe su ciò che vuoi lasciare andare: la mente ringrazia quando trova una forma."
    },
    "Cancro": {
      "generale": "Dicembre tocca la memoria e il bisogno di calore: custodire i ricordi belli non impedisce di guardare avanti.",
      "amore": "La tenerezza, offerta senza fretta, può diventare il linguaggio più chiaro nei rapporti importanti.",
      "lavoro": "Negli impegni, proteggere i tuoi tempi aiuta a non disperdere energie preziose.",
      "consiglio": "Scegli un piccolo rito di quiete e ripetilo con dolcezza: la continuità rassicura il cuore."
    },
    "Leone": {
      "generale": "La tua luce cerca espressione anche nei giorni più raccolti: non serve un palcoscenico per farsi sentire.",
      "amore": "Un incoraggiamento sincero può scaldare un legame più di un grande gesto.",
      "lavoro": "Dare valore a ciò che hai realizzato aiuta a scegliere i prossimi passi con fiducia sobria.",
      "consiglio": "Riserva a te la stessa generosità che offri agli altri: è una forma di equilibrio."
    },
    "Vergine": {
      "generale": "Mettere ordine fuori e dentro diventa un modo gentile per chiudere l'anno senza rigidità.",
      "amore": "Ascoltare i dettagli di una conversazione può rivelare un bisogno non detto.",
      "lavoro": "Una lista breve e realistica rende gli impegni più chiari e meno pesanti.",
      "consiglio": "Lascia spazio a una piccola imperfezione: non tutto deve essere sistemato per essere in pace."
    },
    "Bilancia": {
      "generale": "L'armonia che cerchi nasce da scelte misurate: dicembre invita a distinguere ciò che conta da ciò che pesa.",
      "amore": "La gentilezza nelle parole può riaprire un dialogo rimasto in sospeso.",
      "lavoro": "Condividere un compito o chiedere un parere può rendere il percorso più equilibrato.",
      "consiglio": "Prima di accontentare tutti, ascolta la tua voce: anche il tuo bisogno merita posto."
    },
    "Scorpione": {
      "generale": "Il mese invita a guardare in profondità e a lasciare andare ciò che non ha più radice nel presente.",
      "amore": "La fiducia cresce quando le parole e i gesti restano coerenti nel tempo.",
      "lavoro": "Concentrarti su una priorità alla volta rende la tua determinazione più efficace.",
      "consiglio": "Custodisci il silenzio quando serve: non ogni verità chiede di essere detta subito."
    },
    "Sagittario": {
      "generale": "L'orizzonte si allarga mentre l'anno si chiude: un'idea nuova può accendere entusiasmo senza bisogno di correre.",
      "amore": "La sincerità, unita al sorriso, rende le conversazioni più libere e vicine.",
      "lavoro": "Guardare lontano aiuta, ma un passo pratico rende il progetto più solido.",
      "consiglio": "Scegli una direzione e lascia che la curiosità la renda viva, un giorno alla volta."
    },
    "Capricorno": {
      "generale": "La costanza costruisce in silenzio anche a cavallo tra due anni: ogni impegno mantenuto è una pietra al posto giusto.",
      "amore": "Mostrare affetto con discrezione non lo rende meno profondo: la presenza conta.",
      "lavoro": "Chiudere l'anno con ordine aiuta a iniziare il prossimo senza pesi inutili.",
      "consiglio": "Concediti una pausa vera: la vetta non si allontana mentre riprendi fiato."
    },
    "Acquario": {
      "generale": "Un pensiero originale può aprire una strada inattesa proprio mentre l'anno si chiude.",
      "amore": "L'amicizia e la libertà di essere se stessi rendono i legami più autentici.",
      "lavoro": "Un'idea condivisa con le persone adatte può trovare una forma concreta.",
      "consiglio": "Lascia spazio all'imprevisto senza perdere la tua direzione interiore."
    },
    "Pesci": {
      "generale": "La sensibilità diventa una guida discreta: ascoltare ciò che senti aiuta a chiudere l'anno con dolcezza.",
      "amore": "Un gesto di comprensione può alleggerire un rapporto più di molte parole.",
      "lavoro": "Dare confini gentili agli impegni protegge la tua energia creativa.",
      "consiglio": "Custodisci un momento di immaginazione e quiete: lì ritrovi la tua parte più vera."
    }
  },
  "2027-01": {
    "Ariete": {
      "generale": "Gennaio accende il desiderio di partire: una meta chiara rende lo slancio più efficace della fretta.",
      "amore": "Nei legami, dire ciò che desideri con franchezza e rispetto evita malintesi inutili.",
      "lavoro": "Un primo passo concreto, anche piccolo, dà forma a un progetto rimasto in attesa.",
      "consiglio": "Scegli una direzione e seguila con calma: cominciare bene vale più che cominciare in fretta."
    },
    "Toro": {
      "generale": "Il nuovo anno chiede radici solide: costruire con pazienza resta la tua forza più affidabile.",
      "amore": "La presenza costante nutre la fiducia più di molte parole.",
      "lavoro": "Mettere ordine nelle priorità aiuta a usare bene tempo ed energie.",
      "consiglio": "Scegli un'abitudine semplice da custodire con regolarità."
    },
    "Gemelli": {
      "generale": "Idee e conversazioni aprono l'anno: la curiosità può diventare una bussola se trova anche una direzione.",
      "amore": "Ascoltare fino in fondo prima di rispondere rende il dialogo più sincero.",
      "lavoro": "Scrivere obiettivi e scadenze in modo chiaro aiuta a non disperdere l'entusiasmo.",
      "consiglio": "Chiudi una cosa alla volta: la leggerezza cresce quando la mente non è affollata."
    },
    "Cancro": {
      "generale": "Gennaio invita a proteggere ciò che conta e a dare al cuore tempi più lenti e sicuri.",
      "amore": "Un ricordo condiviso può riaccendere vicinanza senza bisogno di grandi parole.",
      "lavoro": "Organizzare gli impegni con margini di respiro rende le giornate più serene.",
      "consiglio": "Crea un piccolo spazio di quiete nella giornata e difendilo con dolcezza."
    },
    "Leone": {
      "generale": "La tua presenza può illuminare l'inizio dell'anno quando resta fedele a ciò che senti.",
      "amore": "Riconoscere il valore delle persone vicine rafforza i legami e scalda l'atmosfera.",
      "lavoro": "Un progetto che ti rappresenta merita attenzione costante, senza cercare approvazione a ogni passo.",
      "consiglio": "Brilla con semplicità: la luce più convincente non ha bisogno di rumore."
    },
    "Vergine": {
      "generale": "L'ordine che metti nelle piccole cose crea spazio per i pensieri importanti.",
      "amore": "La cura dei dettagli, nei gesti quotidiani, può trasmettere accoglienza a chi ti sta vicino.",
      "lavoro": "Una pianificazione realistica aiuta a trasformare le intenzioni in passi concreti.",
      "consiglio": "Procedi con precisione e gentilezza verso te: anche il riposo fa parte del metodo."
    },
    "Bilancia": {
      "generale": "Un equilibrio nuovo può farsi strada se ascolti i tuoi bisogni insieme a quelli degli altri.",
      "amore": "La diplomazia aiuta, ma la sincerità gentile rende i legami più veri.",
      "lavoro": "Collaborare con chiarezza sui ruoli evita tensioni e rende gli impegni più armoniosi.",
      "consiglio": "Scegli ciò che ti rappresenta, anche quando accontentare tutti sembra più semplice."
    },
    "Scorpione": {
      "generale": "Gennaio invita a rinnovare le intenzioni e a lasciare nel passato ciò che non ti somiglia più.",
      "amore": "La profondità emotiva trova spazio quando la fiducia viene coltivata con coerenza.",
      "lavoro": "Una priorità ben scelta concentra le forze e rende ogni passo più incisivo.",
      "consiglio": "Ascolta l'intuizione, poi verifica con calma: profondità e lucidità possono camminare insieme."
    },
    "Sagittario": {
      "generale": "L'orizzonte dell'anno si apre davanti a te: un'idea ampia può dare senso ai passi quotidiani.",
      "amore": "Condividere entusiasmo e verità con misura rende i rapporti più liberi.",
      "lavoro": "Un progetto a lungo respiro cresce meglio se curi anche i dettagli pratici.",
      "consiglio": "Guarda lontano, ma resta presente nel passo che stai compiendo."
    },
    "Capricorno": {
      "generale": "La pazienza e la struttura danno forma all'anno: ogni impegno mantenuto costruisce fiducia.",
      "amore": "La discrezione non nasconde l'affetto quando la presenza resta costante.",
      "lavoro": "Definire tappe realistiche aiuta a misurare i progressi senza irrigidirti.",
      "consiglio": "Ricorda che riposare non interrompe la salita: la rende possibile."
    },
    "Acquario": {
      "generale": "Un'idea originale può diventare il filo conduttore dell'anno se le dai tempo e forma.",
      "amore": "I legami crescono quando libertà e ascolto trovano un equilibrio reciproco.",
      "lavoro": "Sperimentare un metodo nuovo può rendere gli impegni più stimolanti.",
      "consiglio": "Difendi la tua visione senza chiuderti al confronto."
    },
    "Pesci": {
      "generale": "La dolcezza e l'immaginazione possono guidare l'inizio dell'anno con passo leggero.",
      "amore": "Comprendere senza giudicare rende la vicinanza più profonda e tranquilla.",
      "lavoro": "Dare un ritmo gentile agli impegni aiuta la creatività a trovare spazio.",
      "consiglio": "Ascolta ciò che senti prima di decidere: la sensibilità è una forma di conoscenza."
    }
  },
  "2027-02": {
    "Ariete": {
      "generale": "La quiete di febbraio incontra il tuo slancio: rallentare senza perdere il filo può dare il tono discreto del mese.",
      "amore": "In febbraio, il tema di radici e ascolto si riflette anche nei legami: dire ciò che senti con rispetto resta una scelta preziosa.",
      "lavoro": "Negli impegni, scegliere una priorità alla volta aiuta a mantenere chiarezza senza irrigidirti nelle settimane di febbraio.",
      "consiglio": "Mentre cerchi di rallentare senza perdere il filo, non perdere di vista la franchezza."
    },
    "Toro": {
      "generale": "Nel tema di radici e ascolto che accompagna febbraio, la calma concreta resta una bussola utile per orientare le scelte.",
      "amore": "Ascolto e misura accompagnano la calma concreta in febbraio: offrire presenza costante può sciogliere piccole tensioni.",
      "lavoro": "Costruire passo dopo passo rende il percorso di febbraio più sostenibile, soprattutto quando le richieste aumentano.",
      "consiglio": "Lascia che il tema di radici e ascolto ti suggerisca una misura nuova: custodire regolarità senza rigidità."
    },
    "Gemelli": {
      "generale": "La tua curiosità trova in febbraio un ritmo da ascoltare: una direzione per le idee aiuta a non disperdere le forze.",
      "amore": "Un legame si nutre di presenza: in febbraio, ascoltare fino in fondo vale più di molte parole affrettate.",
      "lavoro": "In febbraio, il tema di radici e ascolto chiede anche organizzazione: mettere le idee in ordine può alleggerire le giornate.",
      "consiglio": "Un passo semplice, in febbraio, può bastare: chiudere una cosa alla volta, con gentilezza verso te."
    },
    "Cancro": {
      "generale": "In febbraio, il tema di radici e ascolto invita a guardare le giornate con occhi nuovi, senza rinunciare alla capacità di accogliere.",
      "amore": "Nei legami, accogliere senza fretta può rendere il dialogo più sincero e leggero nelle settimane di febbraio.",
      "lavoro": "In febbraio, la tua efficacia cresce quando scegli di proteggere i tuoi tempi, un passo alla volta.",
      "consiglio": "Difendere un piccolo spazio di quiete: rallentare senza perdere il filo è un buon modo per dare misura alle giornate."
    },
    "Leone": {
      "generale": "In febbraio, rallentare senza perdere il filo si accorda con la tua luce e rende le intenzioni più chiare.",
      "amore": "Incoraggiare con sincerità aiuta, durante febbraio, a creare vicinanza senza forzare i tempi degli altri.",
      "lavoro": "La generosità diventa in febbraio una risorsa pratica se riesci a dare continuità a ciò che conta.",
      "consiglio": "Custodisci un riconoscimento sincero e ricorda, in febbraio, di riservare a te la stessa generosità che offri agli altri."
    },
    "Vergine": {
      "generale": "Il discernimento può guidare febbraio quando un ordine senza rigidità resta al centro delle decisioni.",
      "amore": "In febbraio, la qualità dei rapporti cresce quando riesci a notare i bisogni non detti, anche nelle giornate più piene.",
      "lavoro": "Tra scadenze e intenzioni di febbraio, curare i dettagli essenziali aiuta a distinguere l'essenziale dal superfluo.",
      "consiglio": "Quando le giornate di febbraio si affollano, torna a un ordine senza rigidità: lasciare spazio a una piccola imperfezione."
    },
    "Bilancia": {
      "generale": "La quiete di febbraio incontra la tua armonia: rallentare senza perdere il filo può dare il tono discreto del mese.",
      "amore": "In febbraio, il tema di radici e ascolto si riflette anche nei legami: cercare parole che uniscono resta una scelta preziosa.",
      "lavoro": "Negli impegni, chiarire ruoli e aspettative aiuta a mantenere chiarezza senza irrigidirti nelle settimane di febbraio.",
      "consiglio": "Mentre cerchi di rallentare senza perdere il filo, non perdere di vista il senso dell'equilibrio."
    },
    "Scorpione": {
      "generale": "Nel tema di radici e ascolto che accompagna febbraio, l'intensità resta una bussola utile per orientare le scelte.",
      "amore": "Ascolto e misura accompagnano l'intensità in febbraio: coltivare coerenza e fiducia può sciogliere piccole tensioni.",
      "lavoro": "Concentrare le forze su una priorità rende il percorso di febbraio più sostenibile, soprattutto quando le richieste aumentano.",
      "consiglio": "Lascia che il tema di radici e ascolto ti suggerisca una misura nuova: lasciare andare ciò che non ha più radice nel presente."
    },
    "Sagittario": {
      "generale": "Il tuo entusiasmo trova in febbraio un ritmo da ascoltare: un orizzonte largo aiuta a non disperdere le forze.",
      "amore": "Un legame si nutre di presenza: in febbraio, condividere verità con il sorriso vale più di molte parole affrettate.",
      "lavoro": "In febbraio, il tema di radici e ascolto chiede anche organizzazione: unire visione e concretezza può alleggerire le giornate.",
      "consiglio": "Un passo semplice, in febbraio, può bastare: guardare lontano restando presente nel passo quotidiano, con gentilezza verso te."
    },
    "Capricorno": {
      "generale": "In febbraio, il tema di radici e ascolto invita a guardare le giornate con occhi nuovi, senza rinunciare alla perseveranza.",
      "amore": "Nei legami, mostrare presenza con discrezione può rendere il dialogo più sincero e leggero nelle settimane di febbraio.",
      "lavoro": "In febbraio, la tua efficacia cresce quando scegli di definire tappe realistiche, un passo alla volta.",
      "consiglio": "Concederti pause vere senza sensi di colpa: rallentare senza perdere il filo è un buon modo per dare misura alle giornate."
    },
    "Acquario": {
      "generale": "In febbraio, rallentare senza perdere il filo si accorda con la tua originalità e rende le intenzioni più chiare.",
      "amore": "Lasciare libertà senza allontanarti aiuta, durante febbraio, a creare vicinanza senza forzare i tempi degli altri.",
      "lavoro": "La visione diventa in febbraio una risorsa pratica se riesci a sperimentare un metodo nuovo.",
      "consiglio": "Custodisci libertà di pensiero e ricorda, in febbraio, di difendere la tua visione senza chiuderti al confronto."
    },
    "Pesci": {
      "generale": "L'empatia può guidare febbraio quando un confine gentile resta al centro delle decisioni.",
      "amore": "In febbraio, la qualità dei rapporti cresce quando riesci a comprendere senza giudicare, anche nelle giornate più piene.",
      "lavoro": "Tra scadenze e intenzioni di febbraio, dare un ritmo gentile alle attività aiuta a distinguere l'essenziale dal superfluo.",
      "consiglio": "Quando le giornate di febbraio si affollano, torna a un confine gentile: ascoltare ciò che senti prima di decidere."
    }
  },
  "2027-03": {
    "Ariete": {
      "generale": "Il tuo slancio trova in marzo un ritmo da ascoltare: chiarezza nelle scelte aiuta a non disperdere le forze.",
      "amore": "Un legame si nutre di presenza: in marzo, dire ciò che senti con rispetto vale più di molte parole affrettate.",
      "lavoro": "In marzo, il tema di risveglio e germogli chiede anche organizzazione: scegliere una priorità alla volta può alleggerire le giornate.",
      "consiglio": "Un passo semplice, in marzo, può bastare: scegliere una direzione e seguirla con calma, con gentilezza verso te."
    },
    "Toro": {
      "generale": "In marzo, il tema di risveglio e germogli invita a guardare le giornate con occhi nuovi, senza rinunciare alla calma concreta.",
      "amore": "Nei legami, offrire presenza costante può rendere il dialogo più sincero e leggero nelle settimane di marzo.",
      "lavoro": "In marzo, la tua efficacia cresce quando scegli di costruire passo dopo passo, un passo alla volta.",
      "consiglio": "Custodire regolarità senza rigidità: accogliere un inizio con fiducia sobria è un buon modo per dare misura alle giornate."
    },
    "Gemelli": {
      "generale": "In marzo, accogliere un inizio con fiducia sobria si accorda con la tua curiosità e rende le intenzioni più chiare.",
      "amore": "Ascoltare fino in fondo aiuta, durante marzo, a creare vicinanza senza forzare i tempi degli altri.",
      "lavoro": "La parola viva diventa in marzo una risorsa pratica se riesci a mettere le idee in ordine.",
      "consiglio": "Custodisci una direzione per le idee e ricorda, in marzo, di chiudere una cosa alla volta."
    },
    "Cancro": {
      "generale": "La capacità di accogliere può guidare marzo quando un luogo protetto resta al centro delle decisioni.",
      "amore": "In marzo, la qualità dei rapporti cresce quando riesci ad accogliere senza fretta, anche nelle giornate più piene.",
      "lavoro": "Tra scadenze e intenzioni di marzo, proteggere i tuoi tempi aiuta a distinguere l'essenziale dal superfluo.",
      "consiglio": "Quando le giornate di marzo si affollano, torna a un luogo protetto: difendere un piccolo spazio di quiete."
    },
    "Leone": {
      "generale": "L'aria nuova di marzo incontra la tua luce: accogliere un inizio con fiducia sobria può dare il tono discreto del mese.",
      "amore": "In marzo, il tema di risveglio e germogli si riflette anche nei legami: incoraggiare con sincerità resta una scelta preziosa.",
      "lavoro": "Negli impegni, dare continuità a ciò che conta aiuta a mantenere chiarezza senza irrigidirti nelle settimane di marzo.",
      "consiglio": "Mentre cerchi di accogliere un inizio con fiducia sobria, non perdere di vista la generosità."
    },
    "Vergine": {
      "generale": "Nel tema di risveglio e germogli che accompagna marzo, il discernimento resta una bussola utile per orientare le scelte.",
      "amore": "Ascolto e misura accompagnano il discernimento in marzo: notare i bisogni non detti può sciogliere piccole tensioni.",
      "lavoro": "Curare i dettagli essenziali rende il percorso di marzo più sostenibile, soprattutto quando le richieste aumentano.",
      "consiglio": "Lascia che il tema di risveglio e germogli ti suggerisca una misura nuova: lasciare spazio a una piccola imperfezione."
    },
    "Bilancia": {
      "generale": "La tua armonia trova in marzo un ritmo da ascoltare: un equilibrio nelle scelte aiuta a non disperdere le forze.",
      "amore": "Un legame si nutre di presenza: in marzo, cercare parole che uniscono vale più di molte parole affrettate.",
      "lavoro": "In marzo, il tema di risveglio e germogli chiede anche organizzazione: chiarire ruoli e aspettative può alleggerire le giornate.",
      "consiglio": "Un passo semplice, in marzo, può bastare: ascoltare la tua voce prima di accontentare tutti, con gentilezza verso te."
    },
    "Scorpione": {
      "generale": "In marzo, il tema di risveglio e germogli invita a guardare le giornate con occhi nuovi, senza rinunciare all'intensità.",
      "amore": "Nei legami, coltivare coerenza e fiducia può rendere il dialogo più sincero e leggero nelle settimane di marzo.",
      "lavoro": "In marzo, la tua efficacia cresce quando scegli di concentrare le forze su una priorità, un passo alla volta.",
      "consiglio": "Lasciare andare ciò che non ha più radice nel presente: accogliere un inizio con fiducia sobria è un buon modo per dare misura alle giornate."
    },
    "Sagittario": {
      "generale": "In marzo, accogliere un inizio con fiducia sobria si accorda con il tuo entusiasmo e rende le intenzioni più chiare.",
      "amore": "Condividere verità con il sorriso aiuta, durante marzo, a creare vicinanza senza forzare i tempi degli altri.",
      "lavoro": "Lo sguardo lontano diventa in marzo una risorsa pratica se riesci ad unire visione e concretezza.",
      "consiglio": "Custodisci un orizzonte largo e ricorda, in marzo, di guardare lontano restando presente nel passo quotidiano."
    },
    "Capricorno": {
      "generale": "La perseveranza può guidare marzo quando una tappa realistica resta al centro delle decisioni.",
      "amore": "In marzo, la qualità dei rapporti cresce quando riesci a mostrare presenza con discrezione, anche nelle giornate più piene.",
      "lavoro": "Tra scadenze e intenzioni di marzo, definire tappe realistiche aiuta a distinguere l'essenziale dal superfluo.",
      "consiglio": "Quando le giornate di marzo si affollano, torna a una tappa realistica: concederti pause vere senza sensi di colpa."
    },
    "Acquario": {
      "generale": "L'aria nuova di marzo incontra la tua originalità: accogliere un inizio con fiducia sobria può dare il tono discreto del mese.",
      "amore": "In marzo, il tema di risveglio e germogli si riflette anche nei legami: lasciare libertà senza allontanarti resta una scelta preziosa.",
      "lavoro": "Negli impegni, sperimentare un metodo nuovo aiuta a mantenere chiarezza senza irrigidirti nelle settimane di marzo.",
      "consiglio": "Mentre cerchi di accogliere un inizio con fiducia sobria, non perdere di vista la visione."
    },
    "Pesci": {
      "generale": "Nel tema di risveglio e germogli che accompagna marzo, l'empatia resta una bussola utile per orientare le scelte.",
      "amore": "Ascolto e misura accompagnano l'empatia in marzo: comprendere senza giudicare può sciogliere piccole tensioni.",
      "lavoro": "Dare un ritmo gentile alle attività rende il percorso di marzo più sostenibile, soprattutto quando le richieste aumentano.",
      "consiglio": "Lascia che il tema di risveglio e germogli ti suggerisca una misura nuova: ascoltare ciò che senti prima di decidere."
    }
  },
  "2027-04": {
    "Ariete": {
      "generale": "In aprile, scegliere ciò che merita cura si accorda con il tuo slancio e rende le intenzioni più chiare.",
      "amore": "Dire ciò che senti con rispetto aiuta, durante aprile, a creare vicinanza senza forzare i tempi degli altri.",
      "lavoro": "La franchezza diventa in aprile una risorsa pratica se riesci a scegliere una priorità alla volta.",
      "consiglio": "Custodisci chiarezza nelle scelte e ricorda, in aprile, di scegliere una direzione e seguirla con calma."
    },
    "Toro": {
      "generale": "La calma concreta può guidare aprile quando un tempo disteso resta al centro delle decisioni.",
      "amore": "In aprile, la qualità dei rapporti cresce quando riesci ad offrire presenza costante, anche nelle giornate più piene.",
      "lavoro": "Tra scadenze e intenzioni di aprile, costruire passo dopo passo aiuta a distinguere l'essenziale dal superfluo.",
      "consiglio": "Quando le giornate di aprile si affollano, torna a un tempo disteso: custodire regolarità senza rigidità."
    },
    "Gemelli": {
      "generale": "La crescita di aprile incontra la tua curiosità: scegliere ciò che merita cura può dare il tono discreto del mese.",
      "amore": "In aprile, il tema di scelte e fioritura si riflette anche nei legami: ascoltare fino in fondo resta una scelta preziosa.",
      "lavoro": "Negli impegni, mettere le idee in ordine aiuta a mantenere chiarezza senza irrigidirti nelle settimane di aprile.",
      "consiglio": "Mentre cerchi di scegliere ciò che merita cura, non perdere di vista la parola viva."
    },
    "Cancro": {
      "generale": "Nel tema di scelte e fioritura che accompagna aprile, la capacità di accogliere resta una bussola utile per orientare le scelte.",
      "amore": "Ascolto e misura accompagnano la capacità di accogliere in aprile: accogliere senza fretta può sciogliere piccole tensioni.",
      "lavoro": "Proteggere i tuoi tempi rende il percorso di aprile più sostenibile, soprattutto quando le richieste aumentano.",
      "consiglio": "Lascia che il tema di scelte e fioritura ti suggerisca una misura nuova: difendere un piccolo spazio di quiete."
    },
    "Leone": {
      "generale": "La tua luce trova in aprile un ritmo da ascoltare: un riconoscimento sincero aiuta a non disperdere le forze.",
      "amore": "Un legame si nutre di presenza: in aprile, incoraggiare con sincerità vale più di molte parole affrettate.",
      "lavoro": "In aprile, il tema di scelte e fioritura chiede anche organizzazione: dare continuità a ciò che conta può alleggerire le giornate.",
      "consiglio": "Un passo semplice, in aprile, può bastare: riservare a te la stessa generosità che offri agli altri, con gentilezza verso te."
    },
    "Vergine": {
      "generale": "In aprile, il tema di scelte e fioritura invita a guardare le giornate con occhi nuovi, senza rinunciare al discernimento.",
      "amore": "Nei legami, notare i bisogni non detti può rendere il dialogo più sincero e leggero nelle settimane di aprile.",
      "lavoro": "In aprile, la tua efficacia cresce quando scegli di curare i dettagli essenziali, un passo alla volta.",
      "consiglio": "Lasciare spazio a una piccola imperfezione: scegliere ciò che merita cura è un buon modo per dare misura alle giornate."
    },
    "Bilancia": {
      "generale": "In aprile, scegliere ciò che merita cura si accorda con la tua armonia e rende le intenzioni più chiare.",
      "amore": "Cercare parole che uniscono aiuta, durante aprile, a creare vicinanza senza forzare i tempi degli altri.",
      "lavoro": "Il senso dell'equilibrio diventa in aprile una risorsa pratica se riesci a chiarire ruoli e aspettative.",
      "consiglio": "Custodisci un equilibrio nelle scelte e ricorda, in aprile, di ascoltare la tua voce prima di accontentare tutti."
    },
    "Scorpione": {
      "generale": "L'intensità può guidare aprile quando verità e coerenza resta al centro delle decisioni.",
      "amore": "In aprile, la qualità dei rapporti cresce quando riesci a coltivare coerenza e fiducia, anche nelle giornate più piene.",
      "lavoro": "Tra scadenze e intenzioni di aprile, concentrare le forze su una priorità aiuta a distinguere l'essenziale dal superfluo.",
      "consiglio": "Quando le giornate di aprile si affollano, torna a verità e coerenza: lasciare andare ciò che non ha più radice nel presente."
    },
    "Sagittario": {
      "generale": "La crescita di aprile incontra il tuo entusiasmo: scegliere ciò che merita cura può dare il tono discreto del mese.",
      "amore": "In aprile, il tema di scelte e fioritura si riflette anche nei legami: condividere verità con il sorriso resta una scelta preziosa.",
      "lavoro": "Negli impegni, unire visione e concretezza aiuta a mantenere chiarezza senza irrigidirti nelle settimane di aprile.",
      "consiglio": "Mentre cerchi di scegliere ciò che merita cura, non perdere di vista lo sguardo lontano."
    },
    "Capricorno": {
      "generale": "Nel tema di scelte e fioritura che accompagna aprile, la perseveranza resta una bussola utile per orientare le scelte.",
      "amore": "Ascolto e misura accompagnano la perseveranza in aprile: mostrare presenza con discrezione può sciogliere piccole tensioni.",
      "lavoro": "Definire tappe realistiche rende il percorso di aprile più sostenibile, soprattutto quando le richieste aumentano.",
      "consiglio": "Lascia che il tema di scelte e fioritura ti suggerisca una misura nuova: concederti pause vere senza sensi di colpa."
    },
    "Acquario": {
      "generale": "La tua originalità trova in aprile un ritmo da ascoltare: libertà di pensiero aiuta a non disperdere le forze.",
      "amore": "Un legame si nutre di presenza: in aprile, lasciare libertà senza allontanarti vale più di molte parole affrettate.",
      "lavoro": "In aprile, il tema di scelte e fioritura chiede anche organizzazione: sperimentare un metodo nuovo può alleggerire le giornate.",
      "consiglio": "Un passo semplice, in aprile, può bastare: difendere la tua visione senza chiuderti al confronto, con gentilezza verso te."
    },
    "Pesci": {
      "generale": "In aprile, il tema di scelte e fioritura invita a guardare le giornate con occhi nuovi, senza rinunciare all'empatia.",
      "amore": "Nei legami, comprendere senza giudicare può rendere il dialogo più sincero e leggero nelle settimane di aprile.",
      "lavoro": "In aprile, la tua efficacia cresce quando scegli di dare un ritmo gentile alle attività, un passo alla volta.",
      "consiglio": "Ascoltare ciò che senti prima di decidere: scegliere ciò che merita cura è un buon modo per dare misura alle giornate."
    }
  },
  "2027-05": {
    "Ariete": {
      "generale": "La luce di maggio incontra il tuo slancio: dare voce a ciò che conta può dare il tono discreto del mese.",
      "amore": "In maggio, il tema di espressione e gratitudine si riflette anche nei legami: dire ciò che senti con rispetto resta una scelta preziosa.",
      "lavoro": "Negli impegni, scegliere una priorità alla volta aiuta a mantenere chiarezza senza irrigidirti nelle settimane di maggio.",
      "consiglio": "Mentre cerchi di dare voce a ciò che conta, non perdere di vista la franchezza."
    },
    "Toro": {
      "generale": "Nel tema di espressione e gratitudine che accompagna maggio, la calma concreta resta una bussola utile per orientare le scelte.",
      "amore": "Ascolto e misura accompagnano la calma concreta in maggio: offrire presenza costante può sciogliere piccole tensioni.",
      "lavoro": "Costruire passo dopo passo rende il percorso di maggio più sostenibile, soprattutto quando le richieste aumentano.",
      "consiglio": "Lascia che il tema di espressione e gratitudine ti suggerisca una misura nuova: custodire regolarità senza rigidità."
    },
    "Gemelli": {
      "generale": "La tua curiosità trova in maggio un ritmo da ascoltare: una direzione per le idee aiuta a non disperdere le forze.",
      "amore": "Un legame si nutre di presenza: in maggio, ascoltare fino in fondo vale più di molte parole affrettate.",
      "lavoro": "In maggio, il tema di espressione e gratitudine chiede anche organizzazione: mettere le idee in ordine può alleggerire le giornate.",
      "consiglio": "Un passo semplice, in maggio, può bastare: chiudere una cosa alla volta, con gentilezza verso te."
    },
    "Cancro": {
      "generale": "In maggio, il tema di espressione e gratitudine invita a guardare le giornate con occhi nuovi, senza rinunciare alla capacità di accogliere.",
      "amore": "Nei legami, accogliere senza fretta può rendere il dialogo più sincero e leggero nelle settimane di maggio.",
      "lavoro": "In maggio, la tua efficacia cresce quando scegli di proteggere i tuoi tempi, un passo alla volta.",
      "consiglio": "Difendere un piccolo spazio di quiete: dare voce a ciò che conta è un buon modo per dare misura alle giornate."
    },
    "Leone": {
      "generale": "In maggio, dare voce a ciò che conta si accorda con la tua luce e rende le intenzioni più chiare.",
      "amore": "Incoraggiare con sincerità aiuta, durante maggio, a creare vicinanza senza forzare i tempi degli altri.",
      "lavoro": "La generosità diventa in maggio una risorsa pratica se riesci a dare continuità a ciò che conta.",
      "consiglio": "Custodisci un riconoscimento sincero e ricorda, in maggio, di riservare a te la stessa generosità che offri agli altri."
    },
    "Vergine": {
      "generale": "Il discernimento può guidare maggio quando un ordine senza rigidità resta al centro delle decisioni.",
      "amore": "In maggio, la qualità dei rapporti cresce quando riesci a notare i bisogni non detti, anche nelle giornate più piene.",
      "lavoro": "Tra scadenze e intenzioni di maggio, curare i dettagli essenziali aiuta a distinguere l'essenziale dal superfluo.",
      "consiglio": "Quando le giornate di maggio si affollano, torna a un ordine senza rigidità: lasciare spazio a una piccola imperfezione."
    },
    "Bilancia": {
      "generale": "La luce di maggio incontra la tua armonia: dare voce a ciò che conta può dare il tono discreto del mese.",
      "amore": "In maggio, il tema di espressione e gratitudine si riflette anche nei legami: cercare parole che uniscono resta una scelta preziosa.",
      "lavoro": "Negli impegni, chiarire ruoli e aspettative aiuta a mantenere chiarezza senza irrigidirti nelle settimane di maggio.",
      "consiglio": "Mentre cerchi di dare voce a ciò che conta, non perdere di vista il senso dell'equilibrio."
    },
    "Scorpione": {
      "generale": "Nel tema di espressione e gratitudine che accompagna maggio, l'intensità resta una bussola utile per orientare le scelte.",
      "amore": "Ascolto e misura accompagnano l'intensità in maggio: coltivare coerenza e fiducia può sciogliere piccole tensioni.",
      "lavoro": "Concentrare le forze su una priorità rende il percorso di maggio più sostenibile, soprattutto quando le richieste aumentano.",
      "consiglio": "Lascia che il tema di espressione e gratitudine ti suggerisca una misura nuova: lasciare andare ciò che non ha più radice nel presente."
    },
    "Sagittario": {
      "generale": "Il tuo entusiasmo trova in maggio un ritmo da ascoltare: un orizzonte largo aiuta a non disperdere le forze.",
      "amore": "Un legame si nutre di presenza: in maggio, condividere verità con il sorriso vale più di molte parole affrettate.",
      "lavoro": "In maggio, il tema di espressione e gratitudine chiede anche organizzazione: unire visione e concretezza può alleggerire le giornate.",
      "consiglio": "Un passo semplice, in maggio, può bastare: guardare lontano restando presente nel passo quotidiano, con gentilezza verso te."
    },
    "Capricorno": {
      "generale": "In maggio, il tema di espressione e gratitudine invita a guardare le giornate con occhi nuovi, senza rinunciare alla perseveranza.",
      "amore": "Nei legami, mostrare presenza con discrezione può rendere il dialogo più sincero e leggero nelle settimane di maggio.",
      "lavoro": "In maggio, la tua efficacia cresce quando scegli di definire tappe realistiche, un passo alla volta.",
      "consiglio": "Concederti pause vere senza sensi di colpa: dare voce a ciò che conta è un buon modo per dare misura alle giornate."
    },
    "Acquario": {
      "generale": "In maggio, dare voce a ciò che conta si accorda con la tua originalità e rende le intenzioni più chiare.",
      "amore": "Lasciare libertà senza allontanarti aiuta, durante maggio, a creare vicinanza senza forzare i tempi degli altri.",
      "lavoro": "La visione diventa in maggio una risorsa pratica se riesci a sperimentare un metodo nuovo.",
      "consiglio": "Custodisci libertà di pensiero e ricorda, in maggio, di difendere la tua visione senza chiuderti al confronto."
    },
    "Pesci": {
      "generale": "L'empatia può guidare maggio quando un confine gentile resta al centro delle decisioni.",
      "amore": "In maggio, la qualità dei rapporti cresce quando riesci a comprendere senza giudicare, anche nelle giornate più piene.",
      "lavoro": "Tra scadenze e intenzioni di maggio, dare un ritmo gentile alle attività aiuta a distinguere l'essenziale dal superfluo.",
      "consiglio": "Quando le giornate di maggio si affollano, torna a un confine gentile: ascoltare ciò che senti prima di decidere."
    }
  },
  "2027-06": {
    "Ariete": {
      "generale": "Il tuo slancio trova in giugno un ritmo da ascoltare: chiarezza nelle scelte aiuta a non disperdere le forze.",
      "amore": "Un legame si nutre di presenza: in giugno, dire ciò che senti con rispetto vale più di molte parole affrettate.",
      "lavoro": "In giugno, il tema di scambio e apertura chiede anche organizzazione: scegliere una priorità alla volta può alleggerire le giornate.",
      "consiglio": "Un passo semplice, in giugno, può bastare: scegliere una direzione e seguirla con calma, con gentilezza verso te."
    },
    "Toro": {
      "generale": "In giugno, il tema di scambio e apertura invita a guardare le giornate con occhi nuovi, senza rinunciare alla calma concreta.",
      "amore": "Nei legami, offrire presenza costante può rendere il dialogo più sincero e leggero nelle settimane di giugno.",
      "lavoro": "In giugno, la tua efficacia cresce quando scegli di costruire passo dopo passo, un passo alla volta.",
      "consiglio": "Custodire regolarità senza rigidità: condividere idee e tempo con misura è un buon modo per dare misura alle giornate."
    },
    "Gemelli": {
      "generale": "In giugno, condividere idee e tempo con misura si accorda con la tua curiosità e rende le intenzioni più chiare.",
      "amore": "Ascoltare fino in fondo aiuta, durante giugno, a creare vicinanza senza forzare i tempi degli altri.",
      "lavoro": "La parola viva diventa in giugno una risorsa pratica se riesci a mettere le idee in ordine.",
      "consiglio": "Custodisci una direzione per le idee e ricorda, in giugno, di chiudere una cosa alla volta."
    },
    "Cancro": {
      "generale": "La capacità di accogliere può guidare giugno quando un luogo protetto resta al centro delle decisioni.",
      "amore": "In giugno, la qualità dei rapporti cresce quando riesci ad accogliere senza fretta, anche nelle giornate più piene.",
      "lavoro": "Tra scadenze e intenzioni di giugno, proteggere i tuoi tempi aiuta a distinguere l'essenziale dal superfluo.",
      "consiglio": "Quando le giornate di giugno si affollano, torna a un luogo protetto: difendere un piccolo spazio di quiete."
    },
    "Leone": {
      "generale": "La luce lunga di giugno incontra la tua luce: condividere idee e tempo con misura può dare il tono discreto del mese.",
      "amore": "In giugno, il tema di scambio e apertura si riflette anche nei legami: incoraggiare con sincerità resta una scelta preziosa.",
      "lavoro": "Negli impegni, dare continuità a ciò che conta aiuta a mantenere chiarezza senza irrigidirti nelle settimane di giugno.",
      "consiglio": "Mentre cerchi di condividere idee e tempo con misura, non perdere di vista la generosità."
    },
    "Vergine": {
      "generale": "Nel tema di scambio e apertura che accompagna giugno, il discernimento resta una bussola utile per orientare le scelte.",
      "amore": "Ascolto e misura accompagnano il discernimento in giugno: notare i bisogni non detti può sciogliere piccole tensioni.",
      "lavoro": "Curare i dettagli essenziali rende il percorso di giugno più sostenibile, soprattutto quando le richieste aumentano.",
      "consiglio": "Lascia che il tema di scambio e apertura ti suggerisca una misura nuova: lasciare spazio a una piccola imperfezione."
    },
    "Bilancia": {
      "generale": "La tua armonia trova in giugno un ritmo da ascoltare: un equilibrio nelle scelte aiuta a non disperdere le forze.",
      "amore": "Un legame si nutre di presenza: in giugno, cercare parole che uniscono vale più di molte parole affrettate.",
      "lavoro": "In giugno, il tema di scambio e apertura chiede anche organizzazione: chiarire ruoli e aspettative può alleggerire le giornate.",
      "consiglio": "Un passo semplice, in giugno, può bastare: ascoltare la tua voce prima di accontentare tutti, con gentilezza verso te."
    },
    "Scorpione": {
      "generale": "In giugno, il tema di scambio e apertura invita a guardare le giornate con occhi nuovi, senza rinunciare all'intensità.",
      "amore": "Nei legami, coltivare coerenza e fiducia può rendere il dialogo più sincero e leggero nelle settimane di giugno.",
      "lavoro": "In giugno, la tua efficacia cresce quando scegli di concentrare le forze su una priorità, un passo alla volta.",
      "consiglio": "Lasciare andare ciò che non ha più radice nel presente: condividere idee e tempo con misura è un buon modo per dare misura alle giornate."
    },
    "Sagittario": {
      "generale": "In giugno, condividere idee e tempo con misura si accorda con il tuo entusiasmo e rende le intenzioni più chiare.",
      "amore": "Condividere verità con il sorriso aiuta, durante giugno, a creare vicinanza senza forzare i tempi degli altri.",
      "lavoro": "Lo sguardo lontano diventa in giugno una risorsa pratica se riesci ad unire visione e concretezza.",
      "consiglio": "Custodisci un orizzonte largo e ricorda, in giugno, di guardare lontano restando presente nel passo quotidiano."
    },
    "Capricorno": {
      "generale": "La perseveranza può guidare giugno quando una tappa realistica resta al centro delle decisioni.",
      "amore": "In giugno, la qualità dei rapporti cresce quando riesci a mostrare presenza con discrezione, anche nelle giornate più piene.",
      "lavoro": "Tra scadenze e intenzioni di giugno, definire tappe realistiche aiuta a distinguere l'essenziale dal superfluo.",
      "consiglio": "Quando le giornate di giugno si affollano, torna a una tappa realistica: concederti pause vere senza sensi di colpa."
    },
    "Acquario": {
      "generale": "La luce lunga di giugno incontra la tua originalità: condividere idee e tempo con misura può dare il tono discreto del mese.",
      "amore": "In giugno, il tema di scambio e apertura si riflette anche nei legami: lasciare libertà senza allontanarti resta una scelta preziosa.",
      "lavoro": "Negli impegni, sperimentare un metodo nuovo aiuta a mantenere chiarezza senza irrigidirti nelle settimane di giugno.",
      "consiglio": "Mentre cerchi di condividere idee e tempo con misura, non perdere di vista la visione."
    },
    "Pesci": {
      "generale": "Nel tema di scambio e apertura che accompagna giugno, l'empatia resta una bussola utile per orientare le scelte.",
      "amore": "Ascolto e misura accompagnano l'empatia in giugno: comprendere senza giudicare può sciogliere piccole tensioni.",
      "lavoro": "Dare un ritmo gentile alle attività rende il percorso di giugno più sostenibile, soprattutto quando le richieste aumentano.",
      "consiglio": "Lascia che il tema di scambio e apertura ti suggerisca una misura nuova: ascoltare ciò che senti prima di decidere."
    }
  },
  "2027-07": {
    "Ariete": {
      "generale": "In luglio, proteggere le energie si accorda con il tuo slancio e rende le intenzioni più chiare.",
      "amore": "Dire ciò che senti con rispetto aiuta, durante luglio, a creare vicinanza senza forzare i tempi degli altri.",
      "lavoro": "La franchezza diventa in luglio una risorsa pratica se riesci a scegliere una priorità alla volta.",
      "consiglio": "Custodisci chiarezza nelle scelte e ricorda, in luglio, di scegliere una direzione e seguirla con calma."
    },
    "Toro": {
      "generale": "La calma concreta può guidare luglio quando un tempo disteso resta al centro delle decisioni.",
      "amore": "In luglio, la qualità dei rapporti cresce quando riesci ad offrire presenza costante, anche nelle giornate più piene.",
      "lavoro": "Tra scadenze e intenzioni di luglio, costruire passo dopo passo aiuta a distinguere l'essenziale dal superfluo.",
      "consiglio": "Quando le giornate di luglio si affollano, torna a un tempo disteso: custodire regolarità senza rigidità."
    },
    "Gemelli": {
      "generale": "Il calore di luglio incontra la tua curiosità: proteggere le energie può dare il tono discreto del mese.",
      "amore": "In luglio, il tema di essenzialità e riposo si riflette anche nei legami: ascoltare fino in fondo resta una scelta preziosa.",
      "lavoro": "Negli impegni, mettere le idee in ordine aiuta a mantenere chiarezza senza irrigidirti nelle settimane di luglio.",
      "consiglio": "Mentre cerchi di proteggere le energie, non perdere di vista la parola viva."
    },
    "Cancro": {
      "generale": "Nel tema di essenzialità e riposo che accompagna luglio, la capacità di accogliere resta una bussola utile per orientare le scelte.",
      "amore": "Ascolto e misura accompagnano la capacità di accogliere in luglio: accogliere senza fretta può sciogliere piccole tensioni.",
      "lavoro": "Proteggere i tuoi tempi rende il percorso di luglio più sostenibile, soprattutto quando le richieste aumentano.",
      "consiglio": "Lascia che il tema di essenzialità e riposo ti suggerisca una misura nuova: difendere un piccolo spazio di quiete."
    },
    "Leone": {
      "generale": "La tua luce trova in luglio un ritmo da ascoltare: un riconoscimento sincero aiuta a non disperdere le forze.",
      "amore": "Un legame si nutre di presenza: in luglio, incoraggiare con sincerità vale più di molte parole affrettate.",
      "lavoro": "In luglio, il tema di essenzialità e riposo chiede anche organizzazione: dare continuità a ciò che conta può alleggerire le giornate.",
      "consiglio": "Un passo semplice, in luglio, può bastare: riservare a te la stessa generosità che offri agli altri, con gentilezza verso te."
    },
    "Vergine": {
      "generale": "In luglio, il tema di essenzialità e riposo invita a guardare le giornate con occhi nuovi, senza rinunciare al discernimento.",
      "amore": "Nei legami, notare i bisogni non detti può rendere il dialogo più sincero e leggero nelle settimane di luglio.",
      "lavoro": "In luglio, la tua efficacia cresce quando scegli di curare i dettagli essenziali, un passo alla volta.",
      "consiglio": "Lasciare spazio a una piccola imperfezione: proteggere le energie è un buon modo per dare misura alle giornate."
    },
    "Bilancia": {
      "generale": "In luglio, proteggere le energie si accorda con la tua armonia e rende le intenzioni più chiare.",
      "amore": "Cercare parole che uniscono aiuta, durante luglio, a creare vicinanza senza forzare i tempi degli altri.",
      "lavoro": "Il senso dell'equilibrio diventa in luglio una risorsa pratica se riesci a chiarire ruoli e aspettative.",
      "consiglio": "Custodisci un equilibrio nelle scelte e ricorda, in luglio, di ascoltare la tua voce prima di accontentare tutti."
    },
    "Scorpione": {
      "generale": "L'intensità può guidare luglio quando verità e coerenza resta al centro delle decisioni.",
      "amore": "In luglio, la qualità dei rapporti cresce quando riesci a coltivare coerenza e fiducia, anche nelle giornate più piene.",
      "lavoro": "Tra scadenze e intenzioni di luglio, concentrare le forze su una priorità aiuta a distinguere l'essenziale dal superfluo.",
      "consiglio": "Quando le giornate di luglio si affollano, torna a verità e coerenza: lasciare andare ciò che non ha più radice nel presente."
    },
    "Sagittario": {
      "generale": "Il calore di luglio incontra il tuo entusiasmo: proteggere le energie può dare il tono discreto del mese.",
      "amore": "In luglio, il tema di essenzialità e riposo si riflette anche nei legami: condividere verità con il sorriso resta una scelta preziosa.",
      "lavoro": "Negli impegni, unire visione e concretezza aiuta a mantenere chiarezza senza irrigidirti nelle settimane di luglio.",
      "consiglio": "Mentre cerchi di proteggere le energie, non perdere di vista lo sguardo lontano."
    },
    "Capricorno": {
      "generale": "Nel tema di essenzialità e riposo che accompagna luglio, la perseveranza resta una bussola utile per orientare le scelte.",
      "amore": "Ascolto e misura accompagnano la perseveranza in luglio: mostrare presenza con discrezione può sciogliere piccole tensioni.",
      "lavoro": "Definire tappe realistiche rende il percorso di luglio più sostenibile, soprattutto quando le richieste aumentano.",
      "consiglio": "Lascia che il tema di essenzialità e riposo ti suggerisca una misura nuova: concederti pause vere senza sensi di colpa."
    },
    "Acquario": {
      "generale": "La tua originalità trova in luglio un ritmo da ascoltare: libertà di pensiero aiuta a non disperdere le forze.",
      "amore": "Un legame si nutre di presenza: in luglio, lasciare libertà senza allontanarti vale più di molte parole affrettate.",
      "lavoro": "In luglio, il tema di essenzialità e riposo chiede anche organizzazione: sperimentare un metodo nuovo può alleggerire le giornate.",
      "consiglio": "Un passo semplice, in luglio, può bastare: difendere la tua visione senza chiuderti al confronto, con gentilezza verso te."
    },
    "Pesci": {
      "generale": "In luglio, il tema di essenzialità e riposo invita a guardare le giornate con occhi nuovi, senza rinunciare all'empatia.",
      "amore": "Nei legami, comprendere senza giudicare può rendere il dialogo più sincero e leggero nelle settimane di luglio.",
      "lavoro": "In luglio, la tua efficacia cresce quando scegli di dare un ritmo gentile alle attività, un passo alla volta.",
      "consiglio": "Ascoltare ciò che senti prima di decidere: proteggere le energie è un buon modo per dare misura alle giornate."
    }
  },
  "2027-08": {
    "Ariete": {
      "generale": "La pausa di agosto incontra il tuo slancio: semplificare senza impoverire può dare il tono discreto del mese.",
      "amore": "In agosto, il tema di respiro e semplicità si riflette anche nei legami: dire ciò che senti con rispetto resta una scelta preziosa.",
      "lavoro": "Negli impegni, scegliere una priorità alla volta aiuta a mantenere chiarezza senza irrigidirti nelle settimane di agosto.",
      "consiglio": "Mentre cerchi di semplificare senza impoverire, non perdere di vista la franchezza."
    },
    "Toro": {
      "generale": "Nel tema di respiro e semplicità che accompagna agosto, la calma concreta resta una bussola utile per orientare le scelte.",
      "amore": "Ascolto e misura accompagnano la calma concreta in agosto: offrire presenza costante può sciogliere piccole tensioni.",
      "lavoro": "Costruire passo dopo passo rende il percorso di agosto più sostenibile, soprattutto quando le richieste aumentano.",
      "consiglio": "Lascia che il tema di respiro e semplicità ti suggerisca una misura nuova: custodire regolarità senza rigidità."
    },
    "Gemelli": {
      "generale": "La tua curiosità trova in agosto un ritmo da ascoltare: una direzione per le idee aiuta a non disperdere le forze.",
      "amore": "Un legame si nutre di presenza: in agosto, ascoltare fino in fondo vale più di molte parole affrettate.",
      "lavoro": "In agosto, il tema di respiro e semplicità chiede anche organizzazione: mettere le idee in ordine può alleggerire le giornate.",
      "consiglio": "Un passo semplice, in agosto, può bastare: chiudere una cosa alla volta, con gentilezza verso te."
    },
    "Cancro": {
      "generale": "In agosto, il tema di respiro e semplicità invita a guardare le giornate con occhi nuovi, senza rinunciare alla capacità di accogliere.",
      "amore": "Nei legami, accogliere senza fretta può rendere il dialogo più sincero e leggero nelle settimane di agosto.",
      "lavoro": "In agosto, la tua efficacia cresce quando scegli di proteggere i tuoi tempi, un passo alla volta.",
      "consiglio": "Difendere un piccolo spazio di quiete: semplificare senza impoverire è un buon modo per dare misura alle giornate."
    },
    "Leone": {
      "generale": "In agosto, semplificare senza impoverire si accorda con la tua luce e rende le intenzioni più chiare.",
      "amore": "Incoraggiare con sincerità aiuta, durante agosto, a creare vicinanza senza forzare i tempi degli altri.",
      "lavoro": "La generosità diventa in agosto una risorsa pratica se riesci a dare continuità a ciò che conta.",
      "consiglio": "Custodisci un riconoscimento sincero e ricorda, in agosto, di riservare a te la stessa generosità che offri agli altri."
    },
    "Vergine": {
      "generale": "Il discernimento può guidare agosto quando un ordine senza rigidità resta al centro delle decisioni.",
      "amore": "In agosto, la qualità dei rapporti cresce quando riesci a notare i bisogni non detti, anche nelle giornate più piene.",
      "lavoro": "Tra scadenze e intenzioni di agosto, curare i dettagli essenziali aiuta a distinguere l'essenziale dal superfluo.",
      "consiglio": "Quando le giornate di agosto si affollano, torna a un ordine senza rigidità: lasciare spazio a una piccola imperfezione."
    },
    "Bilancia": {
      "generale": "La pausa di agosto incontra la tua armonia: semplificare senza impoverire può dare il tono discreto del mese.",
      "amore": "In agosto, il tema di respiro e semplicità si riflette anche nei legami: cercare parole che uniscono resta una scelta preziosa.",
      "lavoro": "Negli impegni, chiarire ruoli e aspettative aiuta a mantenere chiarezza senza irrigidirti nelle settimane di agosto.",
      "consiglio": "Mentre cerchi di semplificare senza impoverire, non perdere di vista il senso dell'equilibrio."
    },
    "Scorpione": {
      "generale": "Nel tema di respiro e semplicità che accompagna agosto, l'intensità resta una bussola utile per orientare le scelte.",
      "amore": "Ascolto e misura accompagnano l'intensità in agosto: coltivare coerenza e fiducia può sciogliere piccole tensioni.",
      "lavoro": "Concentrare le forze su una priorità rende il percorso di agosto più sostenibile, soprattutto quando le richieste aumentano.",
      "consiglio": "Lascia che il tema di respiro e semplicità ti suggerisca una misura nuova: lasciare andare ciò che non ha più radice nel presente."
    },
    "Sagittario": {
      "generale": "Il tuo entusiasmo trova in agosto un ritmo da ascoltare: un orizzonte largo aiuta a non disperdere le forze.",
      "amore": "Un legame si nutre di presenza: in agosto, condividere verità con il sorriso vale più di molte parole affrettate.",
      "lavoro": "In agosto, il tema di respiro e semplicità chiede anche organizzazione: unire visione e concretezza può alleggerire le giornate.",
      "consiglio": "Un passo semplice, in agosto, può bastare: guardare lontano restando presente nel passo quotidiano, con gentilezza verso te."
    },
    "Capricorno": {
      "generale": "In agosto, il tema di respiro e semplicità invita a guardare le giornate con occhi nuovi, senza rinunciare alla perseveranza.",
      "amore": "Nei legami, mostrare presenza con discrezione può rendere il dialogo più sincero e leggero nelle settimane di agosto.",
      "lavoro": "In agosto, la tua efficacia cresce quando scegli di definire tappe realistiche, un passo alla volta.",
      "consiglio": "Concederti pause vere senza sensi di colpa: semplificare senza impoverire è un buon modo per dare misura alle giornate."
    },
    "Acquario": {
      "generale": "In agosto, semplificare senza impoverire si accorda con la tua originalità e rende le intenzioni più chiare.",
      "amore": "Lasciare libertà senza allontanarti aiuta, durante agosto, a creare vicinanza senza forzare i tempi degli altri.",
      "lavoro": "La visione diventa in agosto una risorsa pratica se riesci a sperimentare un metodo nuovo.",
      "consiglio": "Custodisci libertà di pensiero e ricorda, in agosto, di difendere la tua visione senza chiuderti al confronto."
    },
    "Pesci": {
      "generale": "L'empatia può guidare agosto quando un confine gentile resta al centro delle decisioni.",
      "amore": "In agosto, la qualità dei rapporti cresce quando riesci a comprendere senza giudicare, anche nelle giornate più piene.",
      "lavoro": "Tra scadenze e intenzioni di agosto, dare un ritmo gentile alle attività aiuta a distinguere l'essenziale dal superfluo.",
      "consiglio": "Quando le giornate di agosto si affollano, torna a un confine gentile: ascoltare ciò che senti prima di decidere."
    }
  },
  "2027-09": {
    "Ariete": {
      "generale": "Il tuo slancio trova in settembre un ritmo da ascoltare: chiarezza nelle scelte aiuta a non disperdere le forze.",
      "amore": "Un legame si nutre di presenza: in settembre, dire ciò che senti con rispetto vale più di molte parole affrettate.",
      "lavoro": "In settembre, il tema di ordine e nuovi ritmi chiede anche organizzazione: scegliere una priorità alla volta può alleggerire le giornate.",
      "consiglio": "Un passo semplice, in settembre, può bastare: scegliere una direzione e seguirla con calma, con gentilezza verso te."
    },
    "Toro": {
      "generale": "In settembre, il tema di ordine e nuovi ritmi invita a guardare le giornate con occhi nuovi, senza rinunciare alla calma concreta.",
      "amore": "Nei legami, offrire presenza costante può rendere il dialogo più sincero e leggero nelle settimane di settembre.",
      "lavoro": "In settembre, la tua efficacia cresce quando scegli di costruire passo dopo passo, un passo alla volta.",
      "consiglio": "Custodire regolarità senza rigidità: ritrovare un ritmo sostenibile è un buon modo per dare misura alle giornate."
    },
    "Gemelli": {
      "generale": "In settembre, ritrovare un ritmo sostenibile si accorda con la tua curiosità e rende le intenzioni più chiare.",
      "amore": "Ascoltare fino in fondo aiuta, durante settembre, a creare vicinanza senza forzare i tempi degli altri.",
      "lavoro": "La parola viva diventa in settembre una risorsa pratica se riesci a mettere le idee in ordine.",
      "consiglio": "Custodisci una direzione per le idee e ricorda, in settembre, di chiudere una cosa alla volta."
    },
    "Cancro": {
      "generale": "La capacità di accogliere può guidare settembre quando un luogo protetto resta al centro delle decisioni.",
      "amore": "In settembre, la qualità dei rapporti cresce quando riesci ad accogliere senza fretta, anche nelle giornate più piene.",
      "lavoro": "Tra scadenze e intenzioni di settembre, proteggere i tuoi tempi aiuta a distinguere l'essenziale dal superfluo.",
      "consiglio": "Quando le giornate di settembre si affollano, torna a un luogo protetto: difendere un piccolo spazio di quiete."
    },
    "Leone": {
      "generale": "La ripresa di settembre incontra la tua luce: ritrovare un ritmo sostenibile può dare il tono discreto del mese.",
      "amore": "In settembre, il tema di ordine e nuovi ritmi si riflette anche nei legami: incoraggiare con sincerità resta una scelta preziosa.",
      "lavoro": "Negli impegni, dare continuità a ciò che conta aiuta a mantenere chiarezza senza irrigidirti nelle settimane di settembre.",
      "consiglio": "Mentre cerchi di ritrovare un ritmo sostenibile, non perdere di vista la generosità."
    },
    "Vergine": {
      "generale": "Nel tema di ordine e nuovi ritmi che accompagna settembre, il discernimento resta una bussola utile per orientare le scelte.",
      "amore": "Ascolto e misura accompagnano il discernimento in settembre: notare i bisogni non detti può sciogliere piccole tensioni.",
      "lavoro": "Curare i dettagli essenziali rende il percorso di settembre più sostenibile, soprattutto quando le richieste aumentano.",
      "consiglio": "Lascia che il tema di ordine e nuovi ritmi ti suggerisca una misura nuova: lasciare spazio a una piccola imperfezione."
    },
    "Bilancia": {
      "generale": "La tua armonia trova in settembre un ritmo da ascoltare: un equilibrio nelle scelte aiuta a non disperdere le forze.",
      "amore": "Un legame si nutre di presenza: in settembre, cercare parole che uniscono vale più di molte parole affrettate.",
      "lavoro": "In settembre, il tema di ordine e nuovi ritmi chiede anche organizzazione: chiarire ruoli e aspettative può alleggerire le giornate.",
      "consiglio": "Un passo semplice, in settembre, può bastare: ascoltare la tua voce prima di accontentare tutti, con gentilezza verso te."
    },
    "Scorpione": {
      "generale": "In settembre, il tema di ordine e nuovi ritmi invita a guardare le giornate con occhi nuovi, senza rinunciare all'intensità.",
      "amore": "Nei legami, coltivare coerenza e fiducia può rendere il dialogo più sincero e leggero nelle settimane di settembre.",
      "lavoro": "In settembre, la tua efficacia cresce quando scegli di concentrare le forze su una priorità, un passo alla volta.",
      "consiglio": "Lasciare andare ciò che non ha più radice nel presente: ritrovare un ritmo sostenibile è un buon modo per dare misura alle giornate."
    },
    "Sagittario": {
      "generale": "In settembre, ritrovare un ritmo sostenibile si accorda con il tuo entusiasmo e rende le intenzioni più chiare.",
      "amore": "Condividere verità con il sorriso aiuta, durante settembre, a creare vicinanza senza forzare i tempi degli altri.",
      "lavoro": "Lo sguardo lontano diventa in settembre una risorsa pratica se riesci ad unire visione e concretezza.",
      "consiglio": "Custodisci un orizzonte largo e ricorda, in settembre, di guardare lontano restando presente nel passo quotidiano."
    },
    "Capricorno": {
      "generale": "La perseveranza può guidare settembre quando una tappa realistica resta al centro delle decisioni.",
      "amore": "In settembre, la qualità dei rapporti cresce quando riesci a mostrare presenza con discrezione, anche nelle giornate più piene.",
      "lavoro": "Tra scadenze e intenzioni di settembre, definire tappe realistiche aiuta a distinguere l'essenziale dal superfluo.",
      "consiglio": "Quando le giornate di settembre si affollano, torna a una tappa realistica: concederti pause vere senza sensi di colpa."
    },
    "Acquario": {
      "generale": "La ripresa di settembre incontra la tua originalità: ritrovare un ritmo sostenibile può dare il tono discreto del mese.",
      "amore": "In settembre, il tema di ordine e nuovi ritmi si riflette anche nei legami: lasciare libertà senza allontanarti resta una scelta preziosa.",
      "lavoro": "Negli impegni, sperimentare un metodo nuovo aiuta a mantenere chiarezza senza irrigidirti nelle settimane di settembre.",
      "consiglio": "Mentre cerchi di ritrovare un ritmo sostenibile, non perdere di vista la visione."
    },
    "Pesci": {
      "generale": "Nel tema di ordine e nuovi ritmi che accompagna settembre, l'empatia resta una bussola utile per orientare le scelte.",
      "amore": "Ascolto e misura accompagnano l'empatia in settembre: comprendere senza giudicare può sciogliere piccole tensioni.",
      "lavoro": "Dare un ritmo gentile alle attività rende il percorso di settembre più sostenibile, soprattutto quando le richieste aumentano.",
      "consiglio": "Lascia che il tema di ordine e nuovi ritmi ti suggerisca una misura nuova: ascoltare ciò che senti prima di decidere."
    }
  },
  "2027-10": {
    "Ariete": {
      "generale": "In ottobre, riconoscere ciò che hai raccolto si accorda con il tuo slancio e rende le intenzioni più chiare.",
      "amore": "Dire ciò che senti con rispetto aiuta, durante ottobre, a creare vicinanza senza forzare i tempi degli altri.",
      "lavoro": "La franchezza diventa in ottobre una risorsa pratica se riesci a scegliere una priorità alla volta.",
      "consiglio": "Custodisci chiarezza nelle scelte e ricorda, in ottobre, di scegliere una direzione e seguirla con calma."
    },
    "Toro": {
      "generale": "La calma concreta può guidare ottobre quando un tempo disteso resta al centro delle decisioni.",
      "amore": "In ottobre, la qualità dei rapporti cresce quando riesci ad offrire presenza costante, anche nelle giornate più piene.",
      "lavoro": "Tra scadenze e intenzioni di ottobre, costruire passo dopo passo aiuta a distinguere l'essenziale dal superfluo.",
      "consiglio": "Quando le giornate di ottobre si affollano, torna a un tempo disteso: custodire regolarità senza rigidità."
    },
    "Gemelli": {
      "generale": "I colori di ottobre incontra la tua curiosità: riconoscere ciò che hai raccolto può dare il tono discreto del mese.",
      "amore": "In ottobre, il tema di raccolto ed equilibrio si riflette anche nei legami: ascoltare fino in fondo resta una scelta preziosa.",
      "lavoro": "Negli impegni, mettere le idee in ordine aiuta a mantenere chiarezza senza irrigidirti nelle settimane di ottobre.",
      "consiglio": "Mentre cerchi di riconoscere ciò che hai raccolto, non perdere di vista la parola viva."
    },
    "Cancro": {
      "generale": "Nel tema di raccolto ed equilibrio che accompagna ottobre, la capacità di accogliere resta una bussola utile per orientare le scelte.",
      "amore": "Ascolto e misura accompagnano la capacità di accogliere in ottobre: accogliere senza fretta può sciogliere piccole tensioni.",
      "lavoro": "Proteggere i tuoi tempi rende il percorso di ottobre più sostenibile, soprattutto quando le richieste aumentano.",
      "consiglio": "Lascia che il tema di raccolto ed equilibrio ti suggerisca una misura nuova: difendere un piccolo spazio di quiete."
    },
    "Leone": {
      "generale": "La tua luce trova in ottobre un ritmo da ascoltare: un riconoscimento sincero aiuta a non disperdere le forze.",
      "amore": "Un legame si nutre di presenza: in ottobre, incoraggiare con sincerità vale più di molte parole affrettate.",
      "lavoro": "In ottobre, il tema di raccolto ed equilibrio chiede anche organizzazione: dare continuità a ciò che conta può alleggerire le giornate.",
      "consiglio": "Un passo semplice, in ottobre, può bastare: riservare a te la stessa generosità che offri agli altri, con gentilezza verso te."
    },
    "Vergine": {
      "generale": "In ottobre, il tema di raccolto ed equilibrio invita a guardare le giornate con occhi nuovi, senza rinunciare al discernimento.",
      "amore": "Nei legami, notare i bisogni non detti può rendere il dialogo più sincero e leggero nelle settimane di ottobre.",
      "lavoro": "In ottobre, la tua efficacia cresce quando scegli di curare i dettagli essenziali, un passo alla volta.",
      "consiglio": "Lasciare spazio a una piccola imperfezione: riconoscere ciò che hai raccolto è un buon modo per dare misura alle giornate."
    },
    "Bilancia": {
      "generale": "In ottobre, riconoscere ciò che hai raccolto si accorda con la tua armonia e rende le intenzioni più chiare.",
      "amore": "Cercare parole che uniscono aiuta, durante ottobre, a creare vicinanza senza forzare i tempi degli altri.",
      "lavoro": "Il senso dell'equilibrio diventa in ottobre una risorsa pratica se riesci a chiarire ruoli e aspettative.",
      "consiglio": "Custodisci un equilibrio nelle scelte e ricorda, in ottobre, di ascoltare la tua voce prima di accontentare tutti."
    },
    "Scorpione": {
      "generale": "L'intensità può guidare ottobre quando verità e coerenza resta al centro delle decisioni.",
      "amore": "In ottobre, la qualità dei rapporti cresce quando riesci a coltivare coerenza e fiducia, anche nelle giornate più piene.",
      "lavoro": "Tra scadenze e intenzioni di ottobre, concentrare le forze su una priorità aiuta a distinguere l'essenziale dal superfluo.",
      "consiglio": "Quando le giornate di ottobre si affollano, torna a verità e coerenza: lasciare andare ciò che non ha più radice nel presente."
    },
    "Sagittario": {
      "generale": "I colori di ottobre incontra il tuo entusiasmo: riconoscere ciò che hai raccolto può dare il tono discreto del mese.",
      "amore": "In ottobre, il tema di raccolto ed equilibrio si riflette anche nei legami: condividere verità con il sorriso resta una scelta preziosa.",
      "lavoro": "Negli impegni, unire visione e concretezza aiuta a mantenere chiarezza senza irrigidirti nelle settimane di ottobre.",
      "consiglio": "Mentre cerchi di riconoscere ciò che hai raccolto, non perdere di vista lo sguardo lontano."
    },
    "Capricorno": {
      "generale": "Nel tema di raccolto ed equilibrio che accompagna ottobre, la perseveranza resta una bussola utile per orientare le scelte.",
      "amore": "Ascolto e misura accompagnano la perseveranza in ottobre: mostrare presenza con discrezione può sciogliere piccole tensioni.",
      "lavoro": "Definire tappe realistiche rende il percorso di ottobre più sostenibile, soprattutto quando le richieste aumentano.",
      "consiglio": "Lascia che il tema di raccolto ed equilibrio ti suggerisca una misura nuova: concederti pause vere senza sensi di colpa."
    },
    "Acquario": {
      "generale": "La tua originalità trova in ottobre un ritmo da ascoltare: libertà di pensiero aiuta a non disperdere le forze.",
      "amore": "Un legame si nutre di presenza: in ottobre, lasciare libertà senza allontanarti vale più di molte parole affrettate.",
      "lavoro": "In ottobre, il tema di raccolto ed equilibrio chiede anche organizzazione: sperimentare un metodo nuovo può alleggerire le giornate.",
      "consiglio": "Un passo semplice, in ottobre, può bastare: difendere la tua visione senza chiuderti al confronto, con gentilezza verso te."
    },
    "Pesci": {
      "generale": "In ottobre, il tema di raccolto ed equilibrio invita a guardare le giornate con occhi nuovi, senza rinunciare all'empatia.",
      "amore": "Nei legami, comprendere senza giudicare può rendere il dialogo più sincero e leggero nelle settimane di ottobre.",
      "lavoro": "In ottobre, la tua efficacia cresce quando scegli di dare un ritmo gentile alle attività, un passo alla volta.",
      "consiglio": "Ascoltare ciò che senti prima di decidere: riconoscere ciò che hai raccolto è un buon modo per dare misura alle giornate."
    }
  },
  "2027-11": {
    "Ariete": {
      "generale": "L'interiorità di novembre incontra il tuo slancio: ascoltare ciò che emerge in silenzio può dare il tono discreto del mese.",
      "amore": "In novembre, il tema di memoria ed essenzialità si riflette anche nei legami: dire ciò che senti con rispetto resta una scelta preziosa.",
      "lavoro": "Negli impegni, scegliere una priorità alla volta aiuta a mantenere chiarezza senza irrigidirti nelle settimane di novembre.",
      "consiglio": "Mentre cerchi di ascoltare ciò che emerge in silenzio, non perdere di vista la franchezza."
    },
    "Toro": {
      "generale": "Nel tema di memoria ed essenzialità che accompagna novembre, la calma concreta resta una bussola utile per orientare le scelte.",
      "amore": "Ascolto e misura accompagnano la calma concreta in novembre: offrire presenza costante può sciogliere piccole tensioni.",
      "lavoro": "Costruire passo dopo passo rende il percorso di novembre più sostenibile, soprattutto quando le richieste aumentano.",
      "consiglio": "Lascia che il tema di memoria ed essenzialità ti suggerisca una misura nuova: custodire regolarità senza rigidità."
    },
    "Gemelli": {
      "generale": "La tua curiosità trova in novembre un ritmo da ascoltare: una direzione per le idee aiuta a non disperdere le forze.",
      "amore": "Un legame si nutre di presenza: in novembre, ascoltare fino in fondo vale più di molte parole affrettate.",
      "lavoro": "In novembre, il tema di memoria ed essenzialità chiede anche organizzazione: mettere le idee in ordine può alleggerire le giornate.",
      "consiglio": "Un passo semplice, in novembre, può bastare: chiudere una cosa alla volta, con gentilezza verso te."
    },
    "Cancro": {
      "generale": "In novembre, il tema di memoria ed essenzialità invita a guardare le giornate con occhi nuovi, senza rinunciare alla capacità di accogliere.",
      "amore": "Nei legami, accogliere senza fretta può rendere il dialogo più sincero e leggero nelle settimane di novembre.",
      "lavoro": "In novembre, la tua efficacia cresce quando scegli di proteggere i tuoi tempi, un passo alla volta.",
      "consiglio": "Difendere un piccolo spazio di quiete: ascoltare ciò che emerge in silenzio è un buon modo per dare misura alle giornate."
    },
    "Leone": {
      "generale": "In novembre, ascoltare ciò che emerge in silenzio si accorda con la tua luce e rende le intenzioni più chiare.",
      "amore": "Incoraggiare con sincerità aiuta, durante novembre, a creare vicinanza senza forzare i tempi degli altri.",
      "lavoro": "La generosità diventa in novembre una risorsa pratica se riesci a dare continuità a ciò che conta.",
      "consiglio": "Custodisci un riconoscimento sincero e ricorda, in novembre, di riservare a te la stessa generosità che offri agli altri."
    },
    "Vergine": {
      "generale": "Il discernimento può guidare novembre quando un ordine senza rigidità resta al centro delle decisioni.",
      "amore": "In novembre, la qualità dei rapporti cresce quando riesci a notare i bisogni non detti, anche nelle giornate più piene.",
      "lavoro": "Tra scadenze e intenzioni di novembre, curare i dettagli essenziali aiuta a distinguere l'essenziale dal superfluo.",
      "consiglio": "Quando le giornate di novembre si affollano, torna a un ordine senza rigidità: lasciare spazio a una piccola imperfezione."
    },
    "Bilancia": {
      "generale": "L'interiorità di novembre incontra la tua armonia: ascoltare ciò che emerge in silenzio può dare il tono discreto del mese.",
      "amore": "In novembre, il tema di memoria ed essenzialità si riflette anche nei legami: cercare parole che uniscono resta una scelta preziosa.",
      "lavoro": "Negli impegni, chiarire ruoli e aspettative aiuta a mantenere chiarezza senza irrigidirti nelle settimane di novembre.",
      "consiglio": "Mentre cerchi di ascoltare ciò che emerge in silenzio, non perdere di vista il senso dell'equilibrio."
    },
    "Scorpione": {
      "generale": "Nel tema di memoria ed essenzialità che accompagna novembre, l'intensità resta una bussola utile per orientare le scelte.",
      "amore": "Ascolto e misura accompagnano l'intensità in novembre: coltivare coerenza e fiducia può sciogliere piccole tensioni.",
      "lavoro": "Concentrare le forze su una priorità rende il percorso di novembre più sostenibile, soprattutto quando le richieste aumentano.",
      "consiglio": "Lascia che il tema di memoria ed essenzialità ti suggerisca una misura nuova: lasciare andare ciò che non ha più radice nel presente."
    },
    "Sagittario": {
      "generale": "Il tuo entusiasmo trova in novembre un ritmo da ascoltare: un orizzonte largo aiuta a non disperdere le forze.",
      "amore": "Un legame si nutre di presenza: in novembre, condividere verità con il sorriso vale più di molte parole affrettate.",
      "lavoro": "In novembre, il tema di memoria ed essenzialità chiede anche organizzazione: unire visione e concretezza può alleggerire le giornate.",
      "consiglio": "Un passo semplice, in novembre, può bastare: guardare lontano restando presente nel passo quotidiano, con gentilezza verso te."
    },
    "Capricorno": {
      "generale": "In novembre, il tema di memoria ed essenzialità invita a guardare le giornate con occhi nuovi, senza rinunciare alla perseveranza.",
      "amore": "Nei legami, mostrare presenza con discrezione può rendere il dialogo più sincero e leggero nelle settimane di novembre.",
      "lavoro": "In novembre, la tua efficacia cresce quando scegli di definire tappe realistiche, un passo alla volta.",
      "consiglio": "Concederti pause vere senza sensi di colpa: ascoltare ciò che emerge in silenzio è un buon modo per dare misura alle giornate."
    },
    "Acquario": {
      "generale": "In novembre, ascoltare ciò che emerge in silenzio si accorda con la tua originalità e rende le intenzioni più chiare.",
      "amore": "Lasciare libertà senza allontanarti aiuta, durante novembre, a creare vicinanza senza forzare i tempi degli altri.",
      "lavoro": "La visione diventa in novembre una risorsa pratica se riesci a sperimentare un metodo nuovo.",
      "consiglio": "Custodisci libertà di pensiero e ricorda, in novembre, di difendere la tua visione senza chiuderti al confronto."
    },
    "Pesci": {
      "generale": "L'empatia può guidare novembre quando un confine gentile resta al centro delle decisioni.",
      "amore": "In novembre, la qualità dei rapporti cresce quando riesci a comprendere senza giudicare, anche nelle giornate più piene.",
      "lavoro": "Tra scadenze e intenzioni di novembre, dare un ritmo gentile alle attività aiuta a distinguere l'essenziale dal superfluo.",
      "consiglio": "Quando le giornate di novembre si affollano, torna a un confine gentile: ascoltare ciò che senti prima di decidere."
    }
  },
  "2027-12": {
    "Ariete": {
      "generale": "Il tuo slancio trova in dicembre un ritmo da ascoltare: chiarezza nelle scelte aiuta a non disperdere le forze.",
      "amore": "Un legame si nutre di presenza: in dicembre, dire ciò che senti con rispetto vale più di molte parole affrettate.",
      "lavoro": "In dicembre, il tema di gratitudine e chiusura chiede anche organizzazione: scegliere una priorità alla volta può alleggerire le giornate.",
      "consiglio": "Un passo semplice, in dicembre, può bastare: scegliere una direzione e seguirla con calma, con gentilezza verso te."
    },
    "Toro": {
      "generale": "In dicembre, il tema di gratitudine e chiusura invita a guardare le giornate con occhi nuovi, senza rinunciare alla calma concreta.",
      "amore": "Nei legami, offrire presenza costante può rendere il dialogo più sincero e leggero nelle settimane di dicembre.",
      "lavoro": "In dicembre, la tua efficacia cresce quando scegli di costruire passo dopo passo, un passo alla volta.",
      "consiglio": "Custodire regolarità senza rigidità: chiudere con gratitudine e chiarezza è un buon modo per dare misura alle giornate."
    },
    "Gemelli": {
      "generale": "In dicembre, chiudere con gratitudine e chiarezza si accorda con la tua curiosità e rende le intenzioni più chiare.",
      "amore": "Ascoltare fino in fondo aiuta, durante dicembre, a creare vicinanza senza forzare i tempi degli altri.",
      "lavoro": "La parola viva diventa in dicembre una risorsa pratica se riesci a mettere le idee in ordine.",
      "consiglio": "Custodisci una direzione per le idee e ricorda, in dicembre, di chiudere una cosa alla volta."
    },
    "Cancro": {
      "generale": "La capacità di accogliere può guidare dicembre quando un luogo protetto resta al centro delle decisioni.",
      "amore": "In dicembre, la qualità dei rapporti cresce quando riesci ad accogliere senza fretta, anche nelle giornate più piene.",
      "lavoro": "Tra scadenze e intenzioni di dicembre, proteggere i tuoi tempi aiuta a distinguere l'essenziale dal superfluo.",
      "consiglio": "Quando le giornate di dicembre si affollano, torna a un luogo protetto: difendere un piccolo spazio di quiete."
    },
    "Leone": {
      "generale": "La luce di dicembre incontra la tua luce: chiudere con gratitudine e chiarezza può dare il tono discreto del mese.",
      "amore": "In dicembre, il tema di gratitudine e chiusura si riflette anche nei legami: incoraggiare con sincerità resta una scelta preziosa.",
      "lavoro": "Negli impegni, dare continuità a ciò che conta aiuta a mantenere chiarezza senza irrigidirti nelle settimane di dicembre.",
      "consiglio": "Mentre cerchi di chiudere con gratitudine e chiarezza, non perdere di vista la generosità."
    },
    "Vergine": {
      "generale": "Nel tema di gratitudine e chiusura che accompagna dicembre, il discernimento resta una bussola utile per orientare le scelte.",
      "amore": "Ascolto e misura accompagnano il discernimento in dicembre: notare i bisogni non detti può sciogliere piccole tensioni.",
      "lavoro": "Curare i dettagli essenziali rende il percorso di dicembre più sostenibile, soprattutto quando le richieste aumentano.",
      "consiglio": "Lascia che il tema di gratitudine e chiusura ti suggerisca una misura nuova: lasciare spazio a una piccola imperfezione."
    },
    "Bilancia": {
      "generale": "La tua armonia trova in dicembre un ritmo da ascoltare: un equilibrio nelle scelte aiuta a non disperdere le forze.",
      "amore": "Un legame si nutre di presenza: in dicembre, cercare parole che uniscono vale più di molte parole affrettate.",
      "lavoro": "In dicembre, il tema di gratitudine e chiusura chiede anche organizzazione: chiarire ruoli e aspettative può alleggerire le giornate.",
      "consiglio": "Un passo semplice, in dicembre, può bastare: ascoltare la tua voce prima di accontentare tutti, con gentilezza verso te."
    },
    "Scorpione": {
      "generale": "In dicembre, il tema di gratitudine e chiusura invita a guardare le giornate con occhi nuovi, senza rinunciare all'intensità.",
      "amore": "Nei legami, coltivare coerenza e fiducia può rendere il dialogo più sincero e leggero nelle settimane di dicembre.",
      "lavoro": "In dicembre, la tua efficacia cresce quando scegli di concentrare le forze su una priorità, un passo alla volta.",
      "consiglio": "Lasciare andare ciò che non ha più radice nel presente: chiudere con gratitudine e chiarezza è un buon modo per dare misura alle giornate."
    },
    "Sagittario": {
      "generale": "In dicembre, chiudere con gratitudine e chiarezza si accorda con il tuo entusiasmo e rende le intenzioni più chiare.",
      "amore": "Condividere verità con il sorriso aiuta, durante dicembre, a creare vicinanza senza forzare i tempi degli altri.",
      "lavoro": "Lo sguardo lontano diventa in dicembre una risorsa pratica se riesci ad unire visione e concretezza.",
      "consiglio": "Custodisci un orizzonte largo e ricorda, in dicembre, di guardare lontano restando presente nel passo quotidiano."
    },
    "Capricorno": {
      "generale": "La perseveranza può guidare dicembre quando una tappa realistica resta al centro delle decisioni.",
      "amore": "In dicembre, la qualità dei rapporti cresce quando riesci a mostrare presenza con discrezione, anche nelle giornate più piene.",
      "lavoro": "Tra scadenze e intenzioni di dicembre, definire tappe realistiche aiuta a distinguere l'essenziale dal superfluo.",
      "consiglio": "Quando le giornate di dicembre si affollano, torna a una tappa realistica: concederti pause vere senza sensi di colpa."
    },
    "Acquario": {
      "generale": "La luce di dicembre incontra la tua originalità: chiudere con gratitudine e chiarezza può dare il tono discreto del mese.",
      "amore": "In dicembre, il tema di gratitudine e chiusura si riflette anche nei legami: lasciare libertà senza allontanarti resta una scelta preziosa.",
      "lavoro": "Negli impegni, sperimentare un metodo nuovo aiuta a mantenere chiarezza senza irrigidirti nelle settimane di dicembre.",
      "consiglio": "Mentre cerchi di chiudere con gratitudine e chiarezza, non perdere di vista la visione."
    },
    "Pesci": {
      "generale": "Nel tema di gratitudine e chiusura che accompagna dicembre, l'empatia resta una bussola utile per orientare le scelte.",
      "amore": "Ascolto e misura accompagnano l'empatia in dicembre: comprendere senza giudicare può sciogliere piccole tensioni.",
      "lavoro": "Dare un ritmo gentile alle attività rende il percorso di dicembre più sostenibile, soprattutto quando le richieste aumentano.",
      "consiglio": "Lascia che il tema di gratitudine e chiusura ti suggerisca una misura nuova: ascoltare ciò che senti prima di decidere."
    }
  }
};
