/* =====================================================================
   SCHEDE DEI PENSATORI
   Un'unica fonte per tutti i moduli. Per aggiungere una persona basta una voce
   in PEOPLE; nel testo dei moduli il nome diventa cliccabile così:
     <button class="p" data-p="benjamin">Walter Benjamin</button>
   Nel modulo 1 i titoli delle tavole (h3) vengono collegati da soli se coincidono con "nome".
   Ogni voce ha un blocco "it"; per tradurre si aggiunge un blocco "en" con gli stessi campi.
   moduli: i file dei moduli in cui la persona compare (per l'indice).
   ===================================================================== */
const PEOPLE = {
/* ---------- Modulo 1 · Dall'I Ching ai LLM ---------- */
llull:{nome:"Ramon Llull", date:"Maiorca, c. 1232 · 1316", moduli:["01-storia"], it:{
  ruolo:"Filosofo, teologo e missionario catalano",
  bio:"Cortigiano a Maiorca, a circa trent'anni abbandona la vita mondana dopo una serie di visioni e dedica il resto dell'esistenza alla conversione di musulmani ed ebrei. Studia l'arabo, scrive in catalano, latino e arabo, e viaggia a lungo nel Mediterraneo.",
  idee:"La sua <em>Ars</em> parte da un piccolo numero di principi (gli attributi divini, indicati con lettere) e li combina in modo sistematico con figure e dischi rotanti, così che ogni combinazione diventi una proposizione da discutere. L'idea che il ragionamento si possa ridurre a combinazione regolata di simboli passa attraverso di lui fino a Leibniz.",
  opere:["Ars magna (Ars generalis ultima), 1305–1308","Libro del gentile e dei tre savi, c. 1274"]}},
kircher:{nome:"Athanasius Kircher", date:"Geisa, 1602 · Roma, 1680", moduli:["01-storia"], it:{
  ruolo:"Gesuita, erudito enciclopedico",
  bio:"Professore al Collegio Romano, si occupa di quasi tutto, dai geroglifici egizi alla geologia, dal magnetismo alla musica, e raccoglie un celebre museo di curiosità. Molte sue teorie si sono rivelate infondate, ma la sua opera è un repertorio dell'immaginazione barocca.",
  idee:"Nella <em>Musurgia universalis</em> propone strumenti combinatori che permettono di comporre musica seguendo tabelle e regole, senza competenze musicali. Vi si trova l'intuizione che una parte del lavoro creativo possa essere delegata a una procedura.",
  opere:["Musurgia universalis, 1650","Oedipus Aegyptiacus, 1652–1654","Ars magna sciendi, 1669"]}},
hobbes:{nome:"Thomas Hobbes", date:"Westport, 1588 · Hardwick Hall, 1679", moduli:["01-storia"], it:{
  ruolo:"Filosofo inglese",
  bio:"Precettore della famiglia Cavendish, attraversa la guerra civile inglese e passa un decennio in esilio a Parigi. È noto soprattutto per la teoria politica del <em>Leviatano</em>, lo Stato sovrano che pone fine alla guerra di tutti contro tutti.",
  idee:"Hobbes descrive il pensiero in termini meccanici e afferma che ragionare equivale a calcolare, cioè a sommare e sottrarre nomi e concetti. È una delle formulazioni moderne più nette dell'idea che il pensiero sia computazione.",
  opere:["Leviatano, 1651","De corpore, 1655"]}},
leibniz:{nome:"Gottfried Wilhelm Leibniz", date:"Lipsia, 1646 · Hannover, 1716", moduli:["01-storia"], it:{
  ruolo:"Filosofo, matematico, diplomatico",
  bio:"Bibliotecario e consigliere della casa di Hannover, inventa il calcolo infinitesimale indipendentemente da Newton e costruisce una calcolatrice meccanica capace di moltiplicare. Corrisponde con mezza Europa, compresi i gesuiti in Cina.",
  idee:"Sogna una <em>characteristica universalis</em>, una lingua di simboli in cui ogni concetto abbia un segno, e un <em>calculus ratiocinator</em> per risolvere le dispute calcolando. Descrive l'aritmetica binaria e nel 1703 nota che gli esagrammi dell'I Ching, nell'ordine attribuito a Fu Xi, contano da 0 a 63.",
  opere:["Dissertatio de arte combinatoria, 1666","Explication de l'arithmétique binaire, 1703","Monadologia, 1714"]}},
swift:{nome:"Jonathan Swift", date:"Dublino, 1667 · 1745", moduli:["01-storia"], it:{
  ruolo:"Scrittore satirico irlandese",
  bio:"Decano della cattedrale di San Patrizio a Dublino, pamphlettista politico e autore di alcune delle satire più feroci della letteratura inglese.",
  idee:"Nei <em>Viaggi di Gulliver</em> l'Accademia di Lagado possiede una macchina che, girando manovelle, combina a caso parole su tavolette per produrre libri di filosofia e di scienza senza alcuno studio. È una parodia delle arti combinatorie e, a posteriori, una caricatura sorprendentemente precisa della generazione automatica di testo.",
  opere:["I viaggi di Gulliver, 1726","Una modesta proposta, 1729"]}},
jacquard:{nome:"Joseph-Marie Jacquard", date:"Lione, 1752 · Oullins, 1834", moduli:["01-storia"], it:{
  ruolo:"Tessitore e inventore francese",
  bio:"Figlio di tessitori lionesi, perfeziona idee di predecessori come Basile Bouchon e Jacques de Vaucanson e presenta all'inizio dell'Ottocento il telaio che porta il suo nome, accolto con ostilità da molti tessitori che temevano di perdere il lavoro.",
  idee:"Il telaio legge una catena di schede perforate; ogni foro decide quali fili sollevare, e il disegno del tessuto diventa un programma separato dalla macchina. Babbage prenderà a modello le schede per la sua macchina analitica.",
  opere:["Telaio Jacquard, 1804"]}},
lovelace:{nome:"Ada Lovelace", date:"Londra, 1815 · 1852", moduli:["01-storia"], it:{
  ruolo:"Matematica e scrittrice inglese",
  bio:"Figlia del poeta Byron e di Annabella Milbanke, viene educata alla matematica fin da piccola. Amica e collaboratrice di Charles Babbage, traduce un articolo di Luigi Menabrea sulla macchina analitica e lo correda di note più lunghe del testo.",
  idee:"Nelle note intuisce che la macchina potrebbe manipolare qualunque simbolo, anche note musicali, e non soltanto numeri, e descrive un procedimento per calcolare i numeri di Bernoulli, spesso considerato il primo programma. Sostiene però che la macchina non può originare nulla e fa solo ciò che le ordiniamo; Turing discuterà questa obiezione nel 1950.",
  opere:["Note alla traduzione dello scritto di Menabrea sulla macchina analitica, 1843"]}},
boole:{nome:"George Boole", date:"Lincoln, 1815 · Ballintemple, 1864", moduli:["01-storia"], it:{
  ruolo:"Matematico e logico inglese",
  bio:"Autodidatta, figlio di un calzolaio, diventa professore di matematica al Queen's College di Cork senza aver mai frequentato l'università.",
  idee:"Tratta la logica come un'algebra in cui le variabili assumono i valori 1 e 0, vero e falso, e le operazioni corrispondono a congiunzione, disgiunzione e negazione. Quasi un secolo dopo Shannon mostrerà che la stessa algebra descrive i circuiti a relè, e da lì i circuiti dei computer.",
  opere:["The Mathematical Analysis of Logic, 1847","An Investigation of the Laws of Thought, 1854"]}},
turing:{nome:"Alan Turing", date:"Londra, 1912 · Wilmslow, 1954", moduli:["01-storia"], it:{
  ruolo:"Matematico e logico inglese",
  bio:"Durante la Seconda guerra mondiale lavora a Bletchley Park alla decifrazione dei codici tedeschi, poi al progetto dei primi calcolatori elettronici britannici. Condannato nel 1952 per omosessualità, muore due anni dopo; il governo britannico si è scusato pubblicamente nel 2009.",
  idee:"Nel 1936 definisce una macchina astratta, un nastro e una testina che legge e scrive simboli secondo regole, che diventa il modello teorico di ogni computer. Nel 1950 sostituisce la domanda «le macchine possono pensare?» con un gioco dell'imitazione, oggi chiamato test di Turing.",
  opere:["On Computable Numbers, 1936","Computing Machinery and Intelligence, 1950"]}},
shannon:{nome:"Claude Shannon", date:"Petoskey, 1916 · Medford, 2001", moduli:["01-storia"], it:{
  ruolo:"Matematico e ingegnere statunitense",
  bio:"Lavora ai Bell Labs e poi al MIT; costruisce anche macchine giocose, come un topo meccanico capace di imparare un labirinto.",
  idee:"Nella tesi del 1937 applica l'algebra di Boole ai circuiti elettrici. Nel 1948 fonda la teoria dell'informazione, misura l'informazione in bit e mostra come generare testo che imita l'inglese scegliendo ogni parola in base alla frequenza con cui segue la precedente, un antenato remoto dei modelli linguistici.",
  opere:["A Symbolic Analysis of Relay and Switching Circuits, 1938","A Mathematical Theory of Communication, 1948"]}},

/* ---------- Modulo 2 · Immagini dalle parole ---------- */
searle:{nome:"John Searle", date:"Denver, 1932 · 2025", moduli:["02-immagini"], it:{
  ruolo:"Filosofo statunitense",
  bio:"Professore a Berkeley per oltre mezzo secolo, si occupa di filosofia del linguaggio e della mente.",
  idee:"Con l'esperimento mentale della stanza cinese (1980) sostiene che manipolare simboli secondo regole non basta a comprenderli: chi segue un manuale di istruzioni può restituire risposte corrette in cinese senza capire una parola. Da qui la distinzione tra sintassi e semantica e la critica all'idea che un programma, per il solo fatto di funzionare, abbia una mente. Ha sviluppato anche la teoria degli atti linguistici.",
  opere:["Atti linguistici, 1969","Minds, Brains, and Programs, 1980","La costruzione della realtà sociale, 1995"]}},
dennett:{nome:"Daniel Dennett", date:"Boston, 1942 · Portland, 2024", moduli:["02-immagini"], it:{
  ruolo:"Filosofo statunitense della mente",
  bio:"Ha insegnato alla Tufts University e diretto il Center for Cognitive Studies; è stato uno dei filosofi più letti sul rapporto fra mente, evoluzione e scienza cognitiva.",
  idee:"Sostiene che la coscienza si spiega con processi distribuiti, senza un centro in cui tutto «si mostra». Ha chiamato pompe d'intuizione gli esperimenti mentali che ci convincono più per la scena che evocano che per l'argomento, e vi ha incluso la stanza cinese di Searle.",
  opere:["Brainstorms, 1978","Consciousness Explained, 1991","Intuition Pumps and Other Tools for Thinking, 2013"]}},
manovich:{nome:"Lev Manovich", date:"Mosca, 1960", moduli:["02-immagini","08-zona-media","12-deeptrue"], it:{
  ruolo:"Teorico dei media e artista",
  bio:"Professore alla City University of New York, dove dirige un laboratorio di analisi culturale che studia grandi collezioni di immagini con metodi computazionali.",
  idee:"Ha descritto i principi dei nuovi media (rappresentazione numerica, modularità, automazione, variabilità, transcodifica) e il passaggio dal cinema al software come forma culturale dominante. Sull'IA generativa insiste sulla possibilità di immagini né stereotipate né banali e legge questi sistemi come un medium predittivo, capace di estrarre e ricombinare regolarità della cultura.",
  opere:["Il linguaggio dei nuovi media, 2001","Software Takes Command, 2013","Cultural Analytics, 2020","Estetica artificiale (con E. Arielli), 2026"]}},

/* ---------- Modulo 3 · Il panico e la tecnica ---------- */
platone:{nome:"Platone", date:"Atene, 428/427 · 348/347 a.C.", moduli:["03-panico","13-didattica"], it:{
  ruolo:"Filosofo greco",
  bio:"Allievo di Socrate, fonda ad Atene l'Accademia. Scrive dialoghi, quasi tutti con Socrate come protagonista, che sono la fonte principale di ciò che sappiamo del maestro, il quale non lasciò nulla di scritto.",
  idee:"Nel <em>Fedro</em> fa raccontare a Socrate il mito di Theuth e Thamus: la scrittura, presentata come rimedio per la memoria, produrrà invece oblio e apparenza di sapere, perché i segni scritti non possono rispondere a chi li interroga. Il paradosso è che la condanna ci arriva per iscritto. Platone diffida anche delle immagini, copie di copie rispetto alle idee.",
  opere:["Fedro","Repubblica","Simposio"]}},
baudelaire:{nome:"Charles Baudelaire", date:"Parigi, 1821 · 1867", moduli:["03-panico"], it:{
  ruolo:"Poeta e critico d'arte francese",
  bio:"Autore delle <em>Fleurs du mal</em>, processate per oltraggio alla morale pubblica, traduttore di Edgar Allan Poe e critico dei Salon parigini.",
  idee:"Nel Salon del 1859 attacca la fotografia, che a suo dire asseconda la pigrizia del pubblico e il culto della riproduzione esatta, e le assegna il ruolo di umile serva delle arti e delle scienze. Allo stesso tempo è il teorico della modernità come bellezza del transitorio, e si fece ritrarre più volte dai fotografi del suo tempo.",
  opere:["I fiori del male, 1857","Salon del 1859","Il pittore della vita moderna, 1863"]}},
leroigourhan:{nome:"André Leroi-Gourhan", date:"Parigi, 1911 · 1986", moduli:["03-panico"], it:{
  ruolo:"Etnologo, archeologo e paleoantropologo francese",
  bio:"Studioso della preistoria, rinnova i metodi dello scavo archeologico e studia l'arte parietale paleolitica.",
  idee:"Nel <em>Gesto e la parola</em> sostiene che la mano, l'utensile e il linguaggio si sviluppano insieme e che l'evoluzione umana procede per esteriorizzazione: gesti, memorie e funzioni vengono affidati a oggetti e segni esterni al corpo. La tecnica appartiene così alla storia biologica della specie fin dall'inizio.",
  opere:["Il gesto e la parola, 1964–1965","Preistoria dell'arte occidentale, 1965"]}},
stiegler:{nome:"Bernard Stiegler", date:"Villebon-sur-Yvette, 1952 · 2020", moduli:["03-panico"], it:{
  ruolo:"Filosofo francese",
  bio:"Allievo di Derrida, dirige l'Istituto di ricerca e innovazione del Centre Pompidou e fonda l'associazione Ars Industrialis per una politica delle tecnologie dello spirito.",
  idee:"Rilegge il mito di Prometeo ed Epimeteo: per una dimenticanza l'essere umano nasce privo di qualità proprie e sopravvive grazie ad artifici. L'umano è dunque originariamente tecnico, e la tecnica è una memoria esterna (che chiama terziaria) che rende possibili la cultura e il tempo storico. Ogni tecnica è anche un <em>pharmakon</em>, rimedio e veleno, e chiede una cura.",
  opere:["La tecnica e il tempo, 1994–2001","Prendersi cura, 2008"]}},
derrida:{nome:"Jacques Derrida", date:"El Biar (Algeria), 1930 · Parigi, 2004", moduli:["03-panico"], it:{
  ruolo:"Filosofo francese",
  bio:"Insegna all'École normale supérieure e poi all'École des hautes études en sciences sociales; la sua influenza è stata enorme anche negli studi letterari americani.",
  idee:"Il suo metodo, la decostruzione, mostra come le opposizioni gerarchiche della filosofia (parola e scrittura, natura e artificio) si reggano su ciò che escludono. Nella <em>Farmacia di Platone</em> legge il <em>Fedro</em> a partire dall'ambiguità del termine <em>pharmakon</em>, insieme rimedio e veleno, che il testo platonico non riesce a decidere.",
  opere:["Della grammatologia, 1967","La farmacia di Platone, 1968 (in La disseminazione, 1972)"]}},
benjamin:{nome:"Walter Benjamin", date:"Berlino, 1892 · Portbou, 1940", moduli:["03-panico","12-deeptrue"], it:{
  ruolo:"Filosofo e critico tedesco",
  bio:"Vicino alla Scuola di Francoforte e amico di Brecht e di Scholem, vive da intellettuale indipendente e, dopo l'ascesa del nazismo, in esilio a Parigi. Muore al confine spagnolo durante la fuga.",
  idee:"Nel saggio sull'opera d'arte sostiene che la riproducibilità tecnica dissolve l'aura, cioè l'apparizione unica di una lontananza legata al qui e ora dell'opera, e sposta l'arte dal valore cultuale a quello espositivo, con conseguenze politiche. Nella <em>Piccola storia della fotografia</em> riconosce però un'aura nei primi ritratti fotografici.",
  opere:["Piccola storia della fotografia, 1931","L'opera d'arte nell'epoca della sua riproducibilità tecnica, 1935–1936","I «passages» di Parigi, postumo"]}},
bratton:{nome:"Benjamin Bratton", date:"1968", moduli:["03-panico"], it:{
  ruolo:"Filosofo e teorico della tecnologia statunitense",
  bio:"Insegna all'Università della California a San Diego e dirige Antikythera, un programma di ricerca sulla filosofia della computazione planetaria.",
  idee:"Descrive la computazione su scala planetaria come un'architettura a strati (lo <em>Stack</em>) che riorganizza sovranità e geografia. Sull'IA ha proposto una tipologia delle reazioni ispirata alle cinque fasi del lutto (negazione, rabbia, contrattazione, depressione, accettazione), che possono presentarsi in qualunque ordine e anche insieme.",
  opere:["The Stack, 2015","The Revenge of the Real, 2021","The Five Stages of AI Grief, 2024"]}},
orben:{nome:"Amy Orben", date:"", moduli:["03-panico"], it:{
  ruolo:"Psicologa sperimentale",
  bio:"Lavora all'Università di Cambridge, all'unità di scienze cognitive e del cervello del Medical Research Council, e studia gli effetti dei media digitali sul benessere degli adolescenti.",
  idee:"Ha descritto un ciclo sisifeo dei panici tecnologici: a ogni nuova tecnologia l'allarme sociale si ripresenta con argomenti quasi identici, la ricerca arriva in ritardo e il ciclo si chiude prima di aver prodotto conoscenze stabili, per ricominciare con la tecnologia successiva. Ha mostrato anche quanto siano piccoli, nei dati disponibili, gli effetti medi del tempo davanti agli schermi.",
  opere:["The Sisyphean Cycle of Technology Panics, 2020"]}},
drotner:{nome:"Kirsten Drotner", date:"", moduli:["03-panico"], it:{
  ruolo:"Studiosa dei media danese",
  bio:"Professoressa all'Università della Danimarca meridionale, si occupa di cultura giovanile, educazione ai media e musei.",
  idee:"Ha studiato i <em>media panics</em>, le ondate di allarme che hanno accompagnato la stampa popolare, il cinema, i fumetti, i videogiochi e internet, mostrando che seguono uno schema ricorrente: riguardano soprattutto i giovani, vengono guidati da adulti con autorità culturale e rivelano più le ansie della modernità che gli effetti reali del medium.",
  opere:["Dangerous Media? Panic Discourses and Dilemmas of Modernity, 1999"]}},
cohen:{nome:"Stanley Cohen", date:"Johannesburg, 1942 · Londra, 2013", moduli:["03-panico"], it:{
  ruolo:"Sociologo e criminologo",
  bio:"Nato in Sudafrica, ha insegnato alla London School of Economics e all'Università Ebraica di Gerusalemme.",
  idee:"Studiando la reazione di stampa e istituzioni agli scontri fra giovani <em>mods</em> e <em>rockers</em> nell'Inghilterra degli anni Sessanta, ha formulato il concetto di panico morale: un gruppo o un fenomeno viene definito come minaccia ai valori della società, i media ne amplificano la portata e le risposte delle autorità finiscono per confermare la paura.",
  opere:["Folk Devils and Moral Panics, 1972","Stati di negazione, 2001"]}},

/* ---------- Modulo 4 · Che cosa fa l'artista ---------- */
duchamp:{nome:"Marcel Duchamp", date:"Blainville-Crevon, 1887 · Neuilly-sur-Seine, 1968", moduli:["04-fare-arte"], it:{
  ruolo:"Artista francese",
  bio:"Dopo gli esordi cubisti abbandona la pittura retinica, si trasferisce a New York e dedica lunghi anni anche agli scacchi, che gioca a livello agonistico.",
  idee:"Con i <em>ready-made</em> sceglie oggetti prodotti in serie e li presenta come opere. <em>Fountain</em> (1917), un orinatoio firmato «R. Mutt», viene rifiutato dalla mostra della Society of Independent Artists e diventa una delle opere più discusse del secolo. La scelta e il contesto, più dell'esecuzione, fanno l'opera; anche lo spettatore completa l'atto creativo.",
  opere:["Nudo che scende le scale n. 2, 1912","Fountain, 1917","Il Grande Vetro, 1915–1923"]}},
manzoni:{nome:"Piero Manzoni", date:"Soncino, 1933 · Milano, 1963", moduli:["04-fare-arte"], it:{
  ruolo:"Artista italiano",
  bio:"Attivo a Milano, fonda con Enrico Castellani la galleria e rivista Azimut ed entra in dialogo con il gruppo Zero; muore a ventinove anni.",
  idee:"Con gli <em>Achrome</em> svuota la tela di ogni immagine; con le <em>Linee</em>, le uova firmate, il <em>Fiato d'artista</em> e la <em>Merda d'artista</em> (1961, novanta scatolette vendute al prezzo corrente dell'oro) porta all'estremo la domanda su che cosa trasformi un oggetto in opera, e prende in giro il feticismo della firma e del mercato.",
  opere:["Achrome, dal 1957","Merda d'artista, 1961","Base magica, 1961"]}},
chiang:{nome:"Ted Chiang", date:"Port Jefferson, 1967", moduli:["04-fare-arte"], it:{
  ruolo:"Scrittore di fantascienza statunitense",
  bio:"Ha lavorato a lungo come redattore tecnico nell'industria del software; ha pubblicato pochi racconti, quasi tutti premiati. Da <em>Storia della tua vita</em> è stato tratto il film <em>Arrival</em> (2016).",
  idee:"Nei suoi interventi sull'IA ha descritto ChatGPT come un JPEG sfocato del web, una compressione con perdita. Nel 2024 sostiene che l'arte nasce da un gran numero di scelte e che i generatori, decidendo al posto dell'utente, riducono le scelte al punto da impedire una piena autorialità. Nel modulo l'argomento viene discusso e criticato.",
  opere:["Storie della tua vita, 2002","Respiro, 2019","Why A.I. Isn't Going to Make Art, 2024"]}},
arielli:{nome:"Emanuele Arielli", date:"", moduli:["04-fare-arte","12-deeptrue"], it:{
  ruolo:"Filosofo, studioso di estetica",
  bio:"Professore di estetica all'Università Iuav di Venezia, si occupa di estetica cognitiva, percezione e intelligenza artificiale.",
  idee:"Con Lev Manovich ha scritto un'estetica dell'IA generativa che ne legge i prodotti come esito di una compressione statistica della cultura: le regolarità frequenti vengono conservate, le eccezioni tendono a scomparire. Studia anche come il giudizio estetico cambi quando sappiamo, o crediamo, che un'opera sia fatta da una macchina.",
  opere:["Estetica artificiale (con L. Manovich), 2026"]}},
ceccotti:{nome:"Lorenzo Ceccotti (LRNZ)", date:"Roma, 1978", moduli:["04-fare-arte"], it:{
  ruolo:"Fumettista, illustratore e designer",
  bio:"Firma i suoi lavori come LRNZ; il suo fumetto <em>Golem</em> è uno dei titoli più noti del fumetto italiano recente.",
  idee:"Nel saggio online <em>Click to Imagine</em> (2022) paragona chi usa un generatore a un committente che ordina un'opera a un artista: la paternità creativa resterebbe a chi esegue. Nel modulo la metafora viene messa alla prova.",
  opere:["Golem, 2015","Astrogamma, 2018","Click to Imagine, 2022"]}},
magini:{nome:"Gregorio Magini", date:"", moduli:["04-fare-arte"], it:{
  ruolo:"Scrittore italiano",
  bio:"Narratore fiorentino, ha ideato con Vanni Santoni il metodo SIC (Scrittura Industriale Collettiva), con cui decine di autori hanno scritto insieme un romanzo.",
  idee:"Riflette da tempo sulla scrittura come processo distribuito e sul rapporto con le IA. Sostiene che imparare a usare un'IA significhi imparare a rapportarsi con lei, prevederne i comportamenti e adattare il proprio linguaggio al suo.",
  opere:["In territorio nemico (con SIC), 2013","Creatività non umana, 2022"]}},
tripaldi:{nome:"Laura Tripaldi", date:"1991", moduli:["04-fare-arte"], it:{
  ruolo:"Ricercatrice e saggista",
  bio:"Formata come chimica, ha svolto ricerca sui nanomateriali e scrive di scienza, tecnologia e filosofia.",
  idee:"In <em>Menti parallele</em> mostra che i materiali possiedono forme di comportamento e di risposta all'ambiente che si possono chiamare intelligenti, e che conoscerli significa imparare a comunicare con loro. L'intelligenza diventa una proprietà diffusa nelle relazioni più che una prerogativa umana.",
  opere:["Menti parallele, 2020","Gender Tech, 2023"]}},
/* ---------- Modulo 5 · Chi l'ha fatto? (prima parte) ---------- */
heidegger:{nome:"Martin Heidegger", date:"Meßkirch, 1889 · Friburgo, 1976", moduli:["05-chi"], it:{
  ruolo:"Filosofo tedesco",
  bio:"Allievo di Husserl, insegna a Marburgo e a Friburgo, di cui è rettore nel 1933 dopo l'adesione al partito nazista; il suo rapporto con il nazismo resta al centro di un lungo dibattito.",
  idee:"In <em>Essere e tempo</em> rifonda la domanda sull'essere a partire dall'esistenza umana. Nella conferenza sulla questione della tecnica sostiene che la tecnica moderna non sia un semplice mezzo neutro: è un modo di far apparire il mondo come risorsa disponibile, che chiama <em>Gestell</em>, l'impianto.",
  opere:["Essere e tempo, 1927","La questione della tecnica, 1953"]}},
gunkel:{nome:"David J. Gunkel", date:"", moduli:["05-chi"], it:{
  ruolo:"Filosofo dei media statunitense",
  bio:"Insegna teoria della comunicazione alla Northern Illinois University e si occupa dell'etica delle macchine e dei loro diritti.",
  idee:"Si chiede se macchine e robot possano essere considerati soggetti morali e mostra che le categorie con cui rispondiamo (persona, cosa, autore) sono costruzioni storiche. Sull'IA generativa osserva che la figura moderna dell'autore nasce con la stampa e con il diritto di proprietà, e che un testo senza autore costringe il lettore a giudicarlo senza appoggiarsi alla firma.",
  opere:["The Machine Question, 2012","Robot Rights, 2018"]}},
barthes:{nome:"Roland Barthes", date:"Cherbourg, 1915 · Parigi, 1980", moduli:["05-chi","12-deeptrue"], it:{
  ruolo:"Critico e semiologo francese",
  bio:"Insegna all'École pratique des hautes études e poi al Collège de France; i suoi saggi spaziano dalla pubblicità al wrestling, dalla moda alla fotografia.",
  idee:"Nel saggio sulla morte dell'autore (1967) sostiene che un testo sia un tessuto di citazioni provenienti da mille fonti della cultura, e che la biografia e le intenzioni di chi scrive non debbano governarne l'interpretazione; la nascita del lettore si paga con la morte dell'autore. Nella <em>Camera chiara</em> ha scritto una delle riflessioni più personali sulla fotografia.",
  opere:["Miti d'oggi, 1957","La morte dell'autore, 1967","La camera chiara, 1980"]}},
foucault:{nome:"Michel Foucault", date:"Poitiers, 1926 · Parigi, 1984", moduli:["05-chi"], it:{
  ruolo:"Filosofo e storico delle idee francese",
  bio:"Professore al Collège de France, ha studiato la storia della follia, della medicina, delle prigioni e della sessualità, legando sapere e potere.",
  idee:"Nella conferenza <em>Che cos'è un autore?</em> (1969) descrive l'autore come una funzione del discorso: un modo con cui una società classifica i testi, li raggruppa, attribuisce responsabilità e, all'occorrenza, punisce. La funzione-autore varia nella storia e non vale allo stesso modo per tutti i tipi di testo.",
  opere:["Le parole e le cose, 1966","Che cos'è un autore?, 1969","Sorvegliare e punire, 1975"]}},
floridi:{nome:"Luciano Floridi", date:"Roma, 1964", moduli:["04-fare-arte","13-didattica"], it:{
  ruolo:"Filosofo dell'informazione",
  bio:"Ha insegnato a lungo a Oxford, dove ha diretto il Digital Ethics Lab; oggi dirige il Digital Ethics Center dell'Università di Yale e insegna anche a Bologna.",
  idee:"Ha fondato la filosofia dell'informazione e descritto la nostra condizione come <em>onlife</em>, dove online e offline non si separano più. Con la formula del <em>distant writing</em> descrive una scrittura in cui l'autore progetta vincoli e valuta esiti mentre la macchina redige, rovesciando il <em>distant reading</em> di Moretti.",
  opere:["La quarta rivoluzione, 2014","Etica dell'intelligenza artificiale, 2022"]}},
moretti:{nome:"Franco Moretti", date:"Sondrio, 1950", moduli:["04-fare-arte"], it:{
  ruolo:"Critico letterario",
  bio:"Ha insegnato a Salerno, Verona, Columbia e Stanford, dove ha fondato il Literary Lab.",
  idee:"Propone di studiare la letteratura con la lettura a distanza: invece di leggere da vicino pochi capolavori, analizzare con grafici, mappe e computer migliaia di testi per vedere generi, cicli e mutamenti che nessun lettore potrebbe cogliere da solo.",
  opere:["Opere mondo, 1994","La letteratura vista da lontano, 2005","Distant Reading, 2013"]}},

/* ---------- Modulo 7 · Lo stile ---------- */
wolfflin:{nome:"Heinrich Wölfflin", date:"Winterthur, 1864 · Zurigo, 1945", moduli:["07-stile"], it:{
  ruolo:"Storico dell'arte svizzero",
  bio:"Insegna a Basilea, Berlino, Monaco e Zurigo, ed è tra i fondatori della storia dell'arte come analisi delle forme.",
  idee:"Nei <em>Concetti fondamentali della storia dell'arte</em> descrive il passaggio dal Rinascimento al Barocco attraverso cinque coppie di categorie (lineare e pittorico, piano e profondità, forma chiusa e forma aperta, molteplicità e unità, chiarezza assoluta e relativa). Lo stile diventa una grammatica della visione, descrivibile a prescindere dai soggetti.",
  opere:["Rinascimento e Barocco, 1888","Concetti fondamentali della storia dell'arte, 1915"]}},
riegl:{nome:"Alois Riegl", date:"Linz, 1858 · Vienna, 1905", moduli:["07-stile"], it:{
  ruolo:"Storico dell'arte austriaco",
  bio:"Conservatore al Museo austriaco di arte e industria e professore a Vienna, studia tappeti, ornamenti e arti applicate prima delle grandi opere.",
  idee:"Contro chi spiega le forme artistiche con la tecnica e i materiali, introduce il <em>Kunstwollen</em>, la volontà artistica di un'epoca. Ogni periodo ha la sua, che va compresa dall'interno e non giudicata con i criteri di un'altra; da qui la rivalutazione di epoche ritenute decadenti, come la tarda antichità.",
  opere:["Problemi di stile, 1893","Industria artistica tardoromana, 1901"]}},
schapiro:{nome:"Meyer Schapiro", date:"Šiauliai, 1904 · New York, 1996", moduli:["07-stile"], it:{
  ruolo:"Storico dell'arte statunitense",
  bio:"Nato in Lituania ed emigrato da bambino negli Stati Uniti, insegna per tutta la vita alla Columbia University; studia l'arte romanica e quella moderna.",
  idee:"Nel saggio <em>Style</em> (1953) definisce lo stile come forma costante, fatta di elementi, relazioni e qualità espressive, che rivela la personalità di un artista o la visione di un gruppo, e lo collega al contesto storico e sociale senza ridurlo a esso.",
  opere:["Style, 1953","L'arte moderna, 1978"]}},
goodman:{nome:"Nelson Goodman", date:"Somerville, 1906 · Needham, 1998", moduli:["07-stile","05-chi"], it:{
  ruolo:"Filosofo statunitense",
  bio:"Logico ed epistemologo, insegna a Harvard; prima della carriera accademica gestisce una galleria d'arte a Boston.",
  idee:"Tratta le arti come sistemi simbolici e distingue fra denotare (riferirsi a qualcosa) ed esemplificare (mostrare proprietà che si possiedono). Nel saggio sullo statuto dello stile (1975) critica l'idea che il soggetto sia il «che cosa» e lo stile il «come»: lo stesso tratto può funzionare in un modo o nell'altro.",
  opere:["I linguaggi dell'arte, 1968","Vedere e costruire il mondo, 1978"]}},
pinotti:{nome:"Andrea Pinotti", date:"", moduli:["07-stile"], it:{
  ruolo:"Filosofo, studioso di estetica",
  bio:"Insegna estetica all'Università degli Studi di Milano e si occupa di teoria dell'immagine, empatia e ambienti immersivi.",
  idee:"Ha criticato lo <em>style transfer</em> per l'assunzione che contenuto e stile di un'immagine si lascino separare. Lo stile estratto da migliaia di immagini, astratto come un universale, opera poi come una matrice che genera immagini nuove; Pinotti chiama questa posizione un «platonismo artificiale».",
  opere:["Alla soglia dell'immagine, 2021"]}},
warburg:{nome:"Aby Warburg", date:"Amburgo, 1866 · 1929", moduli:["07-stile","11-attrattori"], it:{
  ruolo:"Storico dell'arte e della cultura tedesco",
  bio:"Primogenito di una famiglia di banchieri, cede la primogenitura al fratello in cambio della promessa di avere tutti i libri che desidera; la sua biblioteca diventerà il Warburg Institute di Londra.",
  idee:"Studia la sopravvivenza dell'antico nel Rinascimento attraverso le <em>Pathosformeln</em>, formule gestuali ed espressive che migrano da un'epoca all'altra. L'atlante <em>Mnemosyne</em>, tavole nere con centinaia di fotografie accostate, è un tentativo di mostrare per immagini queste migrazioni.",
  opere:["Il rituale del serpente, 1923","Atlante Mnemosyne, 1924–1929"]}},
jung:{nome:"Carl Gustav Jung", date:"Kesswil, 1875 · Küsnacht, 1961", moduli:["07-stile"], it:{
  ruolo:"Psichiatra e psicoanalista svizzero",
  bio:"Collaboratore di Freud, se ne separa nel 1913 e fonda la psicologia analitica.",
  idee:"Accanto all'inconscio personale ipotizza un inconscio collettivo, popolato da archetipi: forme e predisposizioni comuni che generano immagini ricorrenti nei miti, nei sogni e nelle religioni (la Madre, l'Ombra, il Vecchio saggio). Gli archetipi sono matrici e non immagini fisse, e possono dare luogo a infinite varianti.",
  opere:["Tipi psicologici, 1921","Gli archetipi e l'inconscio collettivo, 1934–1954"]}},
tanni:{nome:"Valentina Tanni", date:"", moduli:["07-stile"], it:{
  ruolo:"Storica dell'arte e curatrice",
  bio:"Studia da oltre vent'anni il rapporto fra arte e tecnologie digitali e insegna al Politecnico di Milano.",
  idee:"Ha raccontato le culture visive della rete, dai meme all'arte post-internet, come pratiche estetiche a pieno titolo. Sostiene che una nuova tecnologia visiva, da sola, non basti più a innescare una rivoluzione artistica, ma che la sua sola esistenza cambi in modo sistemico percezione, possibilità e gusto.",
  opere:["Memestetica, 2020","Exit Reality, 2023"]}},

/* ---------- Modulo 8 · La zona media ---------- */
puliafito:{nome:"Alberto Puliafito", date:"", moduli:["08-zona-media","09-filtri"], it:{
  ruolo:"Giornalista e regista",
  bio:"Dirige la testata Slow News e si occupa di giornalismo, media e intelligenza artificiale.",
  idee:"Invita a non idealizzare la storia culturale, che è fatta per lo più di produzione mediocre. Sui dati di addestramento ha sostenuto la posizione opposta a quella di chi chiede di proteggerli: più voci diverse entrano nei dataset, più si attenua la riproduzione del pensiero dominante, e per questo ha chiesto alle IA di prendere i suoi testi.",
  opere:[]}},
broch:{nome:"Hermann Broch", date:"Vienna, 1886 · New Haven, 1951", moduli:["08-zona-media"], it:{
  ruolo:"Scrittore austriaco",
  bio:"Lascia l'industria tessile di famiglia per la letteratura; nel 1938, dopo l'annessione dell'Austria, viene arrestato e poi emigra negli Stati Uniti.",
  idee:"Nei saggi sul kitsch lo descrive come il male nel sistema dei valori dell'arte: il kitsch sostituisce il fare bene con il fare bello, imita l'effetto senza il lavoro che lo produce e offre all'uomo un'immagine rassicurante di sé.",
  opere:["I sonnambuli, 1930–1932","La morte di Virgilio, 1945","Il kitsch, saggi 1933 e 1950"]}},
greenberg:{nome:"Clement Greenberg", date:"New York, 1909 · 1994", moduli:["08-zona-media"], it:{
  ruolo:"Critico d'arte statunitense",
  bio:"Il critico più influente dell'espressionismo astratto americano, sostenitore di Pollock.",
  idee:"In <em>Avanguardia e kitsch</em> (1939) oppone l'avanguardia, che riflette sui propri mezzi, al kitsch, prodotto dell'industrializzazione e della cultura di massa, che offre emozioni già pronte e ripete gli effetti dell'arte senza il loro lavoro.",
  opere:["Avanguardia e kitsch, 1939","Pittura modernista, 1960"]}},

/* ---------- Modulo 9 · Filtri ---------- */
wittgenstein:{nome:"Ludwig Wittgenstein", date:"Vienna, 1889 · Cambridge, 1951", moduli:["09-filtri","11-attrattori"], it:{
  ruolo:"Filosofo austriaco",
  bio:"Figlio di una delle famiglie più ricche di Vienna, studia ingegneria, poi logica con Russell a Cambridge; combatte nella Prima guerra mondiale, fa il maestro elementare e infine torna a Cambridge.",
  idee:"Nel <em>Tractatus</em> traccia i limiti di ciò che si può dire: «i limiti del mio linguaggio significano i limiti del mio mondo». Nelle <em>Ricerche filosofiche</em> abbandona l'idea di una lingua che rispecchia il mondo e descrive il significato come uso, dentro giochi linguistici e forme di vita.",
  opere:["Tractatus logico-philosophicus, 1921","Ricerche filosofiche, 1953"]}},
yukhui:{nome:"Yuk Hui", date:"Hong Kong, 1985", moduli:["09-filtri"], it:{
  ruolo:"Filosofo della tecnologia",
  bio:"Formato come ingegnere informatico e come filosofo, ha insegnato in Germania e a Hong Kong; oggi insegna all'Università Erasmus di Rotterdam.",
  idee:"Contro l'idea di una sola tecnica universale propone il concetto di <em>cosmotecnica</em>, l'unificazione di ordine cosmico e ordine morale attraverso le attività tecniche. Ogni cultura ha avuto le sue cosmotecniche; pensarle al plurale apre la possibilità di sviluppi tecnologici diversi da quello occidentale moderno.",
  opere:["The Question Concerning Technology in China, 2016","Recursivity and Contingency, 2019"]}},
columbro:{nome:"Donata Columbro", date:"", moduli:["09-filtri"], it:{
  ruolo:"Giornalista e divulgatrice di dati",
  bio:"Scrive di dati, tecnologia e società e tiene corsi di alfabetizzazione ai dati.",
  idee:"Mostra che i dati non sono mai neutri: chi li raccoglie, come li classifica e che cosa esclude produce discriminazioni. Ha descritto l'«algo-lingua», il linguaggio in codice con cui chi fa informazione sui social aggira i filtri automatici delle piattaforme.",
  opere:["Ti spiego il dato, 2021","Quando i dati discriminano, 2024"]}},
unamuno:{nome:"Miguel de Unamuno", date:"Bilbao, 1864 · Salamanca, 1936", moduli:["09-filtri"], it:{
  ruolo:"Scrittore e filosofo spagnolo",
  bio:"Rettore dell'Università di Salamanca, esiliato durante la dittatura di Primo de Rivera; nel 1936 si oppone pubblicamente ai franchisti e muore pochi mesi dopo agli arresti domiciliari.",
  idee:"Al centro della sua filosofia c'è il «sentimento tragico» del contrasto fra ragione e desiderio di immortalità. Sostiene anche che una lingua sia una filosofia potenziale: si pensa sempre a partire da ciò che hanno pensato gli altri, depositato nel linguaggio.",
  opere:["Del sentimento tragico della vita, 1913","Nebbia, 1914"]}},

/* ---------- Modulo 10 · Né buona né cattiva ---------- */
kranzberg:{nome:"Melvin Kranzberg", date:"St. Louis, 1917 · Atlanta, 1995", moduli:["10-macchine"], it:{
  ruolo:"Storico della tecnologia statunitense",
  bio:"Fondatore della Society for the History of Technology e della rivista <em>Technology and Culture</em>.",
  idee:"È noto per sei «leggi» della tecnologia (1986). La prima afferma che la tecnologia non è né buona né cattiva, e nemmeno neutrale: i suoi effetti dipendono dai contesti e spesso vanno ben oltre gli scopi immediati per cui è stata introdotta.",
  opere:["Technology and History: «Kranzberg's Laws», 1986"]}},
feenberg:{nome:"Andrew Feenberg", date:"New York, 1943", moduli:["10-macchine"], it:{
  ruolo:"Filosofo della tecnologia",
  bio:"Allievo di Herbert Marcuse, ha insegnato a San Diego e alla Simon Fraser University di Vancouver.",
  idee:"Elabora una teoria critica della tecnologia: i criteri tecnici non bastano a determinare la forma di un artefatto (sottodeterminazione), e il margine che lasciano viene occupato da interessi e valori sociali. Per questo le tecnologie possono essere ridisegnate democraticamente, come mostra il Minitel francese trasformato dagli utenti in un sistema di messaggistica.",
  opere:["Critical Theory of Technology, 1991","Questioning Technology, 1999"]}},
simondon:{nome:"Gilbert Simondon", date:"Saint-Étienne, 1924 · Palaiseau, 1989", moduli:["10-macchine"], it:{
  ruolo:"Filosofo francese",
  bio:"Insegna psicologia e filosofia alla Sorbona; la sua opera, a lungo poco letta, è stata riscoperta negli ultimi decenni.",
  idee:"Rivendica la dignità culturale degli oggetti tecnici, che evolvono secondo una propria logica di concretizzazione. Contro l'idea comune, la perfezione di una macchina non sta nell'automatismo ma in un margine di indeterminazione, che le permette di essere regolata, combinata con altre e aperta a usi non previsti.",
  opere:["Del modo di esistenza degli oggetti tecnici, 1958","L'individuazione alla luce delle nozioni di forma e d'informazione, 1958–1964"]}},
echeverria:{nome:"Bolívar Echeverría", date:"Riobamba, 1941 · Città del Messico, 2010", moduli:["10-macchine"], it:{
  ruolo:"Filosofo ecuadoriano-messicano",
  bio:"Formato in Germania, insegna per decenni all'Università nazionale autonoma del Messico.",
  idee:"Rilegge Marx a partire dal valore d'uso: ogni tecnica racchiude molte attualizzazioni possibili, il capitale ne seleziona alcune e le altre restano latenti. Ha studiato anche le diverse forme della modernità, fra cui un «ethos barocco» latinoamericano.",
  opere:["La modernidad de lo barroco, 1998","Valor de uso y utopía, 1998"]}},
morozov:{nome:"Evgeny Morozov", date:"Soligorsk, 1984", moduli:["10-macchine"], it:{
  ruolo:"Saggista e critico della tecnologia",
  bio:"Nato in Bielorussia, è noto per le critiche al cyberutopismo e al «soluzionismo» tecnologico; ha realizzato il podcast <em>The Santiago Boys</em> sul progetto cileno Cybersyn.",
  idee:"Per anni ha demolito la retorica della Silicon Valley. Più di recente ha invitato la sinistra a uscire dall'alternativa fra regolare e rifiutare e ad appropriarsi dell'IA come infrastruttura di sperimentazione collettiva, con modelli pubblici, municipali e comunitari.",
  opere:["L'ingenuità della rete, 2011","Internet non salverà il mondo, 2013","Socialism After AI, 2025"]}},
marx:{nome:"Karl Marx", date:"Treviri, 1818 · Londra, 1883", moduli:["10-macchine"], it:{
  ruolo:"Filosofo ed economista tedesco",
  bio:"Giornalista e militante, vive gran parte della vita in esilio a Londra, dove studia l'economia politica alla biblioteca del British Museum.",
  idee:"Analizza il capitalismo come sistema fondato sull'estrazione di plusvalore dal lavoro salariato. Nel <em>Capitale</em> dedica molte pagine alle macchine e, a proposito dei luddisti, scrive che gli operai devono imparare a distinguere le macchine dal loro uso capitalistico.",
  opere:["Manifesto del partito comunista (con F. Engels), 1848","Il capitale, libro I, 1867"]}},
hobsbawm:{nome:"Eric Hobsbawm", date:"Alessandria d'Egitto, 1917 · Londra, 2012", moduli:["10-macchine"], it:{
  ruolo:"Storico britannico",
  bio:"Cresciuto fra Vienna e Berlino, si trasferisce a Londra nel 1933; insegna al Birkbeck College.",
  idee:"Nel saggio sui distruttori di macchine (1952) mostra che i luddisti colpivano soprattutto i padroni che tagliavano i salari, e definisce la loro tattica una «contrattazione collettiva tramite sommossa». Le sue storie dell'Ottocento e del Novecento sono diventate classici.",
  opere:["The Machine Breakers, 1952","Il secolo breve, 1994"]}},
bender:{nome:"Emily M. Bender", date:"", moduli:["10-macchine"], it:{
  ruolo:"Linguista computazionale",
  bio:"Insegna linguistica all'Università di Washington.",
  idee:"Con Timnit Gebru e altre ricercatrici ha proposto nel 2021 la metafora dei «pappagalli stocastici», sistemi che ricombinano forme linguistiche senza accesso al significato. Con la sociologa Alex Hanna ha scritto un libro che legge l'IA come un'etichetta di marketing e propone un rifiuto strategico.",
  opere:["On the Dangers of Stochastic Parrots, 2021","L'inganno dell'intelligenza artificiale (con A. Hanna), 2025"]}},
crawford:{nome:"Kate Crawford", date:"", moduli:["10-macchine"], it:{
  ruolo:"Studiosa dei media e dell'IA",
  bio:"Ricercatrice australiana, insegna alla University of Southern California e lavora presso Microsoft Research.",
  idee:"Nell'<em>Atlante dell'IA</em> descrive l'intelligenza artificiale come un'industria estrattiva che consuma minerali, energia, acqua, lavoro sottopagato e dati, e come una tecnologia di classificazione che riproduce gerarchie sociali.",
  opere:["Atlante dell'intelligenza artificiale, 2021"]}},
merchant:{nome:"Brian Merchant", date:"", moduli:["10-macchine"], it:{
  ruolo:"Giornalista statunitense",
  bio:"Si occupa di tecnologia e lavoro; è stato columnist del <em>Los Angeles Times</em>.",
  idee:"In <em>Blood in the Machine</em> racconta la rivolta luddista e la propone come modello per i lavoratori minacciati dalle grandi aziende tecnologiche: i luddisti non si opponevano alle macchine in sé, ma al modo in cui venivano introdotte senza che chi lavorava avesse voce.",
  opere:["The One Device, 2017","Blood in the Machine, 2023"]}},
panzieri:{nome:"Raniero Panzieri", date:"Roma, 1921 · Torino, 1964", moduli:["10-macchine"], it:{
  ruolo:"Intellettuale e militante socialista",
  bio:"Dirigente del Partito socialista, fonda nel 1961 la rivista <em>Quaderni Rossi</em>, all'origine dell'operaismo italiano.",
  idee:"Critica la fiducia nel progresso tecnico diffusa nella sinistra: l'uso capitalistico delle macchine determina lo stesso sviluppo tecnologico, e i rapporti di produzione stanno dentro le forze produttive. Non chiede di rinunciare alle macchine ma di contenderne la forma con il controllo operaio.",
  opere:["Sull'uso capitalistico delle macchine nel neocapitalismo, 1961"]}},
napoleoni:{nome:"Claudio Napoleoni", date:"L'Aquila, 1924 · Torino, 1988", moduli:["10-macchine"], it:{
  ruolo:"Economista italiano",
  bio:"Studioso di economia politica e senatore della Sinistra indipendente.",
  idee:"Giudica insostenibile la distinzione marxiana fra la macchina e il suo uso: una macchina usata in modo non capitalistico sarebbe di fatto un'altra macchina.",
  opere:["Discorso sull'economia politica, 1985"]}},
gramsci:{nome:"Antonio Gramsci", date:"Ales, 1891 · Roma, 1937", moduli:["10-macchine"], it:{
  ruolo:"Filosofo e dirigente politico",
  bio:"Fondatore del settimanale <em>L'Ordine Nuovo</em> e tra i fondatori del Partito comunista d'Italia, viene arrestato dal regime fascista nel 1926 e scrive in carcere i <em>Quaderni</em>.",
  idee:"Elabora i concetti di egemonia culturale e di intellettuale organico. Rifiuta la separazione fra lavoro tecnico e intellettuale, perché non si può separare l'<em>homo faber</em> dall'<em>homo sapiens</em>, e vede nelle macchine un possibile fattore di autonomia quando chi lavora ne conquista la gestione collettiva.",
  opere:["Quaderni del carcere, 1929–1935","Lettere dal carcere, postume"]}},
enzensberger:{nome:"Hans Magnus Enzensberger", date:"Kaufbeuren, 1929 · Monaco, 2022", moduli:["10-macchine"], it:{
  ruolo:"Poeta e saggista tedesco",
  bio:"Fra le voci più acute della cultura tedesca del dopoguerra, fonda la rivista <em>Kursbuch</em>.",
  idee:"Nel saggio sui media del 1970 distingue un uso repressivo, con un centro che trasmette a consumatori isolati, da un uso emancipatorio in cui ogni ricevente è anche trasmittente, e rimprovera alla sinistra di aver ridotto i media alla sola manipolazione.",
  opere:["Constituents of a Theory of the Media, 1970","Il mago dei numeri, 1997"]}},
haraway:{nome:"Donna Haraway", date:"Denver, 1944", moduli:["10-macchine"], it:{
  ruolo:"Filosofa e storica della scienza",
  bio:"Formata in biologia, insegna per decenni all'Università della California a Santa Cruz.",
  idee:"Nel <em>Manifesto cyborg</em> (1985) usa la figura del cyborg per rifiutare le opposizioni fra natura e artificio, umano e macchina, e invita il femminismo socialista ad assumersi la responsabilità delle tecnologie invece di rifugiarsi in una natura innocente.",
  opere:["Manifesto cyborg, 1985","Chthulucene, 2016"]}},
winner:{nome:"Langdon Winner", date:"1944", moduli:["10-macchine"], it:{
  ruolo:"Politologo e studioso della tecnologia",
  bio:"Insegna al Rensselaer Polytechnic Institute.",
  idee:"Nel saggio <em>Gli artefatti hanno una politica?</em> (1980) mostra che alcune tecnologie incorporano scelte politiche e che altre sono intrinsecamente legate a certi assetti sociali: il nucleare richiede un'organizzazione centralizzata, il solare si presta a forme decentrate.",
  opere:["Do Artifacts Have Politics?, 1980","The Whale and the Reactor, 1986"]}},
lorde:{nome:"Audre Lorde", date:"New York, 1934 · Saint Croix, 1992", moduli:["10-macchine"], it:{
  ruolo:"Poeta, saggista, attivista",
  bio:"Si definiva nera, lesbica, madre, guerriera, poeta; insegna allo Hunter College di New York.",
  idee:"Nel celebre intervento sugli attrezzi del padrone (1979) critica il femminismo accademico bianco che ignora differenze di razza, classe e orientamento: gli strumenti del padrone non smonteranno mai la casa del padrone.",
  opere:["Sister Outsider, 1984","Zami, 1982"]}},
weatherby:{nome:"Leif Weatherby", date:"", moduli:["10-macchine"], it:{
  ruolo:"Studioso di letteratura e teoria dei media",
  bio:"Insegna alla New York University, dove dirige il Digital Theory Lab.",
  idee:"Legge l'IA come materializzazione della razionalità decisionale del capitalismo, frutto di un secolo di teoria dell'ottimizzazione, economia neoliberale e informatica; osserva però che i modelli linguistici producono cultura, e che la loro logica minaccia anche la classe dei dirigenti.",
  opere:["Language Machines, 2025","Automate the C-Suite, 2025"]}},
beer:{nome:"Stafford Beer", date:"Londra, 1926 · Toronto, 2002", moduli:["10-macchine"], it:{
  ruolo:"Cibernetico britannico",
  bio:"Consulente di management, fondatore della cibernetica organizzativa.",
  idee:"Con il <em>Viable System Model</em> descrive le organizzazioni come sistemi capaci di autoregolarsi. Fra il 1971 e il 1973, nel Cile di Allende, progetta con Fernando Flores Cybersyn, una rete di telex e modelli statistici per coordinare le industrie nazionalizzate.",
  opere:["Brain of the Firm, 1972","Platform for Change, 1975"]}},
/* ---------- Modulo 11 · Gli attrattori semantici ---------- */
sperber:{nome:"Dan Sperber", date:"Cagnes-sur-Mer, 1942", moduli:["11-attrattori"], it:{
  ruolo:"Antropologo e scienziato cognitivo francese",
  bio:"Allievo di Lévi-Strauss, lavora a lungo al CNRS di Parigi, all'Institut Jean Nicod, e insegna poi alla Central European University. Unisce antropologia, psicologia cognitiva e filosofia del linguaggio.",
  idee:"Con Deirdre Wilson elabora la teoria della pertinenza, secondo cui comprendere un enunciato significa cercarne l'interpretazione più rilevante al minor costo. Nell'«epidemiologia delle rappresentazioni» descrive la cultura come distribuzione di idee che si trasformano a ogni passaggio; le variazioni convergono verso attrattori culturali, configurazioni favorite dal modo in cui è fatta la nostra mente.",
  opere:["<em>La pertinenza</em>, con D. Wilson, 1986","<em>Il contagio delle idee</em>, 1996","<em>The Enigma of Reason</em>, con H. Mercier, 2017"]}},
fauconnier:{nome:"Gilles Fauconnier e Mark Turner", date:"Fauconnier: 1944 · 2021 · Turner: 1954", moduli:["11-attrattori"], it:{
  ruolo:"Linguista francese e studioso americano di scienze cognitive",
  bio:"Fauconnier, formato in Francia, insegna a lungo all'Università della California a San Diego; Turner, letterato e cognitivista, alla Case Western Reserve University. Dalla loro collaborazione nasce la teoria dell'integrazione concettuale.",
  idee:"Il pensiero procede costruendo «spazi mentali» e fondendoli. In una rete di integrazione due input condividono uno spazio generico e vengono proiettati in una fusione, il <em>blend</em>, dove emerge una struttura che nessuno degli input conteneva. Metafore, controfattuali, invenzioni e battute di spirito nascono così.",
  opere:["Fauconnier, <em>Mental Spaces</em>, 1985","Fauconnier e Turner, <em>The Way We Think</em>, 2002","Turner, <em>The Origin of Ideas</em>, 2014"]}},
boehm:{nome:"Gottfried Boehm", date:"Braunau, 1942", moduli:["11-attrattori"], it:{
  ruolo:"Storico dell'arte e filosofo tedesco",
  bio:"Allievo di Gadamer, insegna a lungo storia dell'arte all'Università di Basilea, dove dirige un grande centro di ricerca sull'immagine.",
  idee:"Nel 1994 propone la «svolta iconica», l'idea che le immagini producano senso con mezzi propri e non siano semplici illustrazioni del linguaggio. Al centro sta la «differenza iconica», il contrasto fra la superficie materiale e ciò che vi appare, da cui nasce il significato visivo.",
  opere:["<em>Was ist ein Bild?</em> (a cura di), 1994","<em>Wie Bilder Sinn erzeugen</em>, 2007"]}},
eco:{nome:"Umberto Eco", date:"Alessandria, 1932 · Milano, 2016", moduli:["11-attrattori","13-didattica","14-tesi"], it:{
  ruolo:"Semiologo, filosofo e scrittore italiano",
  bio:"Si laurea a Torino con una tesi sull'estetica di Tommaso d'Aquino, lavora in Rai e in editoria, insegna semiotica a Bologna. Il successo mondiale del <em>Nome della rosa</em> lo rende uno degli intellettuali italiani più noti.",
  idee:"Con <em>Opera aperta</em> descrive l'opera come campo di letture possibili. Nella semiotica distingue il modello del dizionario, ordinato ad albero, da quello dell'enciclopedia, rete aperta di rimandi culturali che si riorganizza con l'uso e somiglia a un rizoma. Riflette anche sui limiti dell'interpretazione.",
  opere:["<em>Opera aperta</em>, 1962","<em>Trattato di semiotica generale</em>, 1975","<em>Semiotica e filosofia del linguaggio</em>, 1984","<em>I limiti dell'interpretazione</em>, 1990"]}},
bal:{nome:"Mieke Bal", date:"Heemstede, 1946", moduli:["11-attrattori"], it:{
  ruolo:"Teorica della cultura e videoartista olandese",
  bio:"Studia letteratura francese e comparata, insegna a lungo all'Università di Amsterdam, dove fonda una scuola di analisi culturale. Accanto alla teoria realizza film e installazioni.",
  idee:"Dalla narratologia passa all'analisi delle immagini e delle mostre. Il significato di un'opera si dispiega nel tempo, negli atti di lettura e riconoscimento di chi guarda; i concetti stessi «viaggiano» fra discipline e cambiano strada facendo.",
  opere:["<em>Narratology</em>, 1985","<em>Reading «Rembrandt»</em>, 1991","<em>Travelling Concepts in the Humanities</em>, 2002"]}},
nagarjuna:{nome:"Nāgārjuna", date:"India meridionale, c. 150 · 250", moduli:["11-attrattori"], it:{
  ruolo:"Filosofo buddhista indiano",
  bio:"Della sua vita si sa poco con certezza e la tradizione l'ha avvolta di leggende; è considerato il fondatore della scuola Madhyamaka, la «via di mezzo», e uno dei pensatori più influenti del buddhismo mahāyāna.",
  idee:"Nulla possiede un'essenza propria (<em>svabhāva</em>): ogni cosa esiste in dipendenza da cause, condizioni, parti e designazioni convenzionali. Questa origine dipendente coincide con la vacuità (<em>śūnyatā</em>), cioè l'assenza di un fondamento autonomo, da non confondere con il nulla. Anche la vacuità, avverte, è vuota.",
  opere:["<em>Mūlamadhyamakakārikā</em> (Stanze della via di mezzo)","<em>Vigrahavyāvartanī</em> (La confutazione delle obiezioni)"]}},
/* ---------- Modulo 12 · Dal deepfake al deeptrue ---------- */
peirce:{nome:"Charles S. Peirce", date:"Cambridge, Massachusetts, 1839 · Milford, 1914", moduli:["12-deeptrue"], it:{
  ruolo:"Filosofo, logico e scienziato americano",
  bio:"Lavora per trent'anni alla U.S. Coast Survey come geodeta, insegna per breve tempo alla Johns Hopkins e muore in povertà, lasciando migliaia di pagine inedite.",
  idee:"Fondatore del pragmatismo e della semiotica moderna. Il segno è una relazione a tre fra segno, oggetto e interpretante; secondo il rapporto con l'oggetto distingue l'icona (somiglianza), l'indice (connessione fisica o causale) e il simbolo (convenzione). La fotografia, per lui, è insieme icona e indice.",
  opere:["«How to Make Our Ideas Clear», 1878","<em>Collected Papers</em>, postumi, 1931-1958"]}},
krauss:{nome:"Rosalind Krauss", date:"Washington, 1941", moduli:["12-deeptrue"], it:{
  ruolo:"Critica e storica dell'arte americana",
  bio:"Formata a Harvard, scrive per «Artforum» e nel 1976 fonda la rivista «October»; insegna alla Columbia University.",
  idee:"Rilegge l'arte moderna e contemporanea con strumenti strutturalisti e semiotici. Nelle «Note sull'indice» mostra quanto l'arte degli anni Settanta lavori sulla traccia e sull'impronta, e fa della fotografia il modello di un segno indicale; critica inoltre il mito dell'originalità delle avanguardie.",
  opere:["«Notes on the Index», 1977","<em>L'originalità dell'avanguardia e altri miti modernisti</em>, 1985","<em>Celibi</em>, 1999"]}},
galton:{nome:"Francis Galton", date:"Birmingham, 1822 · Haslemere, 1911", moduli:["12-deeptrue"], it:{
  ruolo:"Statistico, esploratore e scienziato britannico",
  bio:"Cugino di Charles Darwin, viaggia in Africa, si occupa di meteorologia, di impronte digitali e di misurazione delle capacità umane.",
  idee:"Introduce concetti statistici come la correlazione e la regressione verso la media. Conia nel 1883 il termine «eugenetica» e promuove un programma di selezione della popolazione, le cui conseguenze storiche sono state tragiche. Con la fotografia composita sovrappone ritratti per estrarre «tipi» umani.",
  opere:["<em>Hereditary Genius</em>, 1869","«Composite Portraits», 1878","<em>Inquiries into Human Faculty</em>, 1883"]}},
steyerl:{nome:"Hito Steyerl", date:"Monaco di Baviera, 1966", moduli:["12-deeptrue"], it:{
  ruolo:"Artista, regista e saggista tedesca",
  bio:"Studia cinema a Tokyo e Monaco e filosofia a Vienna; insegna all'Università delle Arti di Berlino. I suoi video e installazioni sono esposti nei maggiori musei e biennali.",
  idee:"Analizza la circolazione delle immagini nel capitalismo digitale. La <em>poor image</em> è la copia degradata che circola liberamente, mentre la risoluzione diventa un segno di potere; più di recente ha descritto le immagini generate come «immagini medie», proiezioni statistiche di ciò che è già stato.",
  opere:["«In Defense of the Poor Image», 2009","<em>The Wretched of the Screen</em>, 2012","<em>Duty Free Art</em>, 2017","«Mean Images», 2023"]}},
gursel:{nome:"Zeynep Devrim Gürsel", date:"", moduli:["12-deeptrue"], it:{
  ruolo:"Antropologa dei media",
  bio:"Antropologa e regista, ha lavorato a lungo sul fotogiornalismo internazionale osservando da vicino agenzie e redazioni.",
  idee:"Studia sul campo le agenzie fotografiche e le redazioni, cioè l'apparato che sceglie quali immagini della cronaca vedremo. Redattori e intermediari costruiscono «finzioni formative», visualizzazioni del mondo leggibili e coerenti con le attese del pubblico, prima ancora che con i fatti.",
  opere:["<em>Image Brokers: Visualizing World News in the Age of Digital Circulation</em>, 2016"]}},
butler:{nome:"Judith Butler", date:"Cleveland, 1956", moduli:["12-deeptrue"], it:{
  ruolo:"Filosofa americana",
  bio:"Studia a Yale e insegna all'Università della California a Berkeley. È tra le voci più discusse della teoria critica contemporanea.",
  idee:"Nota per la teoria della performatività del genere, dopo il 2001 si occupa di vulnerabilità, lutto e violenza. Le «cornici» della guerra (fotografie, didascalie, istituzioni) decidono quali vite contano come vite e quali morti meritano lutto; quando le cornici circolano, possono però incrinarsi.",
  opere:["<em>Questione di genere</em>, 1990","<em>Vite precarie</em>, 2004","<em>Frames of War</em>, 2009"]}},
fontcuberta:{nome:"Joan Fontcuberta", date:"Barcellona, 1955", moduli:["12-deeptrue"], it:{
  ruolo:"Fotografo, artista e saggista spagnolo",
  bio:"Lavora a lungo nella comunicazione e insegna in diverse università; nel 2013 riceve il premio Hasselblad.",
  idee:"Da decenni costruisce finti archivi, animali inesistenti e cosmonauti mai esistiti per mettere alla prova la credulità verso la fotografia. Teorizza la «postfotografia», in cui le immagini si producono e circolano in quantità tale che conta la loro credibilità più della loro verità.",
  opere:["<em>Fauna</em>, con P. Formiguera, 1987","<em>Il bacio di Giuda</em>, 1997","<em>La furia delle immagini</em>, 2016"]}},
freund:{nome:"Gisèle Freund", date:"Berlino, 1908 · Parigi, 2000", moduli:["12-deeptrue"], it:{
  ruolo:"Fotografa e sociologa franco-tedesca",
  bio:"Studia sociologia a Francoforte, fugge dal nazismo nel 1933 e si stabilisce a Parigi, dove si laurea alla Sorbona. Ritrae a colori i grandi scrittori del Novecento, da Joyce a Virginia Woolf.",
  idee:"La sua tesi del 1936 è uno dei primi studi sociologici sulla fotografia: lega la diffusione del mezzo all'ascesa della borghesia e mostra come l'apparente oggettività dell'obiettivo dipenda sempre dallo sguardo di chi fotografa e dalle esigenze di chi pubblica.",
  opere:["<em>La photographie en France au dix-neuvième siècle</em>, 1936","<em>Fotografia e società</em>, 1974"]}},
didihuberman:{nome:"Georges Didi-Huberman", date:"Saint-Étienne, 1953", moduli:["12-deeptrue"], it:{
  ruolo:"Filosofo e storico dell'arte francese",
  bio:"Insegna all'École des hautes études en sciences sociales di Parigi; è autore di decine di libri sulle immagini e cura mostre.",
  idee:"Rilegge Warburg e la sopravvivenza delle forme e critica la storia dell'arte che riduce le immagini a ciò che sappiamo di esse. In <em>Immagini malgrado tutto</em> difende il valore delle quattro fotografie scattate dal Sonderkommando di Auschwitz, la cui imperfezione è inseparabile dalla loro forza di testimonianza.",
  opere:["<em>Davanti all'immagine</em>, 1990","<em>L'immagine insepolta</em>, 2002","<em>Immagini malgrado tutto</em>, 2003"]}},
manray:{nome:"Man Ray", date:"Filadelfia, 1890 · Parigi, 1976", moduli:["12-deeptrue"], it:{
  ruolo:"Artista e fotografo americano",
  bio:"Nato Emmanuel Radnitzky, partecipa al dadaismo newyorkese con Duchamp e nel 1921 si trasferisce a Parigi, dove entra nel gruppo surrealista e lavora anche come fotografo di moda e ritrattista.",
  idee:"Sperimenta con i rayogrammi, fotografie ottenute senza macchina posando oggetti sulla carta sensibile, e con la solarizzazione. Per lui la fotografia è un mezzo d'invenzione più che di registrazione, come mostra anche l'episodio del falso ritratto di Poiret raccontato nell'autobiografia.",
  opere:["<em>Champs délicieux</em>, 1922","<em>Le Violon d'Ingres</em>, 1924","<em>Autoritratto</em>, autobiografia, 1963"]}},
/* ---------- Modulo 13 · Imparare con le macchine ---------- */
kosmyna:{nome:"Nataliya Kosmyna", date:"Ricercatrice, MIT Media Lab", moduli:["13-didattica"], it:{
  ruolo:"Ricercatrice in interfacce cervello-computer",
  bio:"Lavora al MIT Media Lab, dove si occupa di interfacce cervello-computer e di misure neurofisiologiche dell'attenzione e dell'apprendimento.",
  idee:"Nel 2025 ha guidato lo studio <em>Your Brain on ChatGPT</em>, diffuso come preprint prima della revisione paritaria per timore, ha spiegato, che le scuole adottassero in fretta i chatbot. Il risultato più citato riguarda il calo di connettività e di memoria in chi scrive con l'IA; meno citato quello della quarta sessione, in cui l'IA usata dopo la stesura autonoma migliora i saggi senza intaccare la memoria.",
  opere:["Your Brain on ChatGPT: Accumulation of Cognitive Debt when Using an AI Assistant for Essay Writing Task, 2025 (con altri)"]}},
waever:{nome:"Ole Wæver", date:"Danimarca, 1960", moduli:["13-didattica"], it:{
  ruolo:"Politologo, studioso di relazioni internazionali",
  bio:"Professore all'Università di Copenaghen, è una delle figure principali della cosiddetta Scuola di Copenaghen negli studi sulla sicurezza.",
  idee:"Ha elaborato la teoria della <em>securitizzazione</em>; un tema diventa questione di sicurezza quando qualcuno lo presenta come una minaccia esistenziale e il pubblico accetta questa cornice, che giustifica allora misure straordinarie. Lo schema descrive bene il modo in cui molte notizie sull'IA vengono trasformate in emergenze.",
  opere:["Securitization and Desecuritization, 1995","Security. A New Framework for Analysis, 1998 (con B. Buzan e J. de Wilde)"]}},
bastani:{nome:"Hamsa Bastani", date:"Docente, Wharton School", moduli:["13-didattica"], it:{
  ruolo:"Studiosa di scienza delle decisioni e apprendimento automatico",
  bio:"Insegna alla Wharton School dell'Università della Pennsylvania e si occupa di apprendimento automatico applicato a sanità, politiche pubbliche ed educazione.",
  idee:"Con il suo gruppo ha condotto un grande esperimento in una scuola superiore turca, con quasi mille studenti di matematica. L'IA che dà le soluzioni migliora gli esercizi e peggiora l'esame; una versione istruita come tutor, con suggerimenti degli insegnanti, protegge in larga parte l'apprendimento.",
  opere:["Generative AI without guardrails can harm learning, PNAS, 2025 (con altri)"]}},
kestin:{nome:"Gregory Kestin", date:"Docente di fisica, Harvard", moduli:["13-didattica"], it:{
  ruolo:"Fisico e studioso di didattica",
  bio:"Insegna fisica all'Università di Harvard e si occupa di metodi didattici basati sull'apprendimento attivo.",
  idee:"Ha guidato uno studio randomizzato in cui un tutor basato su un modello linguistico, progettato con gli stessi principi della migliore didattica in aula, ha prodotto più apprendimento in meno tempo. La lezione che se ne ricava riguarda il progetto pedagogico più che la potenza del modello.",
  opere:["AI tutoring outperforms in-class active learning, Scientific Reports, 2025 (con altri)"]}},
ong:{nome:"Walter J. Ong", date:"Kansas City, 1912 · St. Louis, 2003", moduli:["13-didattica"], it:{
  ruolo:"Gesuita, studioso di letteratura e dei media",
  bio:"Allievo di Marshall McLuhan, ha insegnato a lungo alla Saint Louis University. Ha studiato la storia della retorica e il passaggio dalle culture orali a quelle della scrittura e della stampa.",
  idee:"Sostiene che la scrittura ristruttura la coscienza; la mente alfabetizzata pensa in modi che senza la scrittura sarebbero impossibili, persino quando si esprime a voce. Ogni tecnologia della parola cambia ciò che chiamiamo pensiero, e per questo il confronto con l'IA ha precedenti illustri.",
  opere:["Oralità e scrittura. Le tecnologie della parola, 1982","Ramus, Method, and the Decay of Dialogue, 1958"]}},
blair:{nome:"Ann Blair", date:"1961", moduli:["13-didattica"], it:{
  ruolo:"Storica della cultura e del libro",
  bio:"Insegna storia all'Università di Harvard e si occupa della cultura dotta della prima età moderna.",
  idee:"In <em>Too Much to Know</em> mostra che la sensazione di avere troppo da leggere precede di secoli internet; dotti medievali e rinascimentali hanno inventato indici, florilegi, compendi e schedari per orientarsi nell'abbondanza dei libri.",
  opere:["Too Much to Know. Managing Scholarly Information before the Modern Age, 2010"]}},
simon:{nome:"Herbert A. Simon", date:"Milwaukee, 1916 · Pittsburgh, 2001", moduli:["13-didattica"], it:{
  ruolo:"Economista, psicologo, pioniere dell'intelligenza artificiale",
  bio:"Ha insegnato alla Carnegie Mellon University. Premio Nobel per l'economia nel 1978, è stato anche uno dei fondatori dell'intelligenza artificiale simbolica, con il Logic Theorist e il General Problem Solver.",
  idee:"Ha introdotto il concetto di razionalità limitata. In un intervento del 1971 osserva che la ricchezza di informazione produce povertà di attenzione; il bene scarso diventa la capacità di scegliere che cosa leggere.",
  opere:["Il comportamento amministrativo, 1947","Le scienze dell'artificiale, 1969","Designing Organizations for an Information-Rich World, 1971"]}},
borges:{nome:"Jorge Luis Borges", date:"Buenos Aires, 1899 · Ginevra, 1986", moduli:["13-didattica"], it:{
  ruolo:"Scrittore e poeta argentino",
  bio:"Bibliotecario e poi direttore della Biblioteca nazionale argentina, ha scritto racconti, saggi e poesie che giocano con labirinti, specchi, enciclopedie e biblioteche.",
  idee:"Nella <em>Biblioteca di Babele</em> immagina una biblioteca che contiene tutte le combinazioni possibili di lettere, e quindi ogni libro scritto e scrivibile, quasi tutti illeggibili. È diventata un'immagine ricorrente per pensare lo spazio delle possibilità di un modello generativo.",
  opere:["Finzioni, 1944","L'Aleph, 1949","Altre inquisizioni, 1952"]}},
williams:{nome:"Raymond Williams", date:"Pandy, 1921 · Saffron Walden, 1988", moduli:["13-didattica"], it:{
  ruolo:"Critico e teorico della cultura gallese",
  bio:"Docente a Cambridge, è tra i fondatori dei cultural studies britannici. Ha scritto di letteratura, televisione, linguaggio e politica.",
  idee:"Rileggendo il rapporto marxiano fra base e sovrastruttura distingue due sensi di «determinazione»; la fissazione di limiti e l'esercizio di pressioni, da un lato, e la prefigurazione completa di un contenuto, dall'altro. Una tecnologia nasce in un contesto che la spinge in certe direzioni, senza fissarne ogni uso futuro.",
  opere:["Cultura e società, 1958","Televisione, 1974","Marxismo e letteratura, 1977"]}},
/* ---------- Modulo 5 · Chi l'ha fatto? (seconda parte) e modulo 4 ---------- */
tolstoj:{nome:"Lev Tolstoj", date:"Jasnaja Poljana, 1828 · Astapovo, 1910", moduli:["05-chi"], it:{
  ruolo:"Scrittore e pensatore russo",
  bio:"Autore di <em>Guerra e pace</em> e di <em>Anna Karenina</em>, dagli anni Ottanta dell'Ottocento attraversa una crisi religiosa che lo porta a un cristianesimo radicale, non violento e ostile alle istituzioni.",
  idee:"In <em>Che cos'è l'arte?</em> definisce l'arte come la trasmissione di un sentimento provato da chi crea, che contagia chi riceve l'opera. Il valore dipende dalla sincerità e dalla comunicabilità di quel sentimento, e gran parte dell'arte colta del suo tempo gli appare falsa.",
  opere:["Guerra e pace (1869)","Anna Karenina (1877)","Che cos'è l'arte? (1897)"]}},
collingwood:{nome:"Robin G. Collingwood", date:"Cartmel Fell, 1889 · Coniston, 1943", moduli:["05-chi"], it:{
  ruolo:"Filosofo, storico e archeologo britannico",
  bio:"Insegna a Oxford metafisica e filosofia, e lavora come archeologo della Britannia romana. Vicino all'idealismo di Croce, che traduce in inglese.",
  idee:"Distingue l'arte vera dall'artigianato e dall'intrattenimento. L'arte è espressione di un'emozione, che l'artista non conosce in anticipo e chiarisce proprio mentre la esprime; il pubblico partecipa ricreando a sua volta quell'esperienza.",
  opere:["The Principles of Art (1938)","The Idea of History (1946)"]}},
young:{nome:"Edward Young", date:"Upham, 1683 · Welwyn, 1765", moduli:["05-chi"], it:{
  ruolo:"Poeta e saggista inglese",
  bio:"Ecclesiastico, celebre in tutta Europa per le <em>Notti</em>, un lungo poema meditativo sulla morte che anticipa il gusto preromantico.",
  idee:"Nelle <em>Congetture sulla composizione originale</em> oppone l'opera originale, che cresce spontanea come una pianta dalla radice del genio, all'imitazione fabbricata con materiali altrui. Il testo influenza molto lo Sturm und Drang e l'idea romantica di originalità.",
  opere:["Le notti (1742-1745)","Conjectures on Original Composition (1759)"]}},
kant:{nome:"Immanuel Kant", date:"Königsberg, 1724 · 1804", moduli:["05-chi"], it:{
  ruolo:"Filosofo tedesco",
  bio:"Trascorre la vita a Königsberg, dove insegna logica e metafisica. Con le tre <em>Critiche</em> ridisegna i confini della conoscenza, della morale e del giudizio.",
  idee:"Nella <em>Critica del giudizio</em> definisce il genio come il talento innato attraverso cui la natura dà la regola all'arte. Il genio produce opere esemplari senza poter spiegare come, e per questo la sua capacità non si può insegnare.",
  opere:["Critica della ragion pura (1781)","Critica della ragion pratica (1788)","Critica del giudizio (1790)"]}},
nochlin:{nome:"Linda Nochlin", date:"New York, 1931 · 2017", moduli:["05-chi"], it:{
  ruolo:"Storica dell'arte statunitense",
  bio:"Studiosa del realismo ottocentesco, insegna al Vassar College, a Yale e all'Institute of Fine Arts di New York. È fra le fondatrici della storia dell'arte femminista.",
  idee:"Nel saggio del 1971 sposta la domanda sull'assenza di grandi artiste dalle presunte capacità individuali alle istituzioni: accademie, accesso al nudo dal vero, committenze, educazione. Il mito del genio appare così una costruzione sociale.",
  opere:["Why Have There Been No Great Women Artists? (1971)","Realism (1971)","Women, Art, and Power (1988)"]}},
glaveanu:{nome:"Vlad Glăveanu", date:"", moduli:["05-chi"], it:{
  ruolo:"Psicologo culturale",
  bio:"Di origine romena, ha lavorato in Danimarca, Norvegia, Svizzera e Irlanda, ed è fra i principali studiosi di psicologia culturale della creatività.",
  idee:"Propone di studiare la creatività come un fenomeno distribuito, che emerge dalle relazioni fra chi crea, i pubblici, gli artefatti ereditati e le possibilità materiali e culturali, invece di cercarla dentro un individuo o in un oggetto.",
  opere:["Distributed Creativity (2014)","The Possible (2020)"]}},
latour:{nome:"Bruno Latour", date:"Beaune, 1947 · Parigi, 2022", moduli:["05-chi"], it:{
  ruolo:"Filosofo, sociologo e antropologo francese",
  bio:"Studia i laboratori scientifici come un etnografo, insegna all'École des Mines e a Sciences Po. Negli ultimi anni si dedica all'ecologia politica.",
  idee:"Con la teoria dell'attore-rete descrive ogni azione come l'effetto di una rete di attori umani e non umani, microbi, strumenti, testi, istituzioni. La capacità di agire si distribuisce lungo i nodi e non risiede in un centro unico.",
  opere:["La vita di laboratorio (1979, con Steve Woolgar)","Non siamo mai stati moderni (1991)","Riassemblare il sociale (2005)"]}},
gell:{nome:"Alfred Gell", date:"Londra, 1945 · 1997", moduli:["05-chi"], it:{
  ruolo:"Antropologo britannico",
  bio:"Lavora sul campo in Papua Nuova Guinea e insegna alla London School of Economics.",
  idee:"In <em>Art and Agency</em> propone un'antropologia dell'arte centrata sull'azione invece che sul significato o sulla bellezza. Gli oggetti agiscono come agenti secondari, che trasmettono e orientano intenzioni di altri, e producono effetti su chi li incontra.",
  opere:["The Anthropology of Time (1992)","Art and Agency (1998)"]}},
clark:{nome:"Andy Clark", date:"1957", moduli:["05-chi"], it:{
  ruolo:"Filosofo della mente britannico",
  bio:"Ha insegnato a Sussex, Washington University ed Edimburgo; lavora fra filosofia, scienze cognitive e intelligenza artificiale.",
  idee:"Con David Chalmers formula la tesi della mente estesa: quando un supporto esterno, un taccuino o un dispositivo, svolge in modo affidabile una funzione cognitiva, fa parte del sistema che pensa. Gli esseri umani sono per lui cyborg nati.",
  opere:["The Extended Mind (1998, con David Chalmers)","Natural-Born Cyborgs (2003)","Surfing Uncertainty (2016)"]}},
vaccari:{nome:"Franco Vaccari", date:"Modena, 1936", moduli:["05-chi"], it:{
  ruolo:"Artista e teorico della fotografia",
  bio:"Fra i protagonisti dell'arte concettuale italiana. Alla Biennale di Venezia del 1972 installa una cabina per fototessere e invita il pubblico a lasciare il proprio ritratto sulle pareti.",
  idee:"Parla di un inconscio tecnologico: la macchina fotografica struttura l'immagine secondo concetti di spazio, tempo e rappresentazione propri della cultura che l'ha prodotta, anche quando chi scatta non decide nulla.",
  opere:["Esposizione in tempo reale n. 4 (1972)","Fotografia e inconscio tecnologico (1979)"]}},
flusser:{nome:"Vilém Flusser", date:"Praga, 1920 · Bor u Tachova, 1991", moduli:["05-chi"], it:{
  ruolo:"Filosofo dei media",
  bio:"Ebreo praghese, fugge dal nazismo e vive a lungo in Brasile, poi in Francia. Scrive in ceco, portoghese, tedesco, inglese e francese.",
  idee:"Descrive la fotocamera come un apparato dotato di un programma: il fotografo gioca dentro le possibilità previste dalla macchina, e le immagini tecniche sono concetti tradotti in superfici.",
  opere:["Per una filosofia della fotografia (1983)","Immagini (1985)"]}},
watts:{nome:"Alan Watts", date:"Chislehurst, 1915 · Mill Valley, 1973", moduli:["05-chi"], it:{
  ruolo:"Scrittore e divulgatore britannico",
  bio:"Trasferitosi negli Stati Uniti, diventa uno dei più noti interpreti occidentali del buddhismo zen e del taoismo, attraverso libri, conferenze e programmi radiofonici.",
  idee:"Insiste sull'illusione dell'io separato e sul carattere processuale della realtà. Nell'arte orientale vede un modo di fare in cui la mano, lo strumento e il materiale collaborano invece di essere dominati.",
  opere:["La via dello zen (1957)","The Book (1966)"]}},
strachey:{nome:"Christopher Strachey", date:"Hampstead, 1916 · Oxford, 1975", moduli:["04-fare-arte"], it:{
  ruolo:"Informatico britannico",
  bio:"Insegnante di scuola, si appassiona ai calcolatori e lavora con Alan Turing sul Ferranti Mark 1 di Manchester. Diventerà professore di computazione a Oxford.",
  idee:"Scrive uno dei primi programmi per giocare a dama e, nel 1952, un generatore di lettere d'amore che combina parole da elenchi in un modello fisso. È considerato uno dei primi esempi di letteratura elettronica. Fonda con Dana Scott la semantica denotazionale.",
  opere:["Generatore di lettere d'amore (1952)","Fundamental Concepts in Programming Languages (1967)"]}},
balestrini:{nome:"Nanni Balestrini", date:"Milano, 1935 · Roma, 2019", moduli:["04-fare-arte"], it:{
  ruolo:"Poeta, scrittore e artista visivo",
  bio:"Fra i Novissimi e fondatori del Gruppo 63, attivo nella sinistra extraparlamentare negli anni Settanta, poi esule in Francia.",
  idee:"Con <em>Tape Mark I</em> usa nel 1961 un calcolatore IBM per ricombinare versi di testi diversi; nel romanzo <em>Tristano</em> ogni copia stampata è diversa dalle altre. La combinatoria diventa per lui un modo di sottrarre il testo all'io lirico.",
  opere:["Tape Mark I (1961)","Tristano (1966)","Vogliamo tutto (1971)"]}},
calvino:{nome:"Italo Calvino", date:"Santiago de las Vegas, 1923 · Siena, 1985", moduli:["04-fare-arte"], it:{
  ruolo:"Scrittore italiano",
  bio:"Partigiano, redattore Einaudi, vive a lungo a Parigi dove frequenta l'OuLiPo. Passa dal neorealismo alla trilogia fantastica e alla letteratura combinatoria.",
  idee:"In <em>Cibernetica e fantasmi</em> immagina una macchina capace di scrivere letteratura per combinazione e ne trae una lezione sulla letteratura stessa, gioco combinatorio di elementi dati in cui l'autore perde il ruolo di demiurgo.",
  opere:["Le città invisibili (1972)","Il castello dei destini incrociati (1973)","Se una notte d'inverno un viaggiatore (1979)","Una pietra sopra (1980)"]}},
vanmeegeren:{nome:"Han van Meegeren", date:"Deventer, 1889 · Amsterdam, 1947", moduli:["05-chi"], it:{
  ruolo:"Pittore e falsario olandese",
  bio:"Pittore tradizionalista ignorato dalla critica, negli anni Trenta e Quaranta dipinge falsi Vermeer e de Hooch venduti a musei e collezionisti, fra cui Göring. Processato nel 1947, muore poco dopo la condanna.",
  idee:"Il suo caso è diventato un esempio classico in estetica: le stesse tele ammirate come capolavori furono disprezzate appena se ne conobbe l'autore, e ci si chiede se quel cambiamento riguardi l'opera o soltanto il nostro rapporto con essa.",
  opere:["La cena in Emmaus (1937)","Cristo e l'adultera (1942)"]}},
/* ---------- Moduli 4, 6 e 8 · aggiunte del riordino ---------- */
navas:{nome:"Eduardo Navas", date:"Stati Uniti", moduli:["04-fare-arte"], it:{
  ruolo:"Teorico del remix e studioso di media",
  bio:"Insegna arte e media digitali alla Pennsylvania State University, dove applica i metodi della cultural analytics e delle digital humanities. Ha fondato la Net Art Review e ha curato alcune delle principali raccolte di studi sul remix.",
  idee:"Vede nel remix la struttura comune di musica, immagini e testi nell'epoca digitale. Con l'IA propone la nozione di metacreatività: il processo creativo si estende a sistemi non umani, e chi crea imposta i parametri di un processo che in parte si svolge da sé.",
  opere:["Remix Theory (2012)","Art, Media Design, and Postproduction (2018)","The Rise of Metacreativity (2023)"]}},
condorcet:{nome:"Nicolas de Condorcet", date:"Ribemont, 1743 · Bourg-la-Reine, 1794", moduli:["06-copia"], it:{
  ruolo:"Matematico, filosofo e uomo politico",
  bio:"Segretario dell'Accademia delle scienze, deputato durante la Rivoluzione francese, girondino. Proscritto durante il Terrore, muore in carcere poco dopo l'arresto.",
  idee:"Sostiene il progresso indefinito dello spirito umano attraverso l'istruzione pubblica e la libera circolazione del sapere. Ritiene che i privilegi sui libri ostacolino quella circolazione e che le idee mal si prestino a essere oggetto di proprietà.",
  opere:["Frammenti sulla libertà di stampa (1776)","Abbozzo di un quadro storico dei progressi dello spirito umano (1795)"]}},
boyle:{nome:"James Boyle", date:"Scozia, 1959", moduli:["06-copia"], it:{
  ruolo:"Giurista, studioso della proprietà intellettuale",
  bio:"Insegna alla Duke University, dove ha fondato il Center for the Study of the Public Domain. È stato fra i primi membri del consiglio di Creative Commons e ha fondato Science Commons.",
  idee:"Descrive l'espansione della proprietà intellettuale come un secondo movimento delle recinzioni, che chiude il patrimonio comune delle idee. Difende il pubblico dominio come condizione dell'innovazione e della cultura, al pari di ciò che è protetto.",
  opere:["Shamans, Software and Spleens (1996)","The Public Domain (2008)","The Line (2024)"]}},
lessig:{nome:"Lawrence Lessig", date:"Rapid City, 1961", moduli:["06-copia"], it:{
  ruolo:"Giurista e attivista",
  bio:"Professore a Harvard, ha difeso davanti alla Corte suprema statunitense la causa contro il prolungamento del copyright del 1998, perdendola. Nel 2001 ha contribuito a fondare Creative Commons.",
  idee:"Sostiene che la cultura libera si nutre del riuso e che un copyright troppo esteso trasforma una cultura di lettura e scrittura in una cultura di sola lettura. Le licenze aperte servono a restituire agli autori la scelta di quali diritti trattenere.",
  opere:["Code (1999)","Free Culture (2004)","Remix (2008)"]}},
elbakyan:{nome:"Alexandra Elbakyan", date:"Almaty, 1988", moduli:["06-copia"], it:{
  ruolo:"Programmatrice, fondatrice di Sci-Hub",
  bio:"Studentessa di neuroscienze in Kazakistan, nel 2011 crea Sci-Hub per accedere agli articoli scientifici protetti da paywall. Le cause intentate dagli editori la costringono a vivere lontana dagli Stati Uniti e dall'Europa.",
  idee:"Considera l'accesso alla conoscenza scientifica un diritto e i paywall una barriera ingiusta, soprattutto per i ricercatori dei paesi più poveri. Sci-Hub è diventato il simbolo della disobbedienza civile nell'editoria accademica.",
  opere:["Sci-Hub (dal 2011)"]}},
swartz:{nome:"Aaron Swartz", date:"Highland Park, 1986 · New York, 2013", moduli:["06-copia"], it:{
  ruolo:"Programmatore e attivista",
  bio:"Da adolescente partecipa alla definizione di RSS e collabora all'infrastruttura di Creative Commons; è fra i primi sviluppatori di Reddit. Incriminato per aver scaricato milioni di articoli da JSTOR attraverso la rete del MIT, muore nel 2013, prima del processo.",
  idee:"Sostiene che il sapere, soprattutto quello prodotto con fondi pubblici, non possa essere proprietà privata, e che chi vi ha accesso abbia il dovere di condividerlo. Il suo caso ha reso visibile la sproporzione fra le pene previste e il danno.",
  opere:["Guerilla Open Access Manifesto (2008)"]}},
adorno:{nome:"Theodor W. Adorno", date:"Francoforte, 1903 · Visp, 1969", moduli:["08-zona-media"], it:{
  ruolo:"Filosofo, sociologo e musicologo",
  bio:"Esponente della Scuola di Francoforte, esule negli Stati Uniti durante il nazismo, torna in Germania nel dopoguerra e dirige l'Istituto per la ricerca sociale.",
  idee:"Con Max Horkheimer descrive l'industria culturale come un sistema che produce merci standardizzate e organizza il gusto del pubblico in categorie prevedibili. È severo con le forme popolari, dal jazz al cinema, giudizio oggi molto discusso.",
  opere:["Dialettica dell'illuminismo, con Horkheimer (1947)","Minima moralia (1951)","Teoria estetica (1970)"]}},
aristotele:{nome:"Aristotele", date:"Stagira, 384 · Calcide, 322 a.C.", moduli:["12-deeptrue"], it:{
  ruolo:"Filosofo greco",
  bio:"Entra giovanissimo nell'Accademia di Platone e vi resta vent'anni; più tardi fonda ad Atene il Liceo. I suoi scritti conservati sono appunti di lezione, densi e privi di ornamento.",
  idee:"Nella <em>Poetica</em> rovescia il giudizio platonico sull'imitazione. Imitare è un'attitudine naturale dell'essere umano, che impara imitando e prova piacere nel riconoscere; per questo guardiamo volentieri la riproduzione accurata di cose che, viste dal vero, ci ripugnerebbero. La tragedia è imitazione di un'azione, e produce negli spettatori pietà e terrore fino alla loro catarsi, un termine su cui si discute da secoli.",
  opere:["Poetica","Retorica","Politica, libro VIII"]}},
james:{nome:"William James", date:"New York, 1842 · Chocorua, 1910", moduli:["12-deeptrue"], it:{
  ruolo:"Filosofo e psicologo statunitense",
  bio:"Fratello del romanziere Henry James, studia medicina, insegna a Harvard anatomia, psicologia e poi filosofia. I suoi <em>Principi di psicologia</em> sono uno dei testi fondativi della disciplina.",
  idee:"Rende popolare il pragmatismo, che aveva preso da Peirce dandogli un'impronta più personale. Una credenza è vera se ci guida con successo nell'esperienza e regge alla verifica; la verità diventa qualcosa che accade a un'idea, che si rende vera mettendosi alla prova.",
  opere:["Principi di psicologia, 1890","Pragmatismo, 1907","Il significato della verità, 1909"]}},
gettier:{nome:"Edmund Gettier", date:"Baltimora, 1927 · Amherst, 2021", moduli:["12-deeptrue"], it:{
  ruolo:"Filosofo statunitense",
  bio:"Insegna a lungo all'Università del Massachusetts ad Amherst. È noto quasi soltanto per un articolo di tre pagine, scritto, secondo la leggenda accademica, per avere qualcosa da pubblicare.",
  idee:"Mostra con due controesempi che una credenza può essere vera e giustificata senza essere conoscenza, perché è vera per caso. La definizione di conoscenza come credenza vera giustificata, che si faceva risalire a Platone, non è più bastata, e la discussione sulle condizioni da aggiungere dura ancora.",
  opere:["Is Justified True Belief Knowledge?, 1963"]}},
goldman:{nome:"Alvin Goldman", date:"New York, 1938", moduli:["12-deeptrue"], it:{
  ruolo:"Filosofo statunitense",
  bio:"Insegna a lungo all'Università dell'Arizona e poi alla Rutgers. È uno dei fondatori dell'epistemologia contemporanea che dialoga con le scienze cognitive e con lo studio sociale della conoscenza.",
  idee:"Propone l'affidabilismo; una credenza è giustificata se nasce da un processo cognitivo che di regola produce credenze vere, come una buona vista in buona luce. Rende celebre l'esempio dei finti fienili, in cui un processo affidabile in un ambiente ingannevole produce una credenza vera che non è conoscenza.",
  opere:["Discrimination and Perceptual Knowledge, 1976","What Is Justified Belief?, 1979","Knowledge in a Social World, 1999"]}},
sontag:{nome:"Susan Sontag", date:"New York, 1933 · New York, 2004", moduli:["12-deeptrue"], it:{
  ruolo:"Saggista, scrittrice e regista statunitense",
  bio:"Scrive di letteratura, cinema, fotografia, malattia e politica, e diventa una delle figure pubbliche più discusse della cultura americana. Nel 1993 mette in scena <em>Aspettando Godot</em> nella Sarajevo assediata.",
  idee:"Nei saggi sulla fotografia osserva che ogni foto porta con sé la pretesa che quella cosa sia stata davanti all'obiettivo, e che proprio per questo può insieme documentare il dolore ed estetizzarlo. Decenni dopo, in <em>Davanti al dolore degli altri</em>, rivede in parte la tesi che le immagini ripetute anestetizzino chi guarda.",
  opere:["Sulla fotografia, 1977","Davanti al dolore degli altri, 2003"]}},
bazin:{nome:"André Bazin", date:"Angers, 1918 · Nogent-sur-Marne, 1958", moduli:["12-deeptrue"], it:{
  ruolo:"Critico e teorico del cinema francese",
  bio:"Animò i cineclub nella Parigi del dopoguerra e nel 1951 fondò i Cahiers du cinéma, la rivista da cui uscirono i registi della Nouvelle Vague. Morì a quarant'anni, alla vigilia delle riprese dei Quattrocento colpi di Truffaut, che gli dedicò il film.",
  idee:"Vede nella fotografia e nel cinema la nascita di un'immagine prodotta da un processo automatico, legata fisicamente a ciò che ritrae. Per questo difende il realismo del neorealismo italiano e di Renoir, il piano sequenza e la profondità di campo, contro il montaggio che costruisce il senso.",
  opere:["Ontologia dell'immagine fotografica, 1945","Che cosa è il cinema?, 1958-1962"]}},
/* ---------- Modulo 14 · Una tesi con (e senza) l'IA ---------- */
zou:{nome:"James Zou", date:"Docente, Università di Stanford", moduli:["14-tesi"], it:{
  ruolo:"Informatico, ricercatore di apprendimento automatico",
  bio:"Insegna Biomedical Data Science a Stanford, con affiliazioni in informatica e ingegneria elettrica. Lavora sull'affidabilità dei sistemi di apprendimento automatico e sulle loro applicazioni in biologia e medicina.",
  idee:"Con Weixin Liang e altri ha mostrato nel 2023 che i rilevatori di testo generato scambiano per prodotti da una macchina più della metà dei temi scritti da studenti non madrelingua, perché misurano la prevedibilità della prosa; arricchendo il lessico degli stessi temi l'errore quasi scompare. Ne ha tratto un invito esplicito a non usare i rilevatori in ambito educativo.",
  opere:["«GPT detectors are biased against non-native English writers», <em>Patterns</em>, 2023 (con W. Liang, M. Yuksekgonul, Y. Mao, E. Wu)"]}},
};

/* ---------- pannello laterale (non serve modificare oltre questa riga) ---------- */
(function(){
const css=`.scheda{position:fixed;inset:0;z-index:50;display:flex;justify-content:flex-end;visibility:hidden;pointer-events:none}
.scheda.open{visibility:visible;pointer-events:auto}
.scheda .veil{position:absolute;inset:0;background:color-mix(in srgb,var(--ink) 30%,transparent);opacity:0;transition:opacity .3s}
.scheda.open .veil{opacity:1}
.scheda article{position:relative;width:min(100%,560px);height:100%;overflow:auto;background:var(--bg);border-left:3px solid var(--ink);
  padding:calc(env(safe-area-inset-top,0px) + 1.6em) clamp(1.2em,4vw,2.4em) 3em;display:flex;flex-direction:column;gap:1em;
  transform:translateX(100%);transition:transform .45s cubic-bezier(.2,.8,.2,1);font-size:clamp(17px,1vw + 11px,20px)}
.scheda.open article{transform:none}
.scheda h2{font-size:clamp(2rem,4vw,3rem)}
.scheda .x{all:unset;cursor:pointer;align-self:flex-end;font-family:var(--mono);font-size:.7em;letter-spacing:.08em;text-transform:uppercase;border:1.5px solid var(--ink);border-radius:999px;padding:.35em .9em}
.scheda h4{margin:.6em 0 0;font-family:var(--mono);font-size:.66em;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--soft)}
.scheda ul{margin:0;padding-left:1.1em;display:flex;flex-direction:column;gap:.25em;font-size:.9em}
.scheda .dt{font-family:var(--mono);font-size:.72em;color:var(--soft)}
@media (prefers-reduced-motion:reduce){.scheda article,.scheda .veil{transition:none}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const el=document.createElement('div');el.className='scheda';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');
el.innerHTML='<div class="veil"></div><article tabindex="-1"></article>';document.body.appendChild(el);
const art=el.querySelector('article');let back=null;
const L={it:{close:'Chiudi',bio:'Vita',idee:'Idee',opere:'Opere principali'},en:{close:'Close',bio:'Life',idee:'Ideas',opere:'Main works'}};
function lang(){return (window.SITE&&SITE.lang&&SITE.lang())||(document.body.classList.contains('en')?'en':'it')}
function open(id,from){const P=PEOPLE[id];if(!P)return;const l=lang(),t=P[l]||P.it,s=L[l]||L.it;back=from||null;
  art.innerHTML=`<button class="x">${s.close} ✕</button><span class="label">${t.ruolo}</span><h2>${P.nome}</h2>${P.date?`<span class="dt">${P.date}</span>`:''}
  <h4>${s.bio}</h4><p>${t.bio}</p><h4>${s.idee}</h4><p>${t.idee}</p>${t.opere&&t.opere.length?`<h4>${s.opere}</h4><ul>${t.opere.map(o=>`<li>${o}</li>`).join('')}</ul>`:''}`;
  el.classList.add('open');art.scrollTop=0;art.focus();art.querySelector('.x').onclick=close}
function close(){el.classList.remove('open');if(back)back.focus()}
el.querySelector('.veil').onclick=close;
addEventListener('keydown',e=>{if(e.key=='Escape'&&el.classList.contains('open'))close()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b){e.preventDefault();open(b.dataset.p,b)}});
/* collega da sé i titoli delle tavole che coincidono con un nome (modulo 1) */
const byName={};for(const k in PEOPLE)byName[PEOPLE[k].nome]=k;
document.querySelectorAll('h3').forEach(h=>{const k=byName[h.textContent.trim()];if(k&&!h.querySelector('[data-p]')){
  h.innerHTML=`<button class="p" data-p="${k}">${h.textContent.trim()}</button>`;}});
if(!document.querySelector('style[data-p-style]')){const s2=document.createElement('style');s2.dataset.pStyle='';
  s2.textContent='.p{all:unset;cursor:pointer;border-bottom:1.5px dotted currentColor}.p:hover,.p:focus-visible{background:var(--ghost)}';document.head.appendChild(s2)}
window.SCHEDE={open,PEOPLE};
})();
