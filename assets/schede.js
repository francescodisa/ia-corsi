/* =====================================================================
   SCHEDE DEI PENSATORI
   Un'unica fonte per tutti i moduli. Per aggiungere una persona basta una voce
   in PEOPLE; nel testo dei moduli il nome diventa cliccabile così:
     <button class="p" data-p="benjamin">Walter Benjamin</button>
   Nel modulo 1 i titoli delle tavole (h3) vengono collegati da soli se coincidono con "nome".
   Ogni voce ha un blocco "it" e un blocco "en" con gli stessi campi; nel blocco "en" un campo "nome"
   sostituisce il nome quando in inglese cambia (Aristotle, Plato).
   moduli: i file dei moduli in cui la persona compare (per l'indice).
   ===================================================================== */
const PEOPLE = {
/* ---------- Modulo 1 · Dall'I Ching ai LLM ---------- */
llull:{nome:"Ramon Llull", date:"Maiorca, c. 1232 · 1316", moduli:["01-storia"], it:{
  ruolo:"Filosofo, teologo e missionario catalano",
  bio:"Cortigiano a Maiorca, a circa trent'anni abbandona la vita mondana dopo una serie di visioni e dedica il resto dell'esistenza alla conversione di musulmani ed ebrei. Studia l'arabo, scrive in catalano, latino e arabo, e viaggia a lungo nel Mediterraneo.",
  idee:"La sua <em>Ars</em> parte da un piccolo numero di principi (gli attributi divini, indicati con lettere) e li combina in modo sistematico con figure e dischi rotanti, così che ogni combinazione diventi una proposizione da discutere. L'idea che il ragionamento si possa ridurre a combinazione regolata di simboli passa attraverso di lui fino a Leibniz.",
  opere:["Ars magna (Ars generalis ultima), 1305–1308","Libro del gentile e dei tre savi, c. 1274"]}, en:{
  ruolo:"Catalan philosopher, theologian and missionary",
  bio:"A courtier in Majorca, at about thirty he abandoned worldly life after a series of visions and devoted the rest of his existence to converting Muslims and Jews. He studied Arabic, wrote in Catalan, Latin and Arabic, and travelled widely around the Mediterranean.",
  idee:"His <em>Ars</em> starts from a small number of principles (the divine attributes, indicated by letters) and combines them systematically with figures and rotating discs, so that every combination becomes a proposition to be discussed. The idea that reasoning can be reduced to the rule-governed combination of symbols passes through him all the way to Leibniz.",
  opere:["Ars magna (Ars generalis ultima), 1305–1308","Book of the Gentile and the Three Wise Men, c. 1274"]}},
kircher:{nome:"Athanasius Kircher", date:"Geisa, 1602 · Roma, 1680", moduli:["01-storia"], it:{
  ruolo:"Gesuita, erudito enciclopedico",
  bio:"Professore al Collegio Romano, si occupa di quasi tutto, dai geroglifici egizi alla geologia, dal magnetismo alla musica, e raccoglie un celebre museo di curiosità. Molte sue teorie si sono rivelate infondate, ma la sua opera è un repertorio dell'immaginazione barocca.",
  idee:"Nella <em>Musurgia universalis</em> propone strumenti combinatori che permettono di comporre musica seguendo tabelle e regole, senza competenze musicali. Vi si trova l'intuizione che una parte del lavoro creativo possa essere delegata a una procedura.",
  opere:["Musurgia universalis, 1650","Oedipus Aegyptiacus, 1652–1654","Ars magna sciendi, 1669"]}, en:{
  ruolo:"Jesuit, encyclopedic scholar",
  bio:"A professor at the Collegio Romano, he dealt with almost everything, from Egyptian hieroglyphs to geology, from magnetism to music, and assembled a famous museum of curiosities. Many of his theories proved unfounded, but his work is a repertoire of the Baroque imagination.",
  idee:"In the <em>Musurgia universalis</em> he proposed combinatorial devices that allowed music to be composed by following tables and rules, without any musical skill. In it we find the intuition that part of creative work can be delegated to a procedure.",
  opere:["Musurgia universalis, 1650","Oedipus Aegyptiacus, 1652–1654","Ars magna sciendi, 1669"]}},
hobbes:{nome:"Thomas Hobbes", date:"Westport, 1588 · Hardwick Hall, 1679", moduli:["01-storia"], it:{
  ruolo:"Filosofo inglese",
  bio:"Precettore della famiglia Cavendish, attraversa la guerra civile inglese e passa un decennio in esilio a Parigi. È noto soprattutto per la teoria politica del <em>Leviatano</em>, lo Stato sovrano che pone fine alla guerra di tutti contro tutti.",
  idee:"Hobbes descrive il pensiero in termini meccanici e afferma che ragionare equivale a calcolare, cioè a sommare e sottrarre nomi e concetti. È una delle formulazioni moderne più nette dell'idea che il pensiero sia computazione.",
  opere:["Leviatano, 1651","De corpore, 1655"]}, en:{
  ruolo:"English philosopher",
  bio:"Tutor to the Cavendish family, he lived through the English Civil War and spent a decade in exile in Paris. He is known above all for the political theory of <em>Leviathan</em>, the sovereign state that puts an end to the war of all against all.",
  idee:"Hobbes describes thought in mechanical terms and states that reasoning amounts to reckoning, that is, adding and subtracting names and concepts. It is one of the sharpest modern formulations of the idea that thought is computation.",
  opere:["Leviathan, 1651","De corpore, 1655"]}},
leibniz:{nome:"Gottfried Wilhelm Leibniz", date:"Lipsia, 1646 · Hannover, 1716", moduli:["01-storia"], it:{
  ruolo:"Filosofo, matematico, diplomatico",
  bio:"Bibliotecario e consigliere della casa di Hannover, inventa il calcolo infinitesimale indipendentemente da Newton e costruisce una calcolatrice meccanica capace di moltiplicare. Corrisponde con mezza Europa, compresi i gesuiti in Cina.",
  idee:"Sogna una <em>characteristica universalis</em>, una lingua di simboli in cui ogni concetto abbia un segno, e un <em>calculus ratiocinator</em> per risolvere le dispute calcolando. Descrive l'aritmetica binaria e nel 1703 nota che gli esagrammi dell'I Ching, nell'ordine attribuito a Fu Xi, contano da 0 a 63.",
  opere:["Dissertatio de arte combinatoria, 1666","Explication de l'arithmétique binaire, 1703","Monadologia, 1714"]}, en:{
  ruolo:"Philosopher, mathematician, diplomat",
  bio:"Librarian and counsellor to the House of Hanover, he invented the infinitesimal calculus independently of Newton and built a mechanical calculator capable of multiplication. He corresponded with half of Europe, including the Jesuits in China.",
  idee:"He dreamed of a <em>characteristica universalis</em>, a language of symbols in which every concept would have a sign, and a <em>calculus ratiocinator</em> to settle disputes by calculating. He described binary arithmetic and in 1703 noted that the hexagrams of the I Ching, in the order attributed to Fu Xi, count from 0 to 63.",
  opere:["Dissertatio de arte combinatoria, 1666","Explication de l'arithmétique binaire, 1703","Monadology, 1714"]}},
swift:{nome:"Jonathan Swift", date:"Dublino, 1667 · 1745", moduli:["01-storia"], it:{
  ruolo:"Scrittore satirico irlandese",
  bio:"Decano della cattedrale di San Patrizio a Dublino, pamphlettista politico e autore di alcune delle satire più feroci della letteratura inglese.",
  idee:"Nei <em>Viaggi di Gulliver</em> l'Accademia di Lagado possiede una macchina che, girando manovelle, combina a caso parole su tavolette per produrre libri di filosofia e di scienza senza alcuno studio. È una parodia delle arti combinatorie e, a posteriori, una caricatura sorprendentemente precisa della generazione automatica di testo.",
  opere:["I viaggi di Gulliver, 1726","Una modesta proposta, 1729"]}, en:{
  ruolo:"Irish satirist",
  bio:"Dean of St Patrick's Cathedral in Dublin, political pamphleteer and author of some of the fiercest satires in English literature.",
  idee:"In <em>Gulliver's Travels</em> the Academy of Lagado owns a machine that, by turning handles, randomly combines words on tablets to produce books of philosophy and science without any study. It is a parody of the combinatorial arts and, in hindsight, a surprisingly precise caricature of automatic text generation.",
  opere:["Gulliver's Travels, 1726","A Modest Proposal, 1729"]}},
jacquard:{nome:"Joseph-Marie Jacquard", date:"Lione, 1752 · Oullins, 1834", moduli:["01-storia"], it:{
  ruolo:"Tessitore e inventore francese",
  bio:"Figlio di tessitori lionesi, perfeziona idee di predecessori come Basile Bouchon e Jacques de Vaucanson e presenta all'inizio dell'Ottocento il telaio che porta il suo nome, accolto con ostilità da molti tessitori che temevano di perdere il lavoro.",
  idee:"Il telaio legge una catena di schede perforate; ogni foro decide quali fili sollevare, e il disegno del tessuto diventa un programma separato dalla macchina. Babbage prenderà a modello le schede per la sua macchina analitica.",
  opere:["Telaio Jacquard, 1804"]}, en:{
  ruolo:"French weaver and inventor",
  bio:"The son of Lyon weavers, he refined the ideas of predecessors such as Basile Bouchon and Jacques de Vaucanson and at the start of the nineteenth century presented the loom that bears his name, received with hostility by many weavers who feared losing their jobs.",
  idee:"The loom reads a chain of punched cards; each hole decides which threads to lift, and the pattern of the fabric becomes a program separate from the machine. Babbage would take the cards as a model for his Analytical Engine.",
  opere:["Jacquard loom, 1804"]}},
lovelace:{nome:"Ada Lovelace", date:"Londra, 1815 · 1852", moduli:["01-storia"], it:{
  ruolo:"Matematica e scrittrice inglese",
  bio:"Figlia del poeta Byron e di Annabella Milbanke, viene educata alla matematica fin da piccola. Amica e collaboratrice di Charles Babbage, traduce un articolo di Luigi Menabrea sulla macchina analitica e lo correda di note più lunghe del testo.",
  idee:"Nelle note intuisce che la macchina potrebbe manipolare qualunque simbolo, anche note musicali, e non soltanto numeri, e descrive un procedimento per calcolare i numeri di Bernoulli, spesso considerato il primo programma. Sostiene però che la macchina non può originare nulla e fa solo ciò che le ordiniamo; Turing discuterà questa obiezione nel 1950.",
  opere:["Note alla traduzione dello scritto di Menabrea sulla macchina analitica, 1843"]}, en:{
  ruolo:"English mathematician and writer",
  bio:"Daughter of the poet Byron and Annabella Milbanke, she was educated in mathematics from childhood. A friend and collaborator of Charles Babbage, she translated an article by Luigi Menabrea on the Analytical Engine and supplemented it with notes longer than the text.",
  idee:"In the notes she grasped that the machine could manipulate any symbol, musical notes included, and not only numbers, and described a procedure for calculating Bernoulli numbers, often considered the first program. She maintained, however, that the machine cannot originate anything and does only what we order it to do; Turing would discuss this objection in 1950.",
  opere:["Notes to the translation of Menabrea's paper on the Analytical Engine, 1843"]}},
boole:{nome:"George Boole", date:"Lincoln, 1815 · Ballintemple, 1864", moduli:["01-storia"], it:{
  ruolo:"Matematico e logico inglese",
  bio:"Autodidatta, figlio di un calzolaio, diventa professore di matematica al Queen's College di Cork senza aver mai frequentato l'università.",
  idee:"Tratta la logica come un'algebra in cui le variabili assumono i valori 1 e 0, vero e falso, e le operazioni corrispondono a congiunzione, disgiunzione e negazione. Quasi un secolo dopo Shannon mostrerà che la stessa algebra descrive i circuiti a relè, e da lì i circuiti dei computer.",
  opere:["The Mathematical Analysis of Logic, 1847","An Investigation of the Laws of Thought, 1854"]}, en:{
  ruolo:"English mathematician and logician",
  bio:"Self-taught, the son of a shoemaker, he became professor of mathematics at Queen's College Cork without ever having attended university.",
  idee:"He treated logic as an algebra in which variables take the values 1 and 0, true and false, and operations correspond to conjunction, disjunction and negation. Almost a century later Shannon would show that the same algebra describes relay circuits, and from there the circuits of computers.",
  opere:["The Mathematical Analysis of Logic, 1847","An Investigation of the Laws of Thought, 1854"]}},
turing:{nome:"Alan Turing", date:"Londra, 1912 · Wilmslow, 1954", moduli:["01-storia"], it:{
  ruolo:"Matematico e logico inglese",
  bio:"Durante la Seconda guerra mondiale lavora a Bletchley Park alla decifrazione dei codici tedeschi, poi al progetto dei primi calcolatori elettronici britannici. Condannato nel 1952 per omosessualità, muore due anni dopo; il governo britannico si è scusato pubblicamente nel 2009.",
  idee:"Nel 1936 definisce una macchina astratta, un nastro e una testina che legge e scrive simboli secondo regole, che diventa il modello teorico di ogni computer. Nel 1950 sostituisce la domanda «le macchine possono pensare?» con un gioco dell'imitazione, oggi chiamato test di Turing.",
  opere:["On Computable Numbers, 1936","Computing Machinery and Intelligence, 1950"]}, en:{
  ruolo:"English mathematician and logician",
  bio:"During the Second World War he worked at Bletchley Park on breaking German codes, then on the design of the first British electronic computers. Convicted in 1952 for homosexuality, he died two years later; the British government publicly apologised in 2009.",
  idee:"In 1936 he defined an abstract machine, a tape and a head that reads and writes symbols according to rules, which became the theoretical model of every computer. In 1950 he replaced the question “can machines think?” with an imitation game, now called the Turing test.",
  opere:["On Computable Numbers, 1936","Computing Machinery and Intelligence, 1950"]}},
shannon:{nome:"Claude Shannon", date:"Petoskey, 1916 · Medford, 2001", moduli:["01-storia"], it:{
  ruolo:"Matematico e ingegnere statunitense",
  bio:"Lavora ai Bell Labs e poi al MIT; costruisce anche macchine giocose, come un topo meccanico capace di imparare un labirinto.",
  idee:"Nella tesi del 1937 applica l'algebra di Boole ai circuiti elettrici. Nel 1948 fonda la teoria dell'informazione, misura l'informazione in bit e mostra come generare testo che imita l'inglese scegliendo ogni parola in base alla frequenza con cui segue la precedente, un antenato remoto dei modelli linguistici.",
  opere:["A Symbolic Analysis of Relay and Switching Circuits, 1938","A Mathematical Theory of Communication, 1948"]}, en:{
  ruolo:"American mathematician and engineer",
  bio:"He worked at Bell Labs and then at MIT; he also built playful machines, such as a mechanical mouse able to learn a maze.",
  idee:"In his 1937 thesis he applied Boolean algebra to electrical circuits. In 1948 he founded information theory, measured information in bits and showed how to generate text imitating English by choosing each word according to how often it follows the previous one, a remote ancestor of language models.",
  opere:["A Symbolic Analysis of Relay and Switching Circuits, 1938","A Mathematical Theory of Communication, 1948"]}},

/* ---------- Modulo 2 · Immagini dalle parole ---------- */
searle:{nome:"John Searle", date:"Denver, 1932 · 2025", moduli:["14-macchine"], it:{
  ruolo:"Filosofo statunitense",
  bio:"Professore a Berkeley per oltre mezzo secolo, si occupa di filosofia del linguaggio e della mente.",
  idee:"Con l'esperimento mentale della stanza cinese (1980) sostiene che manipolare simboli secondo regole non basta a comprenderli: chi segue un manuale di istruzioni può restituire risposte corrette in cinese senza capire una parola. Da qui la distinzione tra sintassi e semantica e la critica all'idea che un programma, per il solo fatto di funzionare, abbia una mente. Ha sviluppato anche la teoria degli atti linguistici.",
  opere:["Atti linguistici, 1969","Minds, Brains, and Programs, 1980","La costruzione della realtà sociale, 1995"]}, en:{
  ruolo:"American philosopher",
  bio:"A professor at Berkeley for over half a century, he worked on the philosophy of language and of mind.",
  idee:"With the Chinese room thought experiment (1980) he argued that manipulating symbols according to rules is not enough to understand them: someone following an instruction manual can return correct answers in Chinese without understanding a word. Hence the distinction between syntax and semantics and the critique of the idea that a program, merely by working, has a mind. He also developed the theory of speech acts.",
  opere:["Speech Acts, 1969","Minds, Brains, and Programs, 1980","The Construction of Social Reality, 1995"]}},
dennett:{nome:"Daniel Dennett", date:"Boston, 1942 · Portland, 2024", moduli:["14-macchine"], it:{
  ruolo:"Filosofo statunitense della mente",
  bio:"Ha insegnato alla Tufts University e diretto il Center for Cognitive Studies; è stato uno dei filosofi più letti sul rapporto fra mente, evoluzione e scienza cognitiva.",
  idee:"Sostiene che la coscienza si spiega con processi distribuiti, senza un centro in cui tutto «si mostra». Ha chiamato pompe d'intuizione gli esperimenti mentali che ci convincono più per la scena che evocano che per l'argomento, e vi ha incluso la stanza cinese di Searle.",
  opere:["Brainstorms, 1978","Consciousness Explained, 1991","Intuition Pumps and Other Tools for Thinking, 2013"]}, en:{
  ruolo:"American philosopher of mind",
  bio:"He taught at Tufts University and directed the Center for Cognitive Studies; he was one of the most widely read philosophers on the relations between mind, evolution and cognitive science.",
  idee:"He argued that consciousness is explained by distributed processes, with no centre where everything is “shown”. He called intuition pumps the thought experiments that convince us more by the scene they evoke than by the argument, and included Searle's Chinese room among them.",
  opere:["Brainstorms, 1978","Consciousness Explained, 1991","Intuition Pumps and Other Tools for Thinking, 2013"]}},
manovich:{nome:"Lev Manovich", date:"Mosca, 1960", moduli:["08-zona-media","11-deeptrue"], it:{
  ruolo:"Teorico dei media e artista",
  bio:"Professore alla City University of New York, dove dirige un laboratorio di analisi culturale che studia grandi collezioni di immagini con metodi computazionali.",
  idee:"Ha descritto i principi dei nuovi media (rappresentazione numerica, modularità, automazione, variabilità, transcodifica) e il passaggio dal cinema al software come forma culturale dominante. Sull'IA generativa insiste sulla possibilità di immagini né stereotipate né banali e legge questi sistemi come un medium predittivo, capace di estrarre e ricombinare regolarità della cultura.",
  opere:["Il linguaggio dei nuovi media, 2001","Software Takes Command, 2013","Cultural Analytics, 2020","Estetica artificiale (con E. Arielli), 2026"]}, en:{
  ruolo:"Media theorist and artist",
  bio:"Professor at the City University of New York, where he directs a cultural analytics lab that studies large image collections with computational methods.",
  idee:"He described the principles of new media (numerical representation, modularity, automation, variability, transcoding) and the shift from cinema to software as the dominant cultural form. On generative AI he insists on the possibility of images that are neither stereotyped nor banal and reads these systems as a predictive medium, able to extract and recombine the regularities of culture.",
  opere:["The Language of New Media, 2001","Software Takes Command, 2013","Cultural Analytics, 2020","Artificial Aesthetics (with E. Arielli), 2026"]}},

/* ---------- Modulo 3 · Il panico e la tecnica ---------- */
platone:{nome:"Platone", date:"Atene, 428/427 · 348/347 a.C.", moduli:["03-panico","12-didattica"], it:{
  ruolo:"Filosofo greco",
  bio:"Allievo di Socrate, fonda ad Atene l'Accademia. Scrive dialoghi, quasi tutti con Socrate come protagonista, che sono la fonte principale di ciò che sappiamo del maestro, il quale non lasciò nulla di scritto.",
  idee:"Nel <em>Fedro</em> fa raccontare a Socrate il mito di Theuth e Thamus: la scrittura, presentata come rimedio per la memoria, produrrà invece oblio e apparenza di sapere, perché i segni scritti non possono rispondere a chi li interroga. Il paradosso è che la condanna ci arriva per iscritto. Platone diffida anche delle immagini, copie di copie rispetto alle idee.",
  opere:["Fedro","Repubblica","Simposio"]}, en:{
  nome:"Plato",
  ruolo:"Greek philosopher",
  bio:"A pupil of Socrates, he founded the Academy in Athens. He wrote dialogues, almost all with Socrates as protagonist, which are the main source of what we know of his master, who left nothing in writing.",
  idee:"In the <em>Phaedrus</em> he has Socrates tell the myth of Theuth and Thamus: writing, presented as a remedy for memory, will instead produce forgetfulness and the appearance of knowledge, because written signs cannot answer those who question them. The paradox is that the condemnation reaches us in writing. Plato also distrusts images, copies of copies with respect to the ideas.",
  opere:["Phaedrus","Republic","Symposium"]}},
baudelaire:{nome:"Charles Baudelaire", date:"Parigi, 1821 · 1867", moduli:["03-panico"], it:{
  ruolo:"Poeta e critico d'arte francese",
  bio:"Autore delle <em>Fleurs du mal</em>, processate per oltraggio alla morale pubblica, traduttore di Edgar Allan Poe e critico dei Salon parigini.",
  idee:"Nel Salon del 1859 attacca la fotografia, che a suo dire asseconda la pigrizia del pubblico e il culto della riproduzione esatta, e le assegna il ruolo di umile serva delle arti e delle scienze. Allo stesso tempo è il teorico della modernità come bellezza del transitorio, e si fece ritrarre più volte dai fotografi del suo tempo.",
  opere:["I fiori del male, 1857","Salon del 1859","Il pittore della vita moderna, 1863"]}, en:{
  ruolo:"French poet and art critic",
  bio:"Author of <em>Les Fleurs du mal</em>, prosecuted for offending public morals, translator of Edgar Allan Poe and critic of the Paris Salons.",
  idee:"In the Salon of 1859 he attacked photography, which in his view pandered to the public's laziness and its cult of exact reproduction, and assigned it the role of humble servant of the arts and sciences. At the same time he is the theorist of modernity as the beauty of the transitory, and had himself portrayed several times by the photographers of his day.",
  opere:["Les Fleurs du mal, 1857","The Salon of 1859","The Painter of Modern Life, 1863"]}},
leroigourhan:{nome:"André Leroi-Gourhan", date:"Parigi, 1911 · 1986", moduli:["03-panico"], it:{
  ruolo:"Etnologo, archeologo e paleoantropologo francese",
  bio:"Studioso della preistoria, rinnova i metodi dello scavo archeologico e studia l'arte parietale paleolitica.",
  idee:"Nel <em>Gesto e la parola</em> sostiene che la mano, l'utensile e il linguaggio si sviluppano insieme e che l'evoluzione umana procede per esteriorizzazione: gesti, memorie e funzioni vengono affidati a oggetti e segni esterni al corpo. La tecnica appartiene così alla storia biologica della specie fin dall'inizio.",
  opere:["Il gesto e la parola, 1964–1965","Preistoria dell'arte occidentale, 1965"]}, en:{
  ruolo:"French ethnologist, archaeologist and palaeoanthropologist",
  bio:"A scholar of prehistory, he renewed the methods of archaeological excavation and studied Palaeolithic cave art.",
  idee:"In <em>Gesture and Speech</em> he argues that hand, tool and language develop together and that human evolution proceeds by exteriorisation: gestures, memories and functions are entrusted to objects and signs outside the body. Technics thus belongs to the biological history of the species from the very beginning.",
  opere:["Gesture and Speech, 1964–1965","Treasures of Prehistoric Art, 1965"]}},
stiegler:{nome:"Bernard Stiegler", date:"Villebon-sur-Yvette, 1952 · 2020", moduli:["03-panico"], it:{
  ruolo:"Filosofo francese",
  bio:"Allievo di Derrida, dirige l'Istituto di ricerca e innovazione del Centre Pompidou e fonda l'associazione Ars Industrialis per una politica delle tecnologie dello spirito.",
  idee:"Rilegge il mito di Prometeo ed Epimeteo: per una dimenticanza l'essere umano nasce privo di qualità proprie e sopravvive grazie ad artifici. L'umano è dunque originariamente tecnico, e la tecnica è una memoria esterna (che chiama terziaria) che rende possibili la cultura e il tempo storico. Ogni tecnica è anche un <em>pharmakon</em>, rimedio e veleno, e chiede una cura.",
  opere:["La tecnica e il tempo, 1994–2001","Prendersi cura, 2008"]}, en:{
  ruolo:"French philosopher",
  bio:"A student of Derrida, he directed the Institute for Research and Innovation at the Centre Pompidou and founded the association Ars Industrialis for a politics of the technologies of the spirit.",
  idee:"He rereads the myth of Prometheus and Epimetheus: through an oversight the human being is born without qualities of its own and survives thanks to artifice. The human is therefore originally technical, and technics is an external memory (which he calls tertiary) that makes culture and historical time possible. Every technique is also a <em>pharmakon</em>, remedy and poison, and calls for care.",
  opere:["Technics and Time, 1994–2001","Taking Care of Youth and the Generations, 2008"]}},
derrida:{nome:"Jacques Derrida", date:"El Biar (Algeria), 1930 · Parigi, 2004", moduli:["03-panico"], it:{
  ruolo:"Filosofo francese",
  bio:"Insegna all'École normale supérieure e poi all'École des hautes études en sciences sociales; la sua influenza è stata enorme anche negli studi letterari americani.",
  idee:"Il suo metodo, la decostruzione, mostra come le opposizioni gerarchiche della filosofia (parola e scrittura, natura e artificio) si reggano su ciò che escludono. Nella <em>Farmacia di Platone</em> legge il <em>Fedro</em> a partire dall'ambiguità del termine <em>pharmakon</em>, insieme rimedio e veleno, che il testo platonico non riesce a decidere.",
  opere:["Della grammatologia, 1967","La farmacia di Platone, 1968 (in La disseminazione, 1972)"]}, en:{
  ruolo:"French philosopher",
  bio:"He taught at the École normale supérieure and then at the École des hautes études en sciences sociales; his influence was enormous in American literary studies too.",
  idee:"His method, deconstruction, shows how the hierarchical oppositions of philosophy (speech and writing, nature and artifice) rest on what they exclude. In “Plato's Pharmacy” he reads the <em>Phaedrus</em> through the ambiguity of the term <em>pharmakon</em>, at once remedy and poison, which Plato's text cannot settle.",
  opere:["Of Grammatology, 1967","Plato's Pharmacy, 1968 (in Dissemination, 1972)"]}},
benjamin:{nome:"Walter Benjamin", date:"Berlino, 1892 · Portbou, 1940", moduli:["03-panico","11-deeptrue"], it:{
  ruolo:"Filosofo e critico tedesco",
  bio:"Vicino alla Scuola di Francoforte e amico di Brecht e di Scholem, vive da intellettuale indipendente e, dopo l'ascesa del nazismo, in esilio a Parigi. Muore al confine spagnolo durante la fuga.",
  idee:"Nel saggio sull'opera d'arte sostiene che la riproducibilità tecnica dissolve l'aura, cioè l'apparizione unica di una lontananza legata al qui e ora dell'opera, e sposta l'arte dal valore cultuale a quello espositivo, con conseguenze politiche. Nella <em>Piccola storia della fotografia</em> riconosce però un'aura nei primi ritratti fotografici.",
  opere:["Piccola storia della fotografia, 1931","L'opera d'arte nell'epoca della sua riproducibilità tecnica, 1935–1936","I «passages» di Parigi, postumo"]}, en:{
  ruolo:"German philosopher and critic",
  bio:"Close to the Frankfurt School and a friend of Brecht and Scholem, he lived as an independent intellectual and, after the rise of Nazism, in exile in Paris. He died at the Spanish border while fleeing.",
  idee:"In the essay on the work of art he argues that technical reproducibility dissolves the aura, the unique appearance of a distance bound to the here and now of the work, and shifts art from cult value to exhibition value, with political consequences. In the “Little History of Photography”, however, he recognises an aura in the earliest photographic portraits.",
  opere:["Little History of Photography, 1931","The Work of Art in the Age of Its Technological Reproducibility, 1935–1936","The Arcades Project, posthumous"]}},
bratton:{nome:"Benjamin Bratton", date:"1968", moduli:["03-panico"], it:{
  ruolo:"Filosofo e teorico della tecnologia statunitense",
  bio:"Insegna all'Università della California a San Diego e dirige Antikythera, un programma di ricerca sulla filosofia della computazione planetaria.",
  idee:"Descrive la computazione su scala planetaria come un'architettura a strati (lo <em>Stack</em>) che riorganizza sovranità e geografia. Sull'IA ha proposto una tipologia delle reazioni ispirata alle cinque fasi del lutto (negazione, rabbia, contrattazione, depressione, accettazione), che possono presentarsi in qualunque ordine e anche insieme.",
  opere:["The Stack, 2015","The Revenge of the Real, 2021","The Five Stages of AI Grief, 2024"]}, en:{
  ruolo:"American philosopher and theorist of technology",
  bio:"He teaches at the University of California, San Diego and directs Antikythera, a research programme on the philosophy of planetary computation.",
  idee:"He describes computation at planetary scale as a layered architecture (the <em>Stack</em>) that reorganises sovereignty and geography. On AI he has proposed a typology of reactions inspired by the five stages of grief (denial, anger, bargaining, depression, acceptance), which can appear in any order and even together.",
  opere:["The Stack, 2015","The Revenge of the Real, 2021","The Five Stages of AI Grief, 2024"]}},
orben:{nome:"Amy Orben", date:"", moduli:["03-panico"], it:{
  ruolo:"Psicologa sperimentale",
  bio:"Lavora all'Università di Cambridge, all'unità di scienze cognitive e del cervello del Medical Research Council, e studia gli effetti dei media digitali sul benessere degli adolescenti.",
  idee:"Ha descritto un ciclo sisifeo dei panici tecnologici: a ogni nuova tecnologia l'allarme sociale si ripresenta con argomenti quasi identici, la ricerca arriva in ritardo e il ciclo si chiude prima di aver prodotto conoscenze stabili, per ricominciare con la tecnologia successiva. Ha mostrato anche quanto siano piccoli, nei dati disponibili, gli effetti medi del tempo davanti agli schermi.",
  opere:["The Sisyphean Cycle of Technology Panics, 2020"]}, en:{
  ruolo:"Experimental psychologist",
  bio:"She works at the University of Cambridge, in the Medical Research Council Cognition and Brain Sciences Unit, and studies the effects of digital media on adolescent well-being.",
  idee:"She has described a Sisyphean cycle of technology panics: with each new technology social alarm returns with almost identical arguments, research arrives late and the cycle closes before producing stable knowledge, only to start again with the next technology. She has also shown how small, in the available data, the average effects of screen time are.",
  opere:["The Sisyphean Cycle of Technology Panics, 2020"]}},
drotner:{nome:"Kirsten Drotner", date:"", moduli:["03-panico"], it:{
  ruolo:"Studiosa dei media danese",
  bio:"Professoressa all'Università della Danimarca meridionale, si occupa di cultura giovanile, educazione ai media e musei.",
  idee:"Ha studiato i <em>media panics</em>, le ondate di allarme che hanno accompagnato la stampa popolare, il cinema, i fumetti, i videogiochi e internet, mostrando che seguono uno schema ricorrente: riguardano soprattutto i giovani, vengono guidati da adulti con autorità culturale e rivelano più le ansie della modernità che gli effetti reali del medium.",
  opere:["Dangerous Media? Panic Discourses and Dilemmas of Modernity, 1999"]}, en:{
  ruolo:"Danish media scholar",
  bio:"Professor at the University of Southern Denmark, she works on youth culture, media education and museums.",
  idee:"She has studied <em>media panics</em>, the waves of alarm that accompanied the popular press, cinema, comics, video games and the internet, showing that they follow a recurring pattern: they concern above all the young, are led by adults with cultural authority and reveal the anxieties of modernity more than the real effects of the medium.",
  opere:["Dangerous Media? Panic Discourses and Dilemmas of Modernity, 1999"]}},
cohen:{nome:"Stanley Cohen", date:"Johannesburg, 1942 · Londra, 2013", moduli:["03-panico"], it:{
  ruolo:"Sociologo e criminologo",
  bio:"Nato in Sudafrica, ha insegnato alla London School of Economics e all'Università Ebraica di Gerusalemme.",
  idee:"Studiando la reazione di stampa e istituzioni agli scontri fra giovani <em>mods</em> e <em>rockers</em> nell'Inghilterra degli anni Sessanta, ha formulato il concetto di panico morale: un gruppo o un fenomeno viene definito come minaccia ai valori della società, i media ne amplificano la portata e le risposte delle autorità finiscono per confermare la paura.",
  opere:["Folk Devils and Moral Panics, 1972","Stati di negazione, 2001"]}, en:{
  ruolo:"Sociologist and criminologist",
  bio:"Born in South Africa, he taught at the London School of Economics and the Hebrew University of Jerusalem.",
  idee:"Studying how the press and institutions reacted to the clashes between young <em>mods</em> and <em>rockers</em> in 1960s England, he formulated the concept of moral panic: a group or phenomenon is defined as a threat to society's values, the media amplify its scope and the authorities' responses end up confirming the fear.",
  opere:["Folk Devils and Moral Panics, 1972","States of Denial, 2001"]}},

/* ---------- Modulo 4 · Che cosa fa l'artista ---------- */
duchamp:{nome:"Marcel Duchamp", date:"Blainville-Crevon, 1887 · Neuilly-sur-Seine, 1968", moduli:["04-fare-arte"], it:{
  ruolo:"Artista francese",
  bio:"Dopo gli esordi cubisti abbandona la pittura retinica, si trasferisce a New York e dedica lunghi anni anche agli scacchi, che gioca a livello agonistico.",
  idee:"Con i <em>ready-made</em> sceglie oggetti prodotti in serie e li presenta come opere. <em>Fountain</em> (1917), un orinatoio firmato «R. Mutt», viene rifiutato dalla mostra della Society of Independent Artists e diventa una delle opere più discusse del secolo. La scelta e il contesto, più dell'esecuzione, fanno l'opera; anche lo spettatore completa l'atto creativo.",
  opere:["Nudo che scende le scale n. 2, 1912","Fountain, 1917","Il Grande Vetro, 1915–1923"]}, en:{
  ruolo:"French artist",
  bio:"After his Cubist beginnings he abandoned retinal painting, moved to New York and also devoted long years to chess, which he played competitively.",
  idee:"With the <em>readymades</em> he chose mass-produced objects and presented them as works. <em>Fountain</em> (1917), a urinal signed “R. Mutt”, was rejected by the Society of Independent Artists' exhibition and became one of the most debated works of the century. Choice and context, more than execution, make the work; the spectator also completes the creative act.",
  opere:["Nude Descending a Staircase, No. 2, 1912","Fountain, 1917","The Large Glass, 1915–1923"]}},
manzoni:{nome:"Piero Manzoni", date:"Soncino, 1933 · Milano, 1963", moduli:["04-fare-arte"], it:{
  ruolo:"Artista italiano",
  bio:"Attivo a Milano, fonda con Enrico Castellani la galleria e rivista Azimut ed entra in dialogo con il gruppo Zero; muore a ventinove anni.",
  idee:"Con gli <em>Achrome</em> svuota la tela di ogni immagine; con le <em>Linee</em>, le uova firmate, il <em>Fiato d'artista</em> e la <em>Merda d'artista</em> (1961, novanta scatolette vendute al prezzo corrente dell'oro) porta all'estremo la domanda su che cosa trasformi un oggetto in opera, e prende in giro il feticismo della firma e del mercato.",
  opere:["Achrome, dal 1957","Merda d'artista, 1961","Base magica, 1961"]}, en:{
  ruolo:"Italian artist",
  bio:"Active in Milan, he founded the gallery and magazine Azimut with Enrico Castellani and entered into dialogue with the Zero group; he died at twenty-nine.",
  idee:"With the <em>Achromes</em> he emptied the canvas of every image; with the <em>Lines</em>, the signed eggs, <em>Artist's Breath</em> and <em>Artist's Shit</em> (1961, ninety tins sold at the current price of gold) he pushed to the extreme the question of what turns an object into a work, and mocked the fetishism of the signature and the market.",
  opere:["Achrome, from 1957","Artist's Shit, 1961","Magic Base, 1961"]}},
chiang:{nome:"Ted Chiang", date:"Port Jefferson, 1967", moduli:["04-fare-arte"], it:{
  ruolo:"Scrittore di fantascienza statunitense",
  bio:"Ha lavorato a lungo come redattore tecnico nell'industria del software; ha pubblicato pochi racconti, quasi tutti premiati. Da <em>Storia della tua vita</em> è stato tratto il film <em>Arrival</em> (2016).",
  idee:"Nei suoi interventi sull'IA ha descritto ChatGPT come un JPEG sfocato del web, una compressione con perdita. Nel 2024 sostiene che l'arte nasce da un gran numero di scelte e che i generatori, decidendo al posto dell'utente, riducono le scelte al punto da impedire una piena autorialità. Nel modulo l'argomento viene discusso e criticato.",
  opere:["Storie della tua vita, 2002","Respiro, 2019","Why A.I. Isn't Going to Make Art, 2024"]}, en:{
  ruolo:"American science-fiction writer",
  bio:"He worked for a long time as a technical writer in the software industry; he has published few stories, almost all of them award-winning. The film <em>Arrival</em> (2016) was based on his “Story of Your Life”.",
  idee:"In his writing on AI he has described ChatGPT as a blurry JPEG of the web, a lossy compression. In 2024 he argued that art arises from a great number of choices and that generators, by deciding in the user's place, reduce choices to the point of preventing full authorship. In the module the argument is discussed and criticised.",
  opere:["Stories of Your Life and Others, 2002","Exhalation, 2019","Why A.I. Isn't Going to Make Art, 2024"]}},
arielli:{nome:"Emanuele Arielli", date:"", moduli:["04-fare-arte","11-deeptrue"], it:{
  ruolo:"Filosofo, studioso di estetica",
  bio:"Professore di estetica all'Università Iuav di Venezia, si occupa di estetica cognitiva, percezione e intelligenza artificiale.",
  idee:"Con Lev Manovich ha scritto un'estetica dell'IA generativa che ne legge i prodotti come esito di una compressione statistica della cultura: le regolarità frequenti vengono conservate, le eccezioni tendono a scomparire. Studia anche come il giudizio estetico cambi quando sappiamo, o crediamo, che un'opera sia fatta da una macchina.",
  opere:["Estetica artificiale (con L. Manovich), 2026"]}, en:{
  ruolo:"Philosopher, scholar of aesthetics",
  bio:"Professor of aesthetics at the Iuav University of Venice, he works on cognitive aesthetics, perception and artificial intelligence.",
  idee:"With Lev Manovich he has written an aesthetics of generative AI that reads its products as the outcome of a statistical compression of culture: frequent regularities are preserved, exceptions tend to disappear. He also studies how aesthetic judgement changes when we know, or believe, that a work was made by a machine.",
  opere:["Artificial Aesthetics (with L. Manovich), 2026"]}},
ceccotti:{nome:"Lorenzo Ceccotti (LRNZ)", date:"Roma, 1978", moduli:["04-fare-arte"], it:{
  ruolo:"Fumettista, illustratore e designer",
  bio:"Firma i suoi lavori come LRNZ; il suo fumetto <em>Golem</em> è uno dei titoli più noti del fumetto italiano recente.",
  idee:"Nel saggio online <em>Click to Imagine</em> (2022) paragona chi usa un generatore a un committente che ordina un'opera a un artista: la paternità creativa resterebbe a chi esegue. Nel modulo la metafora viene messa alla prova.",
  opere:["Golem, 2015","Astrogamma, 2018","Click to Imagine, 2022"]}, en:{
  ruolo:"Comics artist, illustrator and designer",
  bio:"He signs his work as LRNZ; his graphic novel <em>Golem</em> is one of the best-known titles of recent Italian comics.",
  idee:"In the online essay <em>Click to Imagine</em> (2022) he compares someone using a generator to a patron commissioning a work from an artist: creative authorship would remain with whoever executes it. In the module the metaphor is put to the test.",
  opere:["Golem, 2015","Astrogamma, 2018","Click to Imagine, 2022"]}},
magini:{nome:"Gregorio Magini", date:"", moduli:["04-fare-arte"], it:{
  ruolo:"Scrittore italiano",
  bio:"Narratore fiorentino, ha ideato con Vanni Santoni il metodo SIC (Scrittura Industriale Collettiva), con cui decine di autori hanno scritto insieme un romanzo.",
  idee:"Riflette da tempo sulla scrittura come processo distribuito e sul rapporto con le IA. Sostiene che imparare a usare un'IA significhi imparare a rapportarsi con lei, prevederne i comportamenti e adattare il proprio linguaggio al suo.",
  opere:["In territorio nemico (con SIC), 2013","Creatività non umana, 2022"]}, en:{
  ruolo:"Italian writer",
  bio:"A Florentine novelist, he devised with Vanni Santoni the SIC method (Collective Industrial Writing), with which dozens of authors wrote a novel together.",
  idee:"He has long reflected on writing as a distributed process and on the relationship with AI. He argues that learning to use an AI means learning to relate to it, anticipate its behaviour and adapt one's own language to its language.",
  opere:["In territorio nemico (with SIC), 2013","Creatività non umana, 2022"]}},
tripaldi:{nome:"Laura Tripaldi", date:"1991", moduli:["04-fare-arte"], it:{
  ruolo:"Ricercatrice e saggista",
  bio:"Formata come chimica, ha svolto ricerca sui nanomateriali e scrive di scienza, tecnologia e filosofia.",
  idee:"In <em>Menti parallele</em> mostra che i materiali possiedono forme di comportamento e di risposta all'ambiente che si possono chiamare intelligenti, e che conoscerli significa imparare a comunicare con loro. L'intelligenza diventa una proprietà diffusa nelle relazioni più che una prerogativa umana.",
  opere:["Menti parallele, 2020","Gender Tech, 2023"]}, en:{
  ruolo:"Researcher and essayist",
  bio:"Trained as a chemist, she has done research on nanomaterials and writes about science, technology and philosophy.",
  idee:"In <em>Parallel Minds</em> she shows that materials possess forms of behaviour and of response to their environment that can be called intelligent, and that knowing them means learning to communicate with them. Intelligence becomes a property diffused through relations rather than a human prerogative.",
  opere:["Parallel Minds, 2020","Gender Tech, 2023"]}},
/* ---------- Modulo 5 · Chi l'ha fatto? (prima parte) ---------- */
heidegger:{nome:"Martin Heidegger", date:"Meßkirch, 1889 · Friburgo, 1976", moduli:["05-chi"], it:{
  ruolo:"Filosofo tedesco",
  bio:"Allievo di Husserl, insegna a Marburgo e a Friburgo, di cui è rettore nel 1933 dopo l'adesione al partito nazista; il suo rapporto con il nazismo resta al centro di un lungo dibattito.",
  idee:"In <em>Essere e tempo</em> rifonda la domanda sull'essere a partire dall'esistenza umana. Nella conferenza sulla questione della tecnica sostiene che la tecnica moderna non sia un semplice mezzo neutro: è un modo di far apparire il mondo come risorsa disponibile, che chiama <em>Gestell</em>, l'impianto.",
  opere:["Essere e tempo, 1927","La questione della tecnica, 1953"]}, en:{
  ruolo:"German philosopher",
  bio:"A pupil of Husserl, he taught at Marburg and at Freiburg, where he became rector in 1933 after joining the Nazi party; his relationship with Nazism remains at the centre of a long debate.",
  idee:"In <em>Being and Time</em> he refounds the question of being starting from human existence. In the lecture on the question concerning technology he argues that modern technology is not a simple neutral means: it is a way of making the world appear as an available resource, which he calls <em>Gestell</em>, enframing.",
  opere:["Being and Time, 1927","The Question Concerning Technology, 1953"]}},
gunkel:{nome:"David J. Gunkel", date:"", moduli:["05-chi"], it:{
  ruolo:"Filosofo dei media statunitense",
  bio:"Insegna teoria della comunicazione alla Northern Illinois University e si occupa dell'etica delle macchine e dei loro diritti.",
  idee:"Si chiede se macchine e robot possano essere considerati soggetti morali e mostra che le categorie con cui rispondiamo (persona, cosa, autore) sono costruzioni storiche. Sull'IA generativa osserva che la figura moderna dell'autore nasce con la stampa e con il diritto di proprietà, e che un testo senza autore costringe il lettore a giudicarlo senza appoggiarsi alla firma.",
  opere:["The Machine Question, 2012","Robot Rights, 2018"]}, en:{
  ruolo:"American philosopher of media",
  bio:"He teaches communication theory at Northern Illinois University and works on the ethics of machines and their rights.",
  idee:"He asks whether machines and robots can be considered moral subjects and shows that the categories with which we answer (person, thing, author) are historical constructions. On generative AI he observes that the modern figure of the author is born with print and with property law, and that a text without an author forces the reader to judge it without relying on the signature.",
  opere:["The Machine Question, 2012","Robot Rights, 2018"]}},
barthes:{nome:"Roland Barthes", date:"Cherbourg, 1915 · Parigi, 1980", moduli:["05-chi","11-deeptrue"], it:{
  ruolo:"Critico e semiologo francese",
  bio:"Insegna all'École pratique des hautes études e poi al Collège de France; i suoi saggi spaziano dalla pubblicità al wrestling, dalla moda alla fotografia.",
  idee:"Nel saggio sulla morte dell'autore (1967) sostiene che un testo sia un tessuto di citazioni provenienti da mille fonti della cultura, e che la biografia e le intenzioni di chi scrive non debbano governarne l'interpretazione; la nascita del lettore si paga con la morte dell'autore. Nella <em>Camera chiara</em> ha scritto una delle riflessioni più personali sulla fotografia.",
  opere:["Miti d'oggi, 1957","La morte dell'autore, 1967","La camera chiara, 1980"]}, en:{
  ruolo:"French critic and semiologist",
  bio:"He taught at the École pratique des hautes études and then at the Collège de France; his essays range from advertising to wrestling, from fashion to photography.",
  idee:"In the essay on the death of the author (1967) he argues that a text is a tissue of quotations drawn from countless sources of culture, and that the biography and intentions of the writer should not govern its interpretation; the birth of the reader comes at the cost of the death of the author. In <em>Camera Lucida</em> he wrote one of the most personal reflections on photography.",
  opere:["Mythologies, 1957","The Death of the Author, 1967","Camera Lucida, 1980"]}},
foucault:{nome:"Michel Foucault", date:"Poitiers, 1926 · Parigi, 1984", moduli:["05-chi"], it:{
  ruolo:"Filosofo e storico delle idee francese",
  bio:"Professore al Collège de France, ha studiato la storia della follia, della medicina, delle prigioni e della sessualità, legando sapere e potere.",
  idee:"Nella conferenza <em>Che cos'è un autore?</em> (1969) descrive l'autore come una funzione del discorso: un modo con cui una società classifica i testi, li raggruppa, attribuisce responsabilità e, all'occorrenza, punisce. La funzione-autore varia nella storia e non vale allo stesso modo per tutti i tipi di testo.",
  opere:["Le parole e le cose, 1966","Che cos'è un autore?, 1969","Sorvegliare e punire, 1975"]}, en:{
  ruolo:"French philosopher and historian of ideas",
  bio:"A professor at the Collège de France, he studied the history of madness, medicine, prisons and sexuality, linking knowledge and power.",
  idee:"In the lecture <em>What Is an Author?</em> (1969) he describes the author as a function of discourse: a way in which a society classifies texts, groups them, assigns responsibility and, when necessary, punishes. The author function varies across history and does not apply in the same way to every kind of text.",
  opere:["The Order of Things, 1966","What Is an Author?, 1969","Discipline and Punish, 1975"]}},
floridi:{nome:"Luciano Floridi", date:"Roma, 1964", moduli:["04-fare-arte","12-didattica"], it:{
  ruolo:"Filosofo dell'informazione",
  bio:"Ha insegnato a lungo a Oxford, dove ha diretto il Digital Ethics Lab; oggi dirige il Digital Ethics Center dell'Università di Yale e insegna anche a Bologna.",
  idee:"Ha fondato la filosofia dell'informazione e descritto la nostra condizione come <em>onlife</em>, dove online e offline non si separano più. Con la formula del <em>distant writing</em> descrive una scrittura in cui l'autore progetta vincoli e valuta esiti mentre la macchina redige, rovesciando il <em>distant reading</em> di Moretti.",
  opere:["La quarta rivoluzione, 2014","Etica dell'intelligenza artificiale, 2022"]}, en:{
  ruolo:"Philosopher of information",
  bio:"He taught for many years at Oxford, where he directed the Digital Ethics Lab; he now directs the Digital Ethics Center at Yale University and also teaches in Bologna.",
  idee:"He founded the philosophy of information and described our condition as <em>onlife</em>, where online and offline can no longer be separated. With the formula <em>distant writing</em> he describes a kind of writing in which the author designs constraints and evaluates outcomes while the machine drafts, reversing Moretti's <em>distant reading</em>.",
  opere:["The Fourth Revolution, 2014","The Ethics of Artificial Intelligence, 2023"]}},
moretti:{nome:"Franco Moretti", date:"Sondrio, 1950", moduli:["04-fare-arte"], it:{
  ruolo:"Critico letterario",
  bio:"Ha insegnato a Salerno, Verona, Columbia e Stanford, dove ha fondato il Literary Lab.",
  idee:"Propone di studiare la letteratura con la lettura a distanza: invece di leggere da vicino pochi capolavori, analizzare con grafici, mappe e computer migliaia di testi per vedere generi, cicli e mutamenti che nessun lettore potrebbe cogliere da solo.",
  opere:["Opere mondo, 1994","La letteratura vista da lontano, 2005","Distant Reading, 2013"]}, en:{
  ruolo:"Literary critic",
  bio:"He taught at Salerno, Verona, Columbia and Stanford, where he founded the Literary Lab.",
  idee:"He proposes studying literature through distant reading: instead of reading a few masterpieces closely, analysing thousands of texts with graphs, maps and computers to see genres, cycles and changes that no reader could grasp alone.",
  opere:["Modern Epic, 1994","Graphs, Maps, Trees, 2005","Distant Reading, 2013"]}},

/* ---------- Modulo 7 · Lo stile ---------- */
wolfflin:{nome:"Heinrich Wölfflin", date:"Winterthur, 1864 · Zurigo, 1945", moduli:["07-stile"], it:{
  ruolo:"Storico dell'arte svizzero",
  bio:"Insegna a Basilea, Berlino, Monaco e Zurigo, ed è tra i fondatori della storia dell'arte come analisi delle forme.",
  idee:"Nei <em>Concetti fondamentali della storia dell'arte</em> descrive il passaggio dal Rinascimento al Barocco attraverso cinque coppie di categorie (lineare e pittorico, piano e profondità, forma chiusa e forma aperta, molteplicità e unità, chiarezza assoluta e relativa). Lo stile diventa una grammatica della visione, descrivibile a prescindere dai soggetti.",
  opere:["Rinascimento e Barocco, 1888","Concetti fondamentali della storia dell'arte, 1915"]}, en:{
  ruolo:"Swiss art historian",
  bio:"He taught at Basel, Berlin, Munich and Zurich, and is among the founders of art history as the analysis of forms.",
  idee:"In the <em>Principles of Art History</em> he describes the passage from Renaissance to Baroque through five pairs of categories (linear and painterly, plane and recession, closed and open form, multiplicity and unity, absolute and relative clarity). Style becomes a grammar of vision, describable independently of subjects.",
  opere:["Renaissance and Baroque, 1888","Principles of Art History, 1915"]}},
riegl:{nome:"Alois Riegl", date:"Linz, 1858 · Vienna, 1905", moduli:["07-stile"], it:{
  ruolo:"Storico dell'arte austriaco",
  bio:"Conservatore al Museo austriaco di arte e industria e professore a Vienna, studia tappeti, ornamenti e arti applicate prima delle grandi opere.",
  idee:"Contro chi spiega le forme artistiche con la tecnica e i materiali, introduce il <em>Kunstwollen</em>, la volontà artistica di un'epoca. Ogni periodo ha la sua, che va compresa dall'interno e non giudicata con i criteri di un'altra; da qui la rivalutazione di epoche ritenute decadenti, come la tarda antichità.",
  opere:["Problemi di stile, 1893","Industria artistica tardoromana, 1901"]}, en:{
  ruolo:"Austrian art historian",
  bio:"A curator at the Austrian Museum of Art and Industry and professor in Vienna, he studied carpets, ornament and the applied arts before the great works.",
  idee:"Against those who explained artistic forms through technique and materials, he introduced <em>Kunstwollen</em>, the artistic will of an age. Each period has its own, which must be understood from within and not judged by the criteria of another; hence the reappraisal of ages considered decadent, such as late antiquity.",
  opere:["Problems of Style, 1893","Late Roman Art Industry, 1901"]}},
schapiro:{nome:"Meyer Schapiro", date:"Šiauliai, 1904 · New York, 1996", moduli:["07-stile"], it:{
  ruolo:"Storico dell'arte statunitense",
  bio:"Nato in Lituania ed emigrato da bambino negli Stati Uniti, insegna per tutta la vita alla Columbia University; studia l'arte romanica e quella moderna.",
  idee:"Nel saggio <em>Style</em> (1953) definisce lo stile come forma costante, fatta di elementi, relazioni e qualità espressive, che rivela la personalità di un artista o la visione di un gruppo, e lo collega al contesto storico e sociale senza ridurlo a esso.",
  opere:["Style, 1953","L'arte moderna, 1978"]}, en:{
  ruolo:"American art historian",
  bio:"Born in Lithuania and emigrating to the United States as a child, he taught all his life at Columbia University; he studied Romanesque and modern art.",
  idee:"In the essay <em>Style</em> (1953) he defines style as constant form, made of elements, relations and expressive qualities, which reveals the personality of an artist or the outlook of a group, and links it to its historical and social context without reducing it to that context.",
  opere:["Style, 1953","Modern Art: 19th and 20th Centuries, 1978"]}},
goodman:{nome:"Nelson Goodman", date:"Somerville, 1906 · Needham, 1998", moduli:["07-stile","05-chi"], it:{
  ruolo:"Filosofo statunitense",
  bio:"Logico ed epistemologo, insegna a Harvard; prima della carriera accademica gestisce una galleria d'arte a Boston.",
  idee:"Tratta le arti come sistemi simbolici e distingue fra denotare (riferirsi a qualcosa) ed esemplificare (mostrare proprietà che si possiedono). Nel saggio sullo statuto dello stile (1975) critica l'idea che il soggetto sia il «che cosa» e lo stile il «come»: lo stesso tratto può funzionare in un modo o nell'altro.",
  opere:["I linguaggi dell'arte, 1968","Vedere e costruire il mondo, 1978"]}, en:{
  ruolo:"American philosopher",
  bio:"A logician and epistemologist, he taught at Harvard; before his academic career he ran an art gallery in Boston.",
  idee:"He treats the arts as symbol systems and distinguishes between denoting (referring to something) and exemplifying (showing properties one possesses). In the essay on the status of style (1975) he criticises the idea that subject is the “what” and style the “how”: the same feature can work either way.",
  opere:["Languages of Art, 1968","Ways of Worldmaking, 1978"]}},
pinotti:{nome:"Andrea Pinotti", date:"", moduli:["07-stile"], it:{
  ruolo:"Filosofo, studioso di estetica",
  bio:"Insegna estetica all'Università degli Studi di Milano e si occupa di teoria dell'immagine, empatia e ambienti immersivi.",
  idee:"Ha criticato lo <em>style transfer</em> per l'assunzione che contenuto e stile di un'immagine si lascino separare. Lo stile estratto da migliaia di immagini, astratto come un universale, opera poi come una matrice che genera immagini nuove; Pinotti chiama questa posizione un «platonismo artificiale».",
  opere:["Alla soglia dell'immagine, 2021"]}, en:{
  ruolo:"Philosopher, scholar of aesthetics",
  bio:"He teaches aesthetics at the University of Milan and works on image theory, empathy and immersive environments.",
  idee:"He has criticised <em>style transfer</em> for assuming that the content and style of an image can be separated. Style extracted from thousands of images, abstracted like a universal, then operates as a matrix generating new images; Pinotti calls this position an “artificial Platonism”.",
  opere:["Alla soglia dell'immagine, 2021"]}},
warburg:{nome:"Aby Warburg", date:"Amburgo, 1866 · 1929", moduli:["07-stile","10-attrattori"], it:{
  ruolo:"Storico dell'arte e della cultura tedesco",
  bio:"Primogenito di una famiglia di banchieri, cede la primogenitura al fratello in cambio della promessa di avere tutti i libri che desidera; la sua biblioteca diventerà il Warburg Institute di Londra.",
  idee:"Studia la sopravvivenza dell'antico nel Rinascimento attraverso le <em>Pathosformeln</em>, formule gestuali ed espressive che migrano da un'epoca all'altra. L'atlante <em>Mnemosyne</em>, tavole nere con centinaia di fotografie accostate, è un tentativo di mostrare per immagini queste migrazioni.",
  opere:["Il rituale del serpente, 1923","Atlante Mnemosyne, 1924–1929"]}, en:{
  ruolo:"German historian of art and culture",
  bio:"The eldest son of a banking family, he gave up his birthright to his brother in exchange for the promise of all the books he wanted; his library would become the Warburg Institute in London.",
  idee:"He studied the survival of antiquity in the Renaissance through <em>Pathosformeln</em>, gestural and expressive formulas that migrate from one age to another. The <em>Mnemosyne</em> atlas, black panels with hundreds of juxtaposed photographs, is an attempt to show these migrations through images.",
  opere:["The Serpent Ritual, 1923","Mnemosyne Atlas, 1924–1929"]}},
jung:{nome:"Carl Gustav Jung", date:"Kesswil, 1875 · Küsnacht, 1961", moduli:["07-stile"], it:{
  ruolo:"Psichiatra e psicoanalista svizzero",
  bio:"Collaboratore di Freud, se ne separa nel 1913 e fonda la psicologia analitica.",
  idee:"Accanto all'inconscio personale ipotizza un inconscio collettivo, popolato da archetipi: forme e predisposizioni comuni che generano immagini ricorrenti nei miti, nei sogni e nelle religioni (la Madre, l'Ombra, il Vecchio saggio). Gli archetipi sono matrici e non immagini fisse, e possono dare luogo a infinite varianti.",
  opere:["Tipi psicologici, 1921","Gli archetipi e l'inconscio collettivo, 1934–1954"]}, en:{
  ruolo:"Swiss psychiatrist and psychoanalyst",
  bio:"A collaborator of Freud, he broke with him in 1913 and founded analytical psychology.",
  idee:"Alongside the personal unconscious he hypothesised a collective unconscious, populated by archetypes: common forms and predispositions that generate recurring images in myths, dreams and religions (the Mother, the Shadow, the Wise Old Man). Archetypes are matrices and not fixed images, and can give rise to endless variants.",
  opere:["Psychological Types, 1921","The Archetypes and the Collective Unconscious, 1934–1954"]}},
tanni:{nome:"Valentina Tanni", date:"", moduli:["07-stile"], it:{
  ruolo:"Storica dell'arte e curatrice",
  bio:"Studia da oltre vent'anni il rapporto fra arte e tecnologie digitali e insegna al Politecnico di Milano.",
  idee:"Ha raccontato le culture visive della rete, dai meme all'arte post-internet, come pratiche estetiche a pieno titolo. Sostiene che una nuova tecnologia visiva, da sola, non basti più a innescare una rivoluzione artistica, ma che la sua sola esistenza cambi in modo sistemico percezione, possibilità e gusto.",
  opere:["Memestetica, 2020","Exit Reality, 2023"]}, en:{
  ruolo:"Art historian and curator",
  bio:"She has studied the relationship between art and digital technologies for over twenty years and teaches at the Politecnico di Milano.",
  idee:"She has described the visual cultures of the web, from memes to post-internet art, as aesthetic practices in their own right. She argues that a new visual technology is no longer enough on its own to trigger an artistic revolution, but that its mere existence changes perception, possibility and taste systemically.",
  opere:["Memestetica, 2020","Exit Reality, 2023"]}},

/* ---------- Modulo 8 · La zona media ---------- */
puliafito:{nome:"Alberto Puliafito", date:"", moduli:["08-zona-media","09-filtri"], it:{
  ruolo:"Giornalista e regista",
  bio:"Dirige la testata Slow News e si occupa di giornalismo, media e intelligenza artificiale.",
  idee:"Invita a non idealizzare la storia culturale, che è fatta per lo più di produzione mediocre. Sui dati di addestramento ha sostenuto la posizione opposta a quella di chi chiede di proteggerli: più voci diverse entrano nei dataset, più si attenua la riproduzione del pensiero dominante, e per questo ha chiesto alle IA di prendere i suoi testi.",
  opere:[]}, en:{
  ruolo:"Journalist and director",
  bio:"He edits the outlet Slow News and works on journalism, media and artificial intelligence.",
  idee:"He invites us not to idealise cultural history, which is made mostly of mediocre production. On training data he has taken the opposite position to those who ask for them to be protected: the more diverse voices enter the datasets, the more the reproduction of dominant thinking is attenuated, and for this reason he has asked AIs to take his texts.",
  opere:[]}},
broch:{nome:"Hermann Broch", date:"Vienna, 1886 · New Haven, 1951", moduli:["08-zona-media"], it:{
  ruolo:"Scrittore austriaco",
  bio:"Lascia l'industria tessile di famiglia per la letteratura; nel 1938, dopo l'annessione dell'Austria, viene arrestato e poi emigra negli Stati Uniti.",
  idee:"Nei saggi sul kitsch lo descrive come il male nel sistema dei valori dell'arte: il kitsch sostituisce il fare bene con il fare bello, imita l'effetto senza il lavoro che lo produce e offre all'uomo un'immagine rassicurante di sé.",
  opere:["I sonnambuli, 1930–1932","La morte di Virgilio, 1945","Il kitsch, saggi 1933 e 1950"]}, en:{
  ruolo:"Austrian writer",
  bio:"He left the family textile business for literature; in 1938, after the annexation of Austria, he was arrested and then emigrated to the United States.",
  idee:"In his essays on kitsch he describes it as the evil in the value system of art: kitsch replaces working well with working beautifully, imitates the effect without the labour that produces it and offers man a reassuring image of himself.",
  opere:["The Sleepwalkers, 1930–1932","The Death of Virgil, 1945","Essays on kitsch, 1933 and 1950"]}},
greenberg:{nome:"Clement Greenberg", date:"New York, 1909 · 1994", moduli:["08-zona-media"], it:{
  ruolo:"Critico d'arte statunitense",
  bio:"Il critico più influente dell'espressionismo astratto americano, sostenitore di Pollock.",
  idee:"In <em>Avanguardia e kitsch</em> (1939) oppone l'avanguardia, che riflette sui propri mezzi, al kitsch, prodotto dell'industrializzazione e della cultura di massa, che offre emozioni già pronte e ripete gli effetti dell'arte senza il loro lavoro.",
  opere:["Avanguardia e kitsch, 1939","Pittura modernista, 1960"]}, en:{
  ruolo:"American art critic",
  bio:"The most influential critic of American Abstract Expressionism, a champion of Pollock.",
  idee:"In <em>Avant-Garde and Kitsch</em> (1939) he sets the avant-garde, which reflects on its own means, against kitsch, a product of industrialisation and mass culture, which offers ready-made emotions and repeats the effects of art without their labour.",
  opere:["Avant-Garde and Kitsch, 1939","Modernist Painting, 1960"]}},

/* ---------- Modulo 9 · Filtri ---------- */
wittgenstein:{nome:"Ludwig Wittgenstein", date:"Vienna, 1889 · Cambridge, 1951", moduli:["09-filtri","10-attrattori"], it:{
  ruolo:"Filosofo austriaco",
  bio:"Figlio di una delle famiglie più ricche di Vienna, studia ingegneria, poi logica con Russell a Cambridge; combatte nella Prima guerra mondiale, fa il maestro elementare e infine torna a Cambridge.",
  idee:"Nel <em>Tractatus</em> traccia i limiti di ciò che si può dire: «i limiti del mio linguaggio significano i limiti del mio mondo». Nelle <em>Ricerche filosofiche</em> abbandona l'idea di una lingua che rispecchia il mondo e descrive il significato come uso, dentro giochi linguistici e forme di vita.",
  opere:["Tractatus logico-philosophicus, 1921","Ricerche filosofiche, 1953"]}, en:{
  ruolo:"Austrian philosopher",
  bio:"The son of one of the richest families in Vienna, he studied engineering, then logic with Russell at Cambridge; he fought in the First World War, worked as a primary-school teacher and finally returned to Cambridge.",
  idee:"In the <em>Tractatus</em> he traces the limits of what can be said: “the limits of my language mean the limits of my world”. In the <em>Philosophical Investigations</em> he abandons the idea of a language that mirrors the world and describes meaning as use, within language games and forms of life.",
  opere:["Tractatus Logico-Philosophicus, 1921","Philosophical Investigations, 1953"]}},
yukhui:{nome:"Yuk Hui", date:"Hong Kong, 1985", moduli:["09-filtri"], it:{
  ruolo:"Filosofo della tecnologia",
  bio:"Formato come ingegnere informatico e come filosofo, ha insegnato in Germania e a Hong Kong; oggi insegna all'Università Erasmus di Rotterdam.",
  idee:"Contro l'idea di una sola tecnica universale propone il concetto di <em>cosmotecnica</em>, l'unificazione di ordine cosmico e ordine morale attraverso le attività tecniche. Ogni cultura ha avuto le sue cosmotecniche; pensarle al plurale apre la possibilità di sviluppi tecnologici diversi da quello occidentale moderno.",
  opere:["The Question Concerning Technology in China, 2016","Recursivity and Contingency, 2019"]}, en:{
  ruolo:"Philosopher of technology",
  bio:"Trained as a computer engineer and as a philosopher, he has taught in Germany and Hong Kong; he now teaches at Erasmus University Rotterdam.",
  idee:"Against the idea of a single universal technics he proposes the concept of <em>cosmotechnics</em>, the unification of cosmic order and moral order through technical activities. Every culture has had its own cosmotechnics; thinking of them in the plural opens up the possibility of technological developments different from the modern Western one.",
  opere:["The Question Concerning Technology in China, 2016","Recursivity and Contingency, 2019"]}},
columbro:{nome:"Donata Columbro", date:"", moduli:["09-filtri"], it:{
  ruolo:"Giornalista e divulgatrice di dati",
  bio:"Scrive di dati, tecnologia e società e tiene corsi di alfabetizzazione ai dati.",
  idee:"Mostra che i dati non sono mai neutri: chi li raccoglie, come li classifica e che cosa esclude produce discriminazioni. Ha descritto l'«algo-lingua», il linguaggio in codice con cui chi fa informazione sui social aggira i filtri automatici delle piattaforme.",
  opere:["Ti spiego il dato, 2021","Quando i dati discriminano, 2024"]}, en:{
  ruolo:"Journalist and data communicator",
  bio:"She writes about data, technology and society and teaches data literacy courses.",
  idee:"She shows that data are never neutral: whoever collects them, how they classify them and what they exclude produces discrimination. She has described “algospeak”, the coded language with which those who report on social media get around the platforms' automatic filters.",
  opere:["Ti spiego il dato, 2021","Quando i dati discriminano, 2024"]}},
unamuno:{nome:"Miguel de Unamuno", date:"Bilbao, 1864 · Salamanca, 1936", moduli:["09-filtri"], it:{
  ruolo:"Scrittore e filosofo spagnolo",
  bio:"Rettore dell'Università di Salamanca, esiliato durante la dittatura di Primo de Rivera; nel 1936 si oppone pubblicamente ai franchisti e muore pochi mesi dopo agli arresti domiciliari.",
  idee:"Al centro della sua filosofia c'è il «sentimento tragico» del contrasto fra ragione e desiderio di immortalità. Sostiene anche che una lingua sia una filosofia potenziale: si pensa sempre a partire da ciò che hanno pensato gli altri, depositato nel linguaggio.",
  opere:["Del sentimento tragico della vita, 1913","Nebbia, 1914"]}, en:{
  ruolo:"Spanish writer and philosopher",
  bio:"Rector of the University of Salamanca, exiled during the dictatorship of Primo de Rivera; in 1936 he publicly opposed the Francoists and died a few months later under house arrest.",
  idee:"At the centre of his philosophy lies the “tragic sense” of the conflict between reason and the desire for immortality. He also argues that a language is a potential philosophy: we always think on the basis of what others have thought, deposited in language.",
  opere:["The Tragic Sense of Life, 1913","Mist, 1914"]}},

/* ---------- Modulo 14 · Né buona né cattiva ---------- */
kranzberg:{nome:"Melvin Kranzberg", date:"St. Louis, 1917 · Atlanta, 1995", moduli:["14-macchine"], it:{
  ruolo:"Storico della tecnologia statunitense",
  bio:"Fondatore della Society for the History of Technology e della rivista <em>Technology and Culture</em>.",
  idee:"È noto per sei «leggi» della tecnologia (1986). La prima afferma che la tecnologia non è né buona né cattiva, e nemmeno neutrale: i suoi effetti dipendono dai contesti e spesso vanno ben oltre gli scopi immediati per cui è stata introdotta.",
  opere:["Technology and History: «Kranzberg's Laws», 1986"]}, en:{
  ruolo:"American historian of technology",
  bio:"Founder of the Society for the History of Technology and of the journal <em>Technology and Culture</em>.",
  idee:"He is known for six “laws” of technology (1986). The first states that technology is neither good nor bad, nor is it neutral: its effects depend on contexts and often go well beyond the immediate purposes for which it was introduced.",
  opere:["Technology and History: “Kranzberg's Laws”, 1986"]}},
feenberg:{nome:"Andrew Feenberg", date:"New York, 1943", moduli:["14-macchine"], it:{
  ruolo:"Filosofo della tecnologia",
  bio:"Allievo di Herbert Marcuse, ha insegnato a San Diego e alla Simon Fraser University di Vancouver.",
  idee:"Elabora una teoria critica della tecnologia: i criteri tecnici non bastano a determinare la forma di un artefatto (sottodeterminazione), e il margine che lasciano viene occupato da interessi e valori sociali. Per questo le tecnologie possono essere ridisegnate democraticamente, come mostra il Minitel francese trasformato dagli utenti in un sistema di messaggistica.",
  opere:["Critical Theory of Technology, 1991","Questioning Technology, 1999"]}, en:{
  ruolo:"Philosopher of technology",
  bio:"A student of Herbert Marcuse, he has taught in San Diego and at Simon Fraser University in Vancouver.",
  idee:"He develops a critical theory of technology: technical criteria are not enough to determine the form of an artefact (underdetermination), and the margin they leave is occupied by social interests and values. That is why technologies can be democratically redesigned, as shown by the French Minitel, which users turned into a messaging system.",
  opere:["Critical Theory of Technology, 1991","Questioning Technology, 1999"]}},
simondon:{nome:"Gilbert Simondon", date:"Saint-Étienne, 1924 · Palaiseau, 1989", moduli:["14-macchine"], it:{
  ruolo:"Filosofo francese",
  bio:"Insegna psicologia e filosofia alla Sorbona; la sua opera, a lungo poco letta, è stata riscoperta negli ultimi decenni.",
  idee:"Rivendica la dignità culturale degli oggetti tecnici, che evolvono secondo una propria logica di concretizzazione. Contro l'idea comune, la perfezione di una macchina non sta nell'automatismo ma in un margine di indeterminazione, che le permette di essere regolata, combinata con altre e aperta a usi non previsti.",
  opere:["Del modo di esistenza degli oggetti tecnici, 1958","L'individuazione alla luce delle nozioni di forma e d'informazione, 1958–1964"]}, en:{
  ruolo:"French philosopher",
  bio:"He taught psychology and philosophy at the Sorbonne; his work, little read for a long time, has been rediscovered in recent decades.",
  idee:"He claims cultural dignity for technical objects, which evolve according to their own logic of concretisation. Contrary to common belief, the perfection of a machine lies not in automatism but in a margin of indeterminacy, which allows it to be regulated, combined with others and opened to unforeseen uses.",
  opere:["On the Mode of Existence of Technical Objects, 1958","Individuation in Light of Notions of Form and Information, 1958–1964"]}},
echeverria:{nome:"Bolívar Echeverría", date:"Riobamba, 1941 · Città del Messico, 2010", moduli:["14-macchine"], it:{
  ruolo:"Filosofo ecuadoriano-messicano",
  bio:"Formato in Germania, insegna per decenni all'Università nazionale autonoma del Messico.",
  idee:"Rilegge Marx a partire dal valore d'uso: ogni tecnica racchiude molte attualizzazioni possibili, il capitale ne seleziona alcune e le altre restano latenti. Ha studiato anche le diverse forme della modernità, fra cui un «ethos barocco» latinoamericano.",
  opere:["La modernidad de lo barroco, 1998","Valor de uso y utopía, 1998"]}, en:{
  ruolo:"Ecuadorian-Mexican philosopher",
  bio:"Trained in Germany, he taught for decades at the National Autonomous University of Mexico.",
  idee:"He rereads Marx starting from use value: every technique contains many possible actualisations, capital selects some of them and the others remain latent. He also studied the different forms of modernity, including a Latin American “baroque ethos”.",
  opere:["La modernidad de lo barroco, 1998","Valor de uso y utopía, 1998"]}},
morozov:{nome:"Evgeny Morozov", date:"Soligorsk, 1984", moduli:["14-macchine"], it:{
  ruolo:"Saggista e critico della tecnologia",
  bio:"Nato in Bielorussia, è noto per le critiche al cyberutopismo e al «soluzionismo» tecnologico; ha realizzato il podcast <em>The Santiago Boys</em> sul progetto cileno Cybersyn.",
  idee:"Per anni ha demolito la retorica della Silicon Valley. Più di recente ha invitato la sinistra a uscire dall'alternativa fra regolare e rifiutare e ad appropriarsi dell'IA come infrastruttura di sperimentazione collettiva, con modelli pubblici, municipali e comunitari.",
  opere:["L'ingenuità della rete, 2011","Internet non salverà il mondo, 2013","Socialism After AI, 2025"]}, en:{
  ruolo:"Essayist and critic of technology",
  bio:"Born in Belarus, he is known for his critiques of cyber-utopianism and technological “solutionism”; he made the podcast <em>The Santiago Boys</em> on the Chilean Cybersyn project.",
  idee:"For years he demolished Silicon Valley rhetoric. More recently he has invited the left to move beyond the alternative between regulating and rejecting and to appropriate AI as an infrastructure for collective experimentation, with public, municipal and community models.",
  opere:["The Net Delusion, 2011","To Save Everything, Click Here, 2013","Socialism After AI, 2025"]}},
marx:{nome:"Karl Marx", date:"Treviri, 1818 · Londra, 1883", moduli:["14-macchine"], it:{
  ruolo:"Filosofo ed economista tedesco",
  bio:"Giornalista e militante, vive gran parte della vita in esilio a Londra, dove studia l'economia politica alla biblioteca del British Museum.",
  idee:"Analizza il capitalismo come sistema fondato sull'estrazione di plusvalore dal lavoro salariato. Nel <em>Capitale</em> dedica molte pagine alle macchine e, a proposito dei luddisti, scrive che gli operai devono imparare a distinguere le macchine dal loro uso capitalistico.",
  opere:["Manifesto del partito comunista (con F. Engels), 1848","Il capitale, libro I, 1867"]}, en:{
  ruolo:"German philosopher and economist",
  bio:"A journalist and activist, he lived most of his life in exile in London, where he studied political economy in the British Museum library.",
  idee:"He analyses capitalism as a system founded on the extraction of surplus value from wage labour. In <em>Capital</em> he devotes many pages to machinery and, with regard to the Luddites, writes that workers had to learn to distinguish between machinery and its capitalist use.",
  opere:["The Communist Manifesto (with F. Engels), 1848","Capital, volume I, 1867"]}},
hobsbawm:{nome:"Eric Hobsbawm", date:"Alessandria d'Egitto, 1917 · Londra, 2012", moduli:["14-macchine"], it:{
  ruolo:"Storico britannico",
  bio:"Cresciuto fra Vienna e Berlino, si trasferisce a Londra nel 1933; insegna al Birkbeck College.",
  idee:"Nel saggio sui distruttori di macchine (1952) mostra che i luddisti colpivano soprattutto i padroni che tagliavano i salari, e definisce la loro tattica una «contrattazione collettiva tramite sommossa». Le sue storie dell'Ottocento e del Novecento sono diventate classici.",
  opere:["The Machine Breakers, 1952","Il secolo breve, 1994"]}, en:{
  ruolo:"British historian",
  bio:"Raised between Vienna and Berlin, he moved to London in 1933; he taught at Birkbeck College.",
  idee:"In the essay on the machine breakers (1952) he shows that the Luddites struck above all at employers who cut wages, and defines their tactic as “collective bargaining by riot”. His histories of the nineteenth and twentieth centuries have become classics.",
  opere:["The Machine Breakers, 1952","The Age of Extremes, 1994"]}},
bender:{nome:"Emily M. Bender", date:"", moduli:["14-macchine"], it:{
  ruolo:"Linguista computazionale",
  bio:"Insegna linguistica all'Università di Washington.",
  idee:"Con Timnit Gebru e altre ricercatrici ha proposto nel 2021 la metafora dei «pappagalli stocastici», sistemi che ricombinano forme linguistiche senza accesso al significato. Con la sociologa Alex Hanna ha scritto un libro che legge l'IA come un'etichetta di marketing e propone un rifiuto strategico.",
  opere:["On the Dangers of Stochastic Parrots, 2021","L'inganno dell'intelligenza artificiale (con A. Hanna), 2025"]}, en:{
  ruolo:"Computational linguist",
  bio:"She teaches linguistics at the University of Washington.",
  idee:"With Timnit Gebru and other researchers she proposed in 2021 the metaphor of “stochastic parrots”, systems that recombine linguistic forms without access to meaning. With the sociologist Alex Hanna she has written a book that reads AI as a marketing label and proposes strategic refusal.",
  opere:["On the Dangers of Stochastic Parrots, 2021","The AI Con (with A. Hanna), 2025"]}},
crawford:{nome:"Kate Crawford", date:"", moduli:["14-macchine"], it:{
  ruolo:"Studiosa dei media e dell'IA",
  bio:"Ricercatrice australiana, insegna alla University of Southern California e lavora presso Microsoft Research.",
  idee:"Nell'<em>Atlante dell'IA</em> descrive l'intelligenza artificiale come un'industria estrattiva che consuma minerali, energia, acqua, lavoro sottopagato e dati, e come una tecnologia di classificazione che riproduce gerarchie sociali.",
  opere:["Atlante dell'intelligenza artificiale, 2021"]}, en:{
  ruolo:"Scholar of media and AI",
  bio:"An Australian researcher, she teaches at the University of Southern California and works at Microsoft Research.",
  idee:"In the <em>Atlas of AI</em> she describes artificial intelligence as an extractive industry that consumes minerals, energy, water, underpaid labour and data, and as a technology of classification that reproduces social hierarchies.",
  opere:["Atlas of AI, 2021"]}},
merchant:{nome:"Brian Merchant", date:"", moduli:["14-macchine"], it:{
  ruolo:"Giornalista statunitense",
  bio:"Si occupa di tecnologia e lavoro; è stato columnist del <em>Los Angeles Times</em>.",
  idee:"In <em>Blood in the Machine</em> racconta la rivolta luddista e la propone come modello per i lavoratori minacciati dalle grandi aziende tecnologiche: i luddisti non si opponevano alle macchine in sé, ma al modo in cui venivano introdotte senza che chi lavorava avesse voce.",
  opere:["The One Device, 2017","Blood in the Machine, 2023"]}, en:{
  ruolo:"American journalist",
  bio:"He covers technology and labour; he was a columnist for the <em>Los Angeles Times</em>.",
  idee:"In <em>Blood in the Machine</em> he tells the story of the Luddite revolt and proposes it as a model for workers threatened by the big technology companies: the Luddites did not oppose machines as such, but the way they were introduced without those who worked having a say.",
  opere:["The One Device, 2017","Blood in the Machine, 2023"]}},
panzieri:{nome:"Raniero Panzieri", date:"Roma, 1921 · Torino, 1964", moduli:["14-macchine"], it:{
  ruolo:"Intellettuale e militante socialista",
  bio:"Dirigente del Partito socialista, fonda nel 1961 la rivista <em>Quaderni Rossi</em>, all'origine dell'operaismo italiano.",
  idee:"Critica la fiducia nel progresso tecnico diffusa nella sinistra: l'uso capitalistico delle macchine determina lo stesso sviluppo tecnologico, e i rapporti di produzione stanno dentro le forze produttive. Non chiede di rinunciare alle macchine ma di contenderne la forma con il controllo operaio.",
  opere:["Sull'uso capitalistico delle macchine nel neocapitalismo, 1961"]}, en:{
  ruolo:"Socialist intellectual and activist",
  bio:"A leader of the Socialist Party, in 1961 he founded the journal <em>Quaderni Rossi</em>, at the origin of Italian <em>operaismo</em>.",
  idee:"He criticised the faith in technical progress widespread on the left: the capitalist use of machines determines technological development itself, and the relations of production lie within the productive forces. He did not ask for machines to be renounced but for their form to be contested through workers' control.",
  opere:["The Capitalist Use of Machinery: Marx Versus the Objectivists, 1961"]}},
napoleoni:{nome:"Claudio Napoleoni", date:"L'Aquila, 1924 · Torino, 1988", moduli:["14-macchine"], it:{
  ruolo:"Economista italiano",
  bio:"Studioso di economia politica e senatore della Sinistra indipendente.",
  idee:"Giudica insostenibile la distinzione marxiana fra la macchina e il suo uso: una macchina usata in modo non capitalistico sarebbe di fatto un'altra macchina.",
  opere:["Discorso sull'economia politica, 1985"]}, en:{
  ruolo:"Italian economist",
  bio:"A scholar of political economy and a senator for the Independent Left.",
  idee:"He judged Marx's distinction between the machine and its use untenable: a machine used in a non-capitalist way would in fact be a different machine.",
  opere:["Discorso sull'economia politica, 1985"]}},
gramsci:{nome:"Antonio Gramsci", date:"Ales, 1891 · Roma, 1937", moduli:["14-macchine"], it:{
  ruolo:"Filosofo e dirigente politico",
  bio:"Fondatore del settimanale <em>L'Ordine Nuovo</em> e tra i fondatori del Partito comunista d'Italia, viene arrestato dal regime fascista nel 1926 e scrive in carcere i <em>Quaderni</em>.",
  idee:"Elabora i concetti di egemonia culturale e di intellettuale organico. Rifiuta la separazione fra lavoro tecnico e intellettuale, perché non si può separare l'<em>homo faber</em> dall'<em>homo sapiens</em>, e vede nelle macchine un possibile fattore di autonomia quando chi lavora ne conquista la gestione collettiva.",
  opere:["Quaderni del carcere, 1929–1935","Lettere dal carcere, postume"]}, en:{
  ruolo:"Philosopher and political leader",
  bio:"Founder of the weekly <em>L'Ordine Nuovo</em> and one of the founders of the Communist Party of Italy, he was arrested by the Fascist regime in 1926 and wrote the <em>Notebooks</em> in prison.",
  idee:"He developed the concepts of cultural hegemony and the organic intellectual. He rejected the separation between technical and intellectual labour, because <em>homo faber</em> cannot be separated from <em>homo sapiens</em>, and saw in machines a possible factor of autonomy when workers win their collective management.",
  opere:["Prison Notebooks, 1929–1935","Letters from Prison, posthumous"]}},
enzensberger:{nome:"Hans Magnus Enzensberger", date:"Kaufbeuren, 1929 · Monaco, 2022", moduli:["14-macchine"], it:{
  ruolo:"Poeta e saggista tedesco",
  bio:"Fra le voci più acute della cultura tedesca del dopoguerra, fonda la rivista <em>Kursbuch</em>.",
  idee:"Nel saggio sui media del 1970 distingue un uso repressivo, con un centro che trasmette a consumatori isolati, da un uso emancipatorio in cui ogni ricevente è anche trasmittente, e rimprovera alla sinistra di aver ridotto i media alla sola manipolazione.",
  opere:["Constituents of a Theory of the Media, 1970","Il mago dei numeri, 1997"]}, en:{
  ruolo:"German poet and essayist",
  bio:"Among the sharpest voices of post-war German culture, he founded the journal <em>Kursbuch</em>.",
  idee:"In his 1970 essay on the media he distinguishes a repressive use, with a centre transmitting to isolated consumers, from an emancipatory use in which every receiver is also a transmitter, and reproaches the left for having reduced the media to mere manipulation.",
  opere:["Constituents of a Theory of the Media, 1970","The Number Devil, 1997"]}},
haraway:{nome:"Donna Haraway", date:"Denver, 1944", moduli:["14-macchine"], it:{
  ruolo:"Filosofa e storica della scienza",
  bio:"Formata in biologia, insegna per decenni all'Università della California a Santa Cruz.",
  idee:"Nel <em>Manifesto cyborg</em> (1985) usa la figura del cyborg per rifiutare le opposizioni fra natura e artificio, umano e macchina, e invita il femminismo socialista ad assumersi la responsabilità delle tecnologie invece di rifugiarsi in una natura innocente.",
  opere:["Manifesto cyborg, 1985","Chthulucene, 2016"]}, en:{
  ruolo:"Philosopher and historian of science",
  bio:"Trained in biology, she taught for decades at the University of California, Santa Cruz.",
  idee:"In <em>A Cyborg Manifesto</em> (1985) she uses the figure of the cyborg to reject the oppositions between nature and artifice, human and machine, and invites socialist feminism to take responsibility for technologies instead of taking refuge in an innocent nature.",
  opere:["A Cyborg Manifesto, 1985","Staying with the Trouble, 2016"]}},
winner:{nome:"Langdon Winner", date:"1944", moduli:["14-macchine"], it:{
  ruolo:"Politologo e studioso della tecnologia",
  bio:"Insegna al Rensselaer Polytechnic Institute.",
  idee:"Nel saggio <em>Gli artefatti hanno una politica?</em> (1980) mostra che alcune tecnologie incorporano scelte politiche e che altre sono intrinsecamente legate a certi assetti sociali: il nucleare richiede un'organizzazione centralizzata, il solare si presta a forme decentrate.",
  opere:["Do Artifacts Have Politics?, 1980","The Whale and the Reactor, 1986"]}, en:{
  ruolo:"Political scientist and scholar of technology",
  bio:"He teaches at Rensselaer Polytechnic Institute.",
  idee:"In the essay <em>Do Artifacts Have Politics?</em> (1980) he shows that some technologies embody political choices and that others are intrinsically linked to certain social arrangements: nuclear power requires a centralised organisation, solar lends itself to decentralised forms.",
  opere:["Do Artifacts Have Politics?, 1980","The Whale and the Reactor, 1986"]}},
lorde:{nome:"Audre Lorde", date:"New York, 1934 · Saint Croix, 1992", moduli:["14-macchine"], it:{
  ruolo:"Poeta, saggista, attivista",
  bio:"Si definiva nera, lesbica, madre, guerriera, poeta; insegna allo Hunter College di New York.",
  idee:"Nel celebre intervento sugli attrezzi del padrone (1979) critica il femminismo accademico bianco che ignora differenze di razza, classe e orientamento: gli strumenti del padrone non smonteranno mai la casa del padrone.",
  opere:["Sister Outsider, 1984","Zami, 1982"]}, en:{
  ruolo:"Poet, essayist, activist",
  bio:"She described herself as Black, lesbian, mother, warrior, poet; she taught at Hunter College in New York.",
  idee:"In her famous talk on the master's tools (1979) she criticises white academic feminism for ignoring differences of race, class and sexual orientation: the master's tools will never dismantle the master's house.",
  opere:["Sister Outsider, 1984","Zami, 1982"]}},
weatherby:{nome:"Leif Weatherby", date:"", moduli:["14-macchine"], it:{
  ruolo:"Studioso di letteratura e teoria dei media",
  bio:"Insegna alla New York University, dove dirige il Digital Theory Lab.",
  idee:"Legge l'IA come materializzazione della razionalità decisionale del capitalismo, frutto di un secolo di teoria dell'ottimizzazione, economia neoliberale e informatica; osserva però che i modelli linguistici producono cultura, e che la loro logica minaccia anche la classe dei dirigenti.",
  opere:["Language Machines, 2025","Automate the C-Suite, 2025"]}, en:{
  ruolo:"Scholar of literature and media theory",
  bio:"He teaches at New York University, where he directs the Digital Theory Lab.",
  idee:"He reads AI as the materialisation of capitalism's decision-making rationality, the fruit of a century of optimisation theory, neoliberal economics and computer science; he observes, however, that language models produce culture, and that their logic threatens the managerial class too.",
  opere:["Language Machines, 2025","Automate the C-Suite, 2025"]}},
beer:{nome:"Stafford Beer", date:"Londra, 1926 · Toronto, 2002", moduli:["14-macchine"], it:{
  ruolo:"Cibernetico britannico",
  bio:"Consulente di management, fondatore della cibernetica organizzativa.",
  idee:"Con il <em>Viable System Model</em> descrive le organizzazioni come sistemi capaci di autoregolarsi. Fra il 1971 e il 1973, nel Cile di Allende, progetta con Fernando Flores Cybersyn, una rete di telex e modelli statistici per coordinare le industrie nazionalizzate.",
  opere:["Brain of the Firm, 1972","Platform for Change, 1975"]}, en:{
  ruolo:"British cybernetician",
  bio:"A management consultant, founder of organisational cybernetics.",
  idee:"With the <em>Viable System Model</em> he describes organisations as self-regulating systems. Between 1971 and 1973, in Allende's Chile, he designed with Fernando Flores Cybersyn, a network of telexes and statistical models to coordinate the nationalised industries.",
  opere:["Brain of the Firm, 1972","Platform for Change, 1975"]}},
/* ---------- Modulo 10 · Gli attrattori semantici ---------- */
sperber:{nome:"Dan Sperber", date:"Cagnes-sur-Mer, 1942", moduli:["10-attrattori"], it:{
  ruolo:"Antropologo e scienziato cognitivo francese",
  bio:"Allievo di Lévi-Strauss, lavora a lungo al CNRS di Parigi, all'Institut Jean Nicod, e insegna poi alla Central European University. Unisce antropologia, psicologia cognitiva e filosofia del linguaggio.",
  idee:"Con Deirdre Wilson elabora la teoria della pertinenza, secondo cui comprendere un enunciato significa cercarne l'interpretazione più pertinente al minor costo. Nell'«epidemiologia delle rappresentazioni» descrive la cultura come distribuzione di idee che si trasformano a ogni passaggio; le variazioni convergono verso attrattori culturali, configurazioni favorite dal modo in cui è fatta la nostra mente.",
  opere:["<em>La pertinenza</em>, con D. Wilson, 1986","<em>Il contagio delle idee</em>, 1996","<em>The Enigma of Reason</em>, con H. Mercier, 2017"]}, en:{
  ruolo:"French anthropologist and cognitive scientist",
  bio:"A student of Lévi-Strauss, he worked for many years at the CNRS in Paris, at the Institut Jean Nicod, and later taught at the Central European University. He combines anthropology, cognitive psychology and philosophy of language.",
  idee:"With Deirdre Wilson he developed relevance theory, according to which understanding an utterance means looking for its most relevant interpretation at the lowest cost. In the “epidemiology of representations” he describes culture as a distribution of ideas that are transformed at every passage; variations converge towards cultural attractors, configurations favoured by the way our minds are made.",
  opere:["<em>Relevance</em>, with D. Wilson, 1986","<em>Explaining Culture</em>, 1996","<em>The Enigma of Reason</em>, with H. Mercier, 2017"]}},
cicerone:{nome:"Marco Tullio Cicerone", date:"Arpino, 106 a.C. · Formia, 43 a.C.", moduli:["10-attrattori"], it:{
  ruolo:"Oratore, filosofo e uomo politico romano",
  bio:"Il più celebre oratore della tarda repubblica romana, console nel 63 a.C., autore di trattati di retorica e filosofia oltre che di orazioni e lettere.",
  idee:"Nel <em>De oratore</em> tramanda l'arte della memoria attribuita al poeta Simonide di Ceo, secondo cui un oratore può affidare ogni parte del proprio discorso a un luogo di un edificio immaginato, per poi ripercorrerlo mentalmente nell'ordine voluto. Il metodo dei loci, diffuso anche dalla <em>Rhetorica ad Herennium</em>, resta la tecnica mnemonica più studiata ancora oggi.",
  opere:["<em>De oratore</em>, 55 a.C.","<em>Rhetorica ad Herennium</em> (attribuzione incerta), I sec. a.C."]}, en:{
  ruolo:"Roman orator, philosopher and statesman",
  bio:"The most celebrated orator of the late Roman Republic, consul in 63 BC, author of treatises on rhetoric and philosophy as well as speeches and letters.",
  idee:"In <em>De oratore</em> he hands down the art of memory attributed to the poet Simonides of Ceos, by which an orator can assign each part of a speech to a place in an imagined building, then walk through it mentally in the chosen order. The method of loci, also transmitted by the <em>Rhetorica ad Herennium</em>, remains the most studied mnemonic technique today.",
  opere:["<em>De oratore</em>, 55 BC","<em>Rhetorica ad Herennium</em> (attribution uncertain), 1st century BC"]}},
gardenfors:{nome:"Peter Gärdenfors", date:"Forsåkar, 1949", moduli:["10-attrattori"], it:{
  ruolo:"Filosofo e scienziato cognitivo svedese",
  bio:"Dottorato in filosofia all'Università di Lund nel 1974, dove insegna poi scienza cognitiva dal 1988 ed è oggi professore emerito.",
  idee:"Propone di descrivere i concetti come regioni di uno spazio geometrico costruito su dimensioni qualitative, con il vincolo che le regioni siano convesse; un'alternativa geometrica all'impostazione simbolica tradizionale. La teoria degli spazi concettuali si colloca a metà strada fra il simbolico e il connessionista nello spiegare la categorizzazione percettiva.",
  opere:["<em>Conceptual Spaces: The Geometry of Thought</em>, 2000","<em>The Geometry of Meaning</em>, 2014","<em>How Homo Became Sapiens</em>, 2003"]}, en:{
  ruolo:"Swedish philosopher and cognitive scientist",
  bio:"He received his PhD in philosophy from Lund University in 1974, where he later taught cognitive science from 1988 and is now professor emeritus.",
  idee:"He proposes describing concepts as regions of a geometric space built on quality dimensions, rather than on a symbolic basis, with the constraint that regions be convex. The theory of conceptual spaces offers a middle way between the symbolic and the connectionist for explaining perceptual categorisation.",
  opere:["<em>Conceptual Spaces: The Geometry of Thought</em>, 2000","<em>The Geometry of Meaning</em>, 2014","<em>How Homo Became Sapiens</em>, 2003"]}},
fauconnier:{nome:"Gilles Fauconnier e Mark Turner", date:"Fauconnier: 1944 · 2021 · Turner: 1954", moduli:["10-attrattori"], it:{
  ruolo:"Linguista francese e studioso americano di scienze cognitive",
  bio:"Fauconnier, formato in Francia, insegna a lungo all'Università della California a San Diego; Turner, letterato e cognitivista, alla Case Western Reserve University. Dalla loro collaborazione nasce la teoria dell'integrazione concettuale.",
  idee:"Il pensiero procede costruendo «spazi mentali» e fondendoli. In una rete di integrazione due input condividono uno spazio generico e vengono proiettati in una fusione, il <em>blend</em>, dove emerge una struttura che nessuno degli input conteneva. Metafore, controfattuali, invenzioni e battute di spirito nascono così.",
  opere:["Fauconnier, <em>Mental Spaces</em>, 1985","Fauconnier e Turner, <em>The Way We Think</em>, 2002","Turner, <em>The Origin of Ideas</em>, 2014"]}, en:{
  nome:"Gilles Fauconnier and Mark Turner",
  ruolo:"French linguist and American cognitive scientist",
  bio:"Fauconnier, trained in France, taught for many years at the University of California, San Diego; Turner, a literary scholar and cognitive scientist, at Case Western Reserve University. The theory of conceptual integration grew out of their collaboration.",
  idee:"Thought proceeds by building “mental spaces” and blending them. In an integration network two inputs share a generic space and are projected into a blend, where a structure emerges that neither input contained. Metaphors, counterfactuals, inventions and jokes are born this way.",
  opere:["Fauconnier, <em>Mental Spaces</em>, 1985","Fauconnier and Turner, <em>The Way We Think</em>, 2002","Turner, <em>The Origin of Ideas</em>, 2014"]}},
boehm:{nome:"Gottfried Boehm", date:"Braunau, 1942", moduli:["10-attrattori"], it:{
  ruolo:"Storico dell'arte e filosofo tedesco",
  bio:"Allievo di Gadamer, insegna a lungo storia dell'arte all'Università di Basilea, dove dirige un grande centro di ricerca sull'immagine.",
  idee:"Nel 1994 propone la «svolta iconica», l'idea che le immagini producano senso con mezzi propri e non siano semplici illustrazioni del linguaggio. Al centro sta la «differenza iconica», il contrasto fra la superficie materiale e ciò che vi appare, da cui nasce il significato visivo.",
  opere:["<em>Was ist ein Bild?</em> (a cura di), 1994","<em>Wie Bilder Sinn erzeugen</em>, 2007"]}, en:{
  ruolo:"German art historian and philosopher",
  bio:"A student of Gadamer, he taught art history for many years at the University of Basel, where he directed a large research centre on the image.",
  idee:"In 1994 he proposed the “iconic turn”, the idea that images produce meaning by their own means and are not mere illustrations of language. At its centre lies the “iconic difference”, the contrast between the material surface and what appears on it, from which visual meaning arises.",
  opere:["<em>Was ist ein Bild?</em> (editor), 1994","<em>Wie Bilder Sinn erzeugen</em>, 2007"]}},
eco:{nome:"Umberto Eco", date:"Alessandria, 1932 · Milano, 2016", moduli:["10-attrattori","12-didattica","13-tesi"], it:{
  ruolo:"Semiologo, filosofo e scrittore italiano",
  bio:"Si laurea a Torino con una tesi sull'estetica di Tommaso d'Aquino, lavora in Rai e in editoria, insegna semiotica a Bologna. Il successo mondiale del <em>Nome della rosa</em> lo rende uno degli intellettuali italiani più noti.",
  idee:"Con <em>Opera aperta</em> descrive l'opera come campo di letture possibili. Nella semiotica distingue il modello del dizionario, ordinato ad albero, da quello dell'enciclopedia, rete aperta di rimandi culturali che si riorganizza con l'uso e somiglia a un rizoma. Riflette anche sui limiti dell'interpretazione.",
  opere:["<em>Opera aperta</em>, 1962","<em>Trattato di semiotica generale</em>, 1975","<em>Semiotica e filosofia del linguaggio</em>, 1984","<em>I limiti dell'interpretazione</em>, 1990"]}, en:{
  ruolo:"Italian semiologist, philosopher and writer",
  bio:"He graduated in Turin with a thesis on the aesthetics of Thomas Aquinas, worked for RAI and in publishing, and taught semiotics in Bologna. The worldwide success of <em>The Name of the Rose</em> made him one of the best-known Italian intellectuals.",
  idee:"With <em>The Open Work</em> he describes the work as a field of possible readings. In semiotics he distinguishes the dictionary model, ordered as a tree, from the encyclopedia model, an open network of cultural references that reorganises itself through use and resembles a rhizome. He also reflected on the limits of interpretation.",
  opere:["<em>The Open Work</em>, 1962","<em>A Theory of Semiotics</em>, 1975","<em>Semiotics and the Philosophy of Language</em>, 1984","<em>The Limits of Interpretation</em>, 1990"]}},
bal:{nome:"Mieke Bal", date:"Heemstede, 1946", moduli:["10-attrattori"], it:{
  ruolo:"Teorica della cultura e videoartista olandese",
  bio:"Studia letteratura francese e comparata, insegna a lungo all'Università di Amsterdam, dove fonda una scuola di analisi culturale. Accanto alla teoria realizza film e installazioni.",
  idee:"Dalla narratologia passa all'analisi delle immagini e delle mostre. Il significato di un'opera si dispiega nel tempo, negli atti di lettura e riconoscimento di chi guarda; i concetti stessi «viaggiano» fra discipline e cambiano strada facendo.",
  opere:["<em>Narratology</em>, 1985","<em>Reading «Rembrandt»</em>, 1991","<em>Travelling Concepts in the Humanities</em>, 2002"]}, en:{
  ruolo:"Dutch cultural theorist and video artist",
  bio:"She studied French and comparative literature and taught for many years at the University of Amsterdam, where she founded a school of cultural analysis. Alongside theory she makes films and installations.",
  idee:"From narratology she moved on to the analysis of images and exhibitions. The meaning of a work unfolds over time, in the viewer's acts of reading and recognition; concepts themselves “travel” between disciplines and change along the way.",
  opere:["<em>Narratology</em>, 1985","<em>Reading “Rembrandt”</em>, 1991","<em>Travelling Concepts in the Humanities</em>, 2002"]}},
nagarjuna:{nome:"Nāgārjuna", date:"India meridionale, c. 150 · 250", moduli:["10-attrattori"], it:{
  ruolo:"Filosofo buddhista indiano",
  bio:"Della sua vita si sa poco con certezza e la tradizione l'ha avvolta di leggende; è considerato il fondatore della scuola Madhyamaka, la «via di mezzo», e uno dei pensatori più influenti del buddhismo mahāyāna.",
  idee:"Nulla possiede un'essenza propria (<em>svabhāva</em>): ogni cosa esiste in dipendenza da cause, condizioni, parti e designazioni convenzionali. Questa origine dipendente coincide con la vacuità (<em>śūnyatā</em>), cioè l'assenza di un fondamento autonomo, da non confondere con il nulla. Anche la vacuità, avverte, è vuota.",
  opere:["<em>Mūlamadhyamakakārikā</em> (Stanze della via di mezzo)","<em>Vigrahavyāvartanī</em> (La confutazione delle obiezioni)"]}, en:{
  ruolo:"Indian Buddhist philosopher",
  bio:"Little is known with certainty of his life, which tradition has wrapped in legend; he is considered the founder of the Madhyamaka school, the “middle way”, and one of the most influential thinkers of Mahāyāna Buddhism.",
  idee:"Nothing possesses an essence of its own (<em>svabhāva</em>): everything exists in dependence on causes, conditions, parts and conventional designations. This dependent origination coincides with emptiness (<em>śūnyatā</em>), the absence of an autonomous foundation, not to be confused with nothingness. Emptiness too, he warns, is empty.",
  opere:["<em>Mūlamadhyamakakārikā</em> (Fundamental Verses on the Middle Way)","<em>Vigrahavyāvartanī</em> (The Dispeller of Disputes)"]}},
/* ---------- Modulo 11 · Dal deepfake al deeptrue ---------- */
peirce:{nome:"Charles S. Peirce", date:"Cambridge, Massachusetts, 1839 · Milford, 1914", moduli:["11-deeptrue"], it:{
  ruolo:"Filosofo, logico e scienziato americano",
  bio:"Lavora per trent'anni alla U.S. Coast Survey come geodeta, insegna per breve tempo alla Johns Hopkins e muore in povertà, lasciando migliaia di pagine inedite.",
  idee:"Fondatore del pragmatismo e della semiotica moderna. Il segno è una relazione a tre fra segno, oggetto e interpretante; secondo il rapporto con l'oggetto distingue l'icona (somiglianza), l'indice (connessione fisica o causale) e il simbolo (convenzione). La fotografia, per lui, è insieme icona e indice.",
  opere:["«How to Make Our Ideas Clear», 1878","<em>Collected Papers</em>, postumi, 1931-1958"]}, en:{
  ruolo:"American philosopher, logician and scientist",
  bio:"He worked for thirty years at the U.S. Coast Survey as a geodesist, taught briefly at Johns Hopkins and died in poverty, leaving thousands of unpublished pages.",
  idee:"Founder of pragmatism and of modern semiotics. The sign is a three-way relation between sign, object and interpretant; according to its relation with the object he distinguishes the icon (resemblance), the index (physical or causal connection) and the symbol (convention). Photography, for him, is at once icon and index.",
  opere:["“How to Make Our Ideas Clear”, 1878","<em>Collected Papers</em>, posthumous, 1931–1958"]}},
krauss:{nome:"Rosalind Krauss", date:"Washington, 1941", moduli:["11-deeptrue"], it:{
  ruolo:"Critica e storica dell'arte americana",
  bio:"Formata a Harvard, scrive per «Artforum» e nel 1976 fonda la rivista «October»; insegna alla Columbia University.",
  idee:"Rilegge l'arte moderna e contemporanea con strumenti strutturalisti e semiotici. Nelle «Note sull'indice» mostra quanto l'arte degli anni Settanta lavori sulla traccia e sull'impronta, e fa della fotografia il modello di un segno indicale; critica inoltre il mito dell'originalità delle avanguardie.",
  opere:["«Notes on the Index», 1977","<em>L'originalità dell'avanguardia e altri miti modernisti</em>, 1985","<em>Celibi</em>, 1999"]}, en:{
  ruolo:"American art critic and historian",
  bio:"Trained at Harvard, she wrote for <em>Artforum</em> and in 1976 founded the journal <em>October</em>; she teaches at Columbia University.",
  idee:"She rereads modern and contemporary art with structuralist and semiotic tools. In the “Notes on the Index” she shows how much 1970s art works on the trace and the imprint, and makes photography the model of an indexical sign; she also criticises the myth of avant-garde originality.",
  opere:["“Notes on the Index”, 1977","<em>The Originality of the Avant-Garde and Other Modernist Myths</em>, 1985","<em>Bachelors</em>, 1999"]}},
galton:{nome:"Francis Galton", date:"Birmingham, 1822 · Haslemere, 1911", moduli:["11-deeptrue"], it:{
  ruolo:"Statistico, esploratore e scienziato britannico",
  bio:"Cugino di Charles Darwin, viaggia in Africa, si occupa di meteorologia, di impronte digitali e di misurazione delle capacità umane.",
  idee:"Introduce concetti statistici come la correlazione e la regressione verso la media. Conia nel 1883 il termine «eugenetica» e promuove un programma di selezione della popolazione, le cui conseguenze storiche sono state tragiche. Con la fotografia composita sovrappone ritratti per estrarre «tipi» umani.",
  opere:["<em>Hereditary Genius</em>, 1869","«Composite Portraits», 1878","<em>Inquiries into Human Faculty</em>, 1883"]}, en:{
  ruolo:"British statistician, explorer and scientist",
  bio:"A cousin of Charles Darwin, he travelled in Africa and worked on meteorology, fingerprints and the measurement of human abilities.",
  idee:"He introduced statistical concepts such as correlation and regression towards the mean. In 1883 he coined the term “eugenics” and promoted a programme of population selection whose historical consequences were tragic. With composite photography he superimposed portraits to extract human “types”.",
  opere:["<em>Hereditary Genius</em>, 1869","“Composite Portraits”, 1878","<em>Inquiries into Human Faculty</em>, 1883"]}},
steyerl:{nome:"Hito Steyerl", date:"Monaco di Baviera, 1966", moduli:["11-deeptrue"], it:{
  ruolo:"Artista, regista e saggista tedesca",
  bio:"Studia cinema a Tokyo e Monaco e filosofia a Vienna; insegna all'Università delle Arti di Berlino. I suoi video e installazioni sono esposti nei maggiori musei e biennali.",
  idee:"Analizza la circolazione delle immagini nel capitalismo digitale. La <em>poor image</em> è la copia degradata che circola liberamente, mentre la risoluzione diventa un segno di potere; più di recente ha descritto le immagini generate come «immagini medie», proiezioni statistiche di ciò che è già stato.",
  opere:["«In Defense of the Poor Image», 2009","<em>The Wretched of the Screen</em>, 2012","<em>Duty Free Art</em>, 2017","«Mean Images», 2023"]}, en:{
  ruolo:"German artist, filmmaker and essayist",
  bio:"She studied film in Tokyo and Munich and philosophy in Vienna; she teaches at the Berlin University of the Arts. Her videos and installations are shown in the major museums and biennials.",
  idee:"She analyses the circulation of images in digital capitalism. The <em>poor image</em> is the degraded copy that circulates freely, while resolution becomes a sign of power; more recently she has described generated images as “mean images”, statistical projections of what has already been.",
  opere:["“In Defense of the Poor Image”, 2009","<em>The Wretched of the Screen</em>, 2012","<em>Duty Free Art</em>, 2017","“Mean Images”, 2023"]}},
gursel:{nome:"Zeynep Devrim Gürsel", date:"", moduli:["11-deeptrue"], it:{
  ruolo:"Antropologa dei media",
  bio:"Antropologa e regista, ha lavorato a lungo sul fotogiornalismo internazionale osservando da vicino agenzie e redazioni.",
  idee:"Studia sul campo le agenzie fotografiche e le redazioni, cioè l'apparato che sceglie quali immagini della cronaca vedremo. Redattori e intermediari costruiscono «finzioni formative», visualizzazioni del mondo leggibili e coerenti con le attese del pubblico, prima ancora che con i fatti.",
  opere:["<em>Image Brokers: Visualizing World News in the Age of Digital Circulation</em>, 2016"]}, en:{
  ruolo:"Media anthropologist",
  bio:"An anthropologist and filmmaker, she has worked extensively on international photojournalism, observing agencies and newsrooms at close quarters.",
  idee:"She studies in the field the photo agencies and newsrooms, the apparatus that chooses which news images we will see. Editors and intermediaries build “formative fictions”, visualisations of the world that are legible and consistent with the public's expectations, even before being consistent with the facts.",
  opere:["<em>Image Brokers: Visualizing World News in the Age of Digital Circulation</em>, 2016"]}},
butler:{nome:"Judith Butler", date:"Cleveland, 1956", moduli:["11-deeptrue"], it:{
  ruolo:"Filosofa americana",
  bio:"Studia a Yale e insegna all'Università della California a Berkeley. È tra le voci più discusse della teoria critica contemporanea.",
  idee:"Nota per la teoria della performatività del genere, dopo il 2001 si occupa di vulnerabilità, lutto e violenza. Le «cornici» della guerra (fotografie, didascalie, istituzioni) decidono quali vite contano come vite e quali morti meritano lutto; quando le cornici circolano, possono però incrinarsi.",
  opere:["<em>Questione di genere</em>, 1990","<em>Vite precarie</em>, 2004","<em>Frames of War</em>, 2009"]}, en:{
  ruolo:"American philosopher",
  bio:"They studied at Yale and teach at the University of California, Berkeley. They are among the most debated voices in contemporary critical theory.",
  idee:"Known for the theory of gender performativity, after 2001 Butler turned to vulnerability, mourning and violence. The “frames” of war (photographs, captions, institutions) decide which lives count as lives and which deaths are grievable; when frames circulate, however, they can crack.",
  opere:["<em>Gender Trouble</em>, 1990","<em>Precarious Life</em>, 2004","<em>Frames of War</em>, 2009"]}},
fontcuberta:{nome:"Joan Fontcuberta", date:"Barcellona, 1955", moduli:["11-deeptrue"], it:{
  ruolo:"Fotografo, artista e saggista spagnolo",
  bio:"Lavora a lungo nella comunicazione e insegna in diverse università; nel 2013 riceve il premio Hasselblad.",
  idee:"Da decenni costruisce finti archivi, animali inesistenti e cosmonauti mai esistiti per mettere alla prova la credulità verso la fotografia. Teorizza la «postfotografia», in cui le immagini si producono e circolano in quantità tale che conta la loro credibilità più della loro verità.",
  opere:["<em>Fauna</em>, con P. Formiguera, 1987","<em>Il bacio di Giuda</em>, 1997","<em>La furia delle immagini</em>, 2016"]}, en:{
  ruolo:"Spanish photographer, artist and essayist",
  bio:"He worked for many years in communications and has taught at several universities; in 2013 he received the Hasselblad Award.",
  idee:"For decades he has built fake archives, non-existent animals and cosmonauts who never existed to test our credulity towards photography. He theorises “post-photography”, in which images are produced and circulate in such quantities that their credibility matters more than their truth.",
  opere:["<em>Fauna</em>, with P. Formiguera, 1987","<em>El beso de Judas</em>, 1997","<em>La furia de las imágenes</em>, 2016"]}},
freund:{nome:"Gisèle Freund", date:"Berlino, 1908 · Parigi, 2000", moduli:["11-deeptrue"], it:{
  ruolo:"Fotografa e sociologa franco-tedesca",
  bio:"Studia sociologia a Francoforte, fugge dal nazismo nel 1933 e si stabilisce a Parigi, dove si laurea alla Sorbona. Ritrae a colori i grandi scrittori del Novecento, da Joyce a Virginia Woolf.",
  idee:"La sua tesi del 1936 è uno dei primi studi sociologici sulla fotografia: lega la diffusione del mezzo all'ascesa della borghesia e mostra come l'apparente oggettività dell'obiettivo dipenda sempre dallo sguardo di chi fotografa e dalle esigenze di chi pubblica.",
  opere:["<em>La photographie en France au dix-neuvième siècle</em>, 1936","<em>Fotografia e società</em>, 1974"]}, en:{
  ruolo:"Franco-German photographer and sociologist",
  bio:"She studied sociology in Frankfurt, fled Nazism in 1933 and settled in Paris, where she took her degree at the Sorbonne. She portrayed in colour the great writers of the twentieth century, from Joyce to Virginia Woolf.",
  idee:"Her 1936 thesis is one of the first sociological studies of photography: it links the spread of the medium to the rise of the bourgeoisie and shows how the apparent objectivity of the lens always depends on the photographer's gaze and the needs of the publisher.",
  opere:["<em>La photographie en France au dix-neuvième siècle</em>, 1936","<em>Photography and Society</em>, 1974"]}},
didihuberman:{nome:"Georges Didi-Huberman", date:"Saint-Étienne, 1953", moduli:["11-deeptrue"], it:{
  ruolo:"Filosofo e storico dell'arte francese",
  bio:"Insegna all'École des hautes études en sciences sociales di Parigi; è autore di decine di libri sulle immagini e cura mostre.",
  idee:"Rilegge Warburg e la sopravvivenza delle forme e critica la storia dell'arte che riduce le immagini a ciò che sappiamo di esse. In <em>Immagini malgrado tutto</em> difende il valore delle quattro fotografie scattate dal Sonderkommando di Auschwitz, la cui imperfezione è inseparabile dalla loro forza di testimonianza.",
  opere:["<em>Davanti all'immagine</em>, 1990","<em>L'immagine insepolta</em>, 2002","<em>Immagini malgrado tutto</em>, 2003"]}, en:{
  ruolo:"French philosopher and art historian",
  bio:"He teaches at the École des hautes études en sciences sociales in Paris; he is the author of dozens of books on images and curates exhibitions.",
  idee:"He rereads Warburg and the survival of forms and criticises an art history that reduces images to what we know about them. In <em>Images in Spite of All</em> he defends the value of the four photographs taken by the Auschwitz Sonderkommando, whose imperfection is inseparable from their force as testimony.",
  opere:["<em>Confronting Images</em>, 1990","<em>The Surviving Image</em>, 2002","<em>Images in Spite of All</em>, 2003"]}},
manray:{nome:"Man Ray", date:"Filadelfia, 1890 · Parigi, 1976", moduli:["11-deeptrue"], it:{
  ruolo:"Artista e fotografo americano",
  bio:"Nato Emmanuel Radnitzky, partecipa al dadaismo newyorkese con Duchamp e nel 1921 si trasferisce a Parigi, dove entra nel gruppo surrealista e lavora anche come fotografo di moda e ritrattista.",
  idee:"Sperimenta con i rayogrammi, fotografie ottenute senza macchina posando oggetti sulla carta sensibile, e con la solarizzazione. Per lui la fotografia è un mezzo d'invenzione più che di registrazione, come mostra anche l'episodio del falso ritratto di Poiret raccontato nell'autobiografia.",
  opere:["<em>Champs délicieux</em>, 1922","<em>Le Violon d'Ingres</em>, 1924","<em>Autoritratto</em>, autobiografia, 1963"]}, en:{
  ruolo:"American artist and photographer",
  bio:"Born Emmanuel Radnitzky, he took part in New York Dada with Duchamp and in 1921 moved to Paris, where he joined the Surrealist group and also worked as a fashion photographer and portraitist.",
  idee:"He experimented with rayographs, photographs made without a camera by placing objects on light-sensitive paper, and with solarisation. For him photography was a means of invention more than of recording, as the episode of the false portrait of Poiret recounted in his autobiography also shows.",
  opere:["<em>Champs délicieux</em>, 1922","<em>Le Violon d'Ingres</em>, 1924","<em>Self Portrait</em>, autobiography, 1963"]}},
/* ---------- Modulo 12 · Imparare con le macchine ---------- */
kosmyna:{nome:"Nataliya Kosmyna", date:"Ricercatrice, MIT Media Lab", moduli:["12-didattica"], it:{
  ruolo:"Ricercatrice in interfacce cervello-computer",
  bio:"Lavora al MIT Media Lab, dove si occupa di interfacce cervello-computer e di misure neurofisiologiche dell'attenzione e dell'apprendimento.",
  idee:"Nel 2025 ha guidato lo studio <em>Your Brain on ChatGPT</em>, diffuso come preprint prima della revisione paritaria per timore, ha spiegato, che le scuole adottassero in fretta i chatbot. Il risultato più citato riguarda il calo di connettività e di memoria in chi scrive con l'IA; meno citato quello della quarta sessione, in cui l'IA usata dopo la stesura autonoma migliora i saggi senza intaccare la memoria.",
  opere:["Your Brain on ChatGPT: Accumulation of Cognitive Debt when Using an AI Assistant for Essay Writing Task, 2025 (con altri)"]}, en:{
  ruolo:"Researcher in brain-computer interfaces",
  bio:"She works at the MIT Media Lab, where she studies brain-computer interfaces and neurophysiological measures of attention and learning.",
  idee:"In 2025 she led the study <em>Your Brain on ChatGPT</em>, released as a preprint before peer review out of fear, she explained, that schools would hastily adopt chatbots. The most cited result concerns the drop in connectivity and memory in those who write with AI; less cited is that of the fourth session, in which AI used after independent drafting improves the essays without harming memory.",
  opere:["Your Brain on ChatGPT: Accumulation of Cognitive Debt when Using an AI Assistant for Essay Writing Task, 2025 (with others)"]}},
waever:{nome:"Ole Wæver", date:"Danimarca, 1960", moduli:["12-didattica"], it:{
  ruolo:"Politologo, studioso di relazioni internazionali",
  bio:"Professore all'Università di Copenaghen, è una delle figure principali della cosiddetta Scuola di Copenaghen negli studi sulla sicurezza.",
  idee:"Ha elaborato la teoria della <em>securitizzazione</em>: un tema diventa questione di sicurezza quando qualcuno lo presenta come una minaccia esistenziale e il pubblico accetta questa cornice, che giustifica allora misure straordinarie. Lo schema descrive bene il modo in cui molte notizie sull'IA vengono trasformate in emergenze.",
  opere:["Securitization and Desecuritization, 1995","Security. A New Framework for Analysis, 1998 (con B. Buzan e J. de Wilde)"]}, en:{
  ruolo:"Political scientist, scholar of international relations",
  bio:"A professor at the University of Copenhagen, he is one of the leading figures of the so-called Copenhagen School of security studies.",
  idee:"He developed the theory of <em>securitisation</em>: an issue becomes a security matter when someone presents it as an existential threat and the audience accepts this framing, which then justifies extraordinary measures. The scheme describes well how many news stories about AI are turned into emergencies.",
  opere:["Securitization and Desecuritization, 1995","Security: A New Framework for Analysis, 1998 (with B. Buzan and J. de Wilde)"]}},
bastani:{nome:"Hamsa Bastani", date:"Docente, Wharton School", moduli:["12-didattica"], it:{
  ruolo:"Studiosa di scienza delle decisioni e apprendimento automatico",
  bio:"Insegna alla Wharton School dell'Università della Pennsylvania e si occupa di apprendimento automatico applicato a sanità, politiche pubbliche ed educazione.",
  idee:"Con il suo gruppo ha condotto un grande esperimento in una scuola superiore turca, con quasi mille studenti di matematica. L'IA che dà le soluzioni migliora gli esercizi e peggiora l'esame; una versione istruita come tutor, con suggerimenti degli insegnanti, protegge in larga parte l'apprendimento.",
  opere:["Generative AI without guardrails can harm learning, PNAS, 2025 (con altri)"]}, en:{
  ruolo:"Scholar of decision science and machine learning",
  bio:"She teaches at the Wharton School of the University of Pennsylvania and works on machine learning applied to healthcare, public policy and education.",
  idee:"With her group she ran a large experiment in a Turkish high school, with nearly a thousand mathematics students. AI that gives the solutions improves the exercises and worsens the exam; a version instructed as a tutor, with teachers' hints, largely protects learning.",
  opere:["Generative AI without guardrails can harm learning, PNAS, 2025 (with others)"]}},
kestin:{nome:"Gregory Kestin", date:"Docente di fisica, Harvard", moduli:["12-didattica"], it:{
  ruolo:"Fisico e studioso di didattica",
  bio:"Insegna fisica all'Università di Harvard e si occupa di metodi didattici basati sull'apprendimento attivo.",
  idee:"Ha guidato uno studio randomizzato in cui un tutor fondato su un modello linguistico, progettato con gli stessi principi della migliore didattica in aula, ha prodotto più apprendimento in meno tempo. La lezione che se ne ricava riguarda il progetto pedagogico più che la potenza del modello.",
  opere:["AI tutoring outperforms in-class active learning, Scientific Reports, 2025 (con altri)"]}, en:{
  ruolo:"Physicist and education researcher",
  bio:"He teaches physics at Harvard University and works on teaching methods based on active learning.",
  idee:"He led a randomised study in which a tutor based on a language model, designed on the same principles as the best classroom teaching, produced more learning in less time. The lesson to be drawn concerns the pedagogical design more than the power of the model.",
  opere:["AI tutoring outperforms in-class active learning, Scientific Reports, 2025 (with others)"]}},
ong:{nome:"Walter J. Ong", date:"Kansas City, 1912 · St. Louis, 2003", moduli:["12-didattica"], it:{
  ruolo:"Gesuita, studioso di letteratura e dei media",
  bio:"Allievo di Marshall McLuhan, ha insegnato a lungo alla Saint Louis University. Ha studiato la storia della retorica e il passaggio dalle culture orali a quelle della scrittura e della stampa.",
  idee:"Sostiene che la scrittura ristruttura la coscienza: la mente alfabetizzata pensa in modi che senza la scrittura sarebbero impossibili, persino quando si esprime a voce. Ogni tecnologia della parola cambia ciò che chiamiamo pensiero, e per questo il confronto con l'IA ha precedenti illustri.",
  opere:["Oralità e scrittura. Le tecnologie della parola, 1982","Ramus, Method, and the Decay of Dialogue, 1958"]}, en:{
  ruolo:"Jesuit, scholar of literature and media",
  bio:"A student of Marshall McLuhan, he taught for many years at Saint Louis University. He studied the history of rhetoric and the passage from oral cultures to those of writing and print.",
  idee:"He argues that writing restructures consciousness; the literate mind thinks in ways that would be impossible without writing, even when it expresses itself aloud. Every technology of the word changes what we call thought, which is why the encounter with AI has illustrious precedents.",
  opere:["Orality and Literacy: The Technologizing of the Word, 1982","Ramus, Method, and the Decay of Dialogue, 1958"]}},
blair:{nome:"Ann Blair", date:"1961", moduli:["12-didattica"], it:{
  ruolo:"Storica della cultura e del libro",
  bio:"Insegna storia all'Università di Harvard e si occupa della cultura dotta della prima età moderna.",
  idee:"In <em>Too Much to Know</em> mostra che la sensazione di avere troppo da leggere precede di secoli internet; dotti medievali e rinascimentali hanno inventato indici, florilegi, compendi e schedari per orientarsi nell'abbondanza dei libri.",
  opere:["Too Much to Know. Managing Scholarly Information before the Modern Age, 2010"]}, en:{
  ruolo:"Historian of culture and the book",
  bio:"She teaches history at Harvard University and works on the learned culture of the early modern period.",
  idee:"In <em>Too Much to Know</em> she shows that the feeling of having too much to read predates the internet by centuries; medieval and Renaissance scholars invented indexes, florilegia, compendia and card files to find their way through the abundance of books.",
  opere:["Too Much to Know: Managing Scholarly Information before the Modern Age, 2010"]}},
simon:{nome:"Herbert A. Simon", date:"Milwaukee, 1916 · Pittsburgh, 2001", moduli:["12-didattica"], it:{
  ruolo:"Economista, psicologo, pioniere dell'intelligenza artificiale",
  bio:"Ha insegnato alla Carnegie Mellon University. Premio Nobel per l'economia nel 1978, è stato anche uno dei fondatori dell'intelligenza artificiale simbolica, con il Logic Theorist e il General Problem Solver.",
  idee:"Ha introdotto il concetto di razionalità limitata. In un intervento del 1971 osserva che la ricchezza di informazione produce povertà di attenzione; il bene scarso diventa la capacità di scegliere che cosa leggere.",
  opere:["Il comportamento amministrativo, 1947","Le scienze dell'artificiale, 1969","Designing Organizations for an Information-Rich World, 1971"]}, en:{
  ruolo:"Economist, psychologist, pioneer of artificial intelligence",
  bio:"He taught at Carnegie Mellon University. Nobel laureate in economics in 1978, he was also one of the founders of symbolic artificial intelligence, with the Logic Theorist and the General Problem Solver.",
  idee:"He introduced the concept of bounded rationality. In a 1971 talk he observed that a wealth of information creates a poverty of attention; the scarce good becomes the ability to choose what to read.",
  opere:["Administrative Behavior, 1947","The Sciences of the Artificial, 1969","Designing Organizations for an Information-Rich World, 1971"]}},
borges:{nome:"Jorge Luis Borges", date:"Buenos Aires, 1899 · Ginevra, 1986", moduli:["12-didattica"], it:{
  ruolo:"Scrittore e poeta argentino",
  bio:"Bibliotecario e poi direttore della Biblioteca nazionale argentina, ha scritto racconti, saggi e poesie che giocano con labirinti, specchi, enciclopedie e biblioteche.",
  idee:"Nella <em>Biblioteca di Babele</em> immagina una biblioteca che contiene tutte le combinazioni possibili di lettere, e quindi ogni libro scritto e scrivibile, quasi tutti illeggibili. È diventata un'immagine ricorrente per pensare lo spazio delle possibilità di un modello generativo.",
  opere:["Finzioni, 1944","L'Aleph, 1949","Altre inquisizioni, 1952"]}, en:{
  ruolo:"Argentine writer and poet",
  bio:"A librarian and later director of the National Library of Argentina, he wrote stories, essays and poems that play with labyrinths, mirrors, encyclopedias and libraries.",
  idee:"In <em>The Library of Babel</em> he imagines a library containing every possible combination of letters, and therefore every book written and writable, almost all of them unreadable. It has become a recurring image for thinking about the space of possibilities of a generative model.",
  opere:["Ficciones, 1944","The Aleph, 1949","Other Inquisitions, 1952"]}},
williams:{nome:"Raymond Williams", date:"Pandy, 1921 · Saffron Walden, 1988", moduli:["12-didattica"], it:{
  ruolo:"Critico e teorico della cultura gallese",
  bio:"Docente a Cambridge, è tra i fondatori dei cultural studies britannici. Ha scritto di letteratura, televisione, linguaggio e politica.",
  idee:"Rileggendo il rapporto marxiano fra base e sovrastruttura distingue due sensi di «determinazione»: la fissazione di limiti e l'esercizio di pressioni, da un lato, e la prefigurazione completa di un contenuto, dall'altro. Una tecnologia nasce in un contesto che la spinge in certe direzioni, senza fissarne ogni uso futuro.",
  opere:["Cultura e società, 1958","Televisione, 1974","Marxismo e letteratura, 1977"]}, en:{
  ruolo:"Welsh critic and cultural theorist",
  bio:"A lecturer at Cambridge, he is among the founders of British cultural studies. He wrote on literature, television, language and politics.",
  idee:"Rereading the Marxian relation between base and superstructure, he distinguishes two senses of “determination”: the setting of limits and the exertion of pressures, on the one hand, and the complete prefiguration of a content, on the other. A technology is born in a context that pushes it in certain directions, without fixing its every future use.",
  opere:["Culture and Society, 1958","Television: Technology and Cultural Form, 1974","Marxism and Literature, 1977"]}},
/* ---------- Modulo 5 · Chi l'ha fatto? (seconda parte) e modulo 4 ---------- */
tolstoj:{nome:"Lev Tolstoj", date:"Jasnaja Poljana, 1828 · Astapovo, 1910", moduli:["05-chi"], it:{
  ruolo:"Scrittore e pensatore russo",
  bio:"Autore di <em>Guerra e pace</em> e di <em>Anna Karenina</em>, dagli anni Ottanta dell'Ottocento attraversa una crisi religiosa che lo porta a un cristianesimo radicale, non violento e ostile alle istituzioni.",
  idee:"In <em>Che cos'è l'arte?</em> definisce l'arte come la trasmissione di un sentimento provato da chi crea, che contagia chi riceve l'opera. Il valore dipende dalla sincerità e dalla comunicabilità di quel sentimento, e gran parte dell'arte colta del suo tempo gli appare falsa.",
  opere:["Guerra e pace (1869)","Anna Karenina (1877)","Che cos'è l'arte? (1897)"]}, en:{
  nome:"Leo Tolstoy",
  ruolo:"Russian writer and thinker",
  bio:"The author of <em>War and Peace</em> and <em>Anna Karenina</em>, from the 1880s he went through a religious crisis that led him to a radical, non-violent Christianity hostile to institutions.",
  idee:"In <em>What Is Art?</em> he defines art as the transmission of a feeling experienced by the creator, which infects those who receive the work. Value depends on the sincerity and communicability of that feeling, and much of the high art of his time seemed false to him.",
  opere:["War and Peace (1869)","Anna Karenina (1877)","What Is Art? (1897)"]}},
collingwood:{nome:"Robin G. Collingwood", date:"Cartmel Fell, 1889 · Coniston, 1943", moduli:["05-chi"], it:{
  ruolo:"Filosofo, storico e archeologo britannico",
  bio:"Insegna a Oxford metafisica e filosofia, e lavora come archeologo della Britannia romana. Vicino all'idealismo di Croce, che traduce in inglese.",
  idee:"Distingue l'arte vera dall'artigianato e dall'intrattenimento. L'arte è espressione di un'emozione, che l'artista non conosce in anticipo e chiarisce proprio mentre la esprime; il pubblico partecipa ricreando a sua volta quell'esperienza.",
  opere:["The Principles of Art (1938)","The Idea of History (1946)"]}, en:{
  ruolo:"British philosopher, historian and archaeologist",
  bio:"He taught metaphysics and philosophy at Oxford and worked as an archaeologist of Roman Britain. He was close to the idealism of Croce, whom he translated into English.",
  idee:"He distinguishes art proper from craft and from amusement. Art is the expression of an emotion, which the artist does not know in advance and clarifies precisely in expressing it; the audience takes part by recreating that experience in turn.",
  opere:["The Principles of Art (1938)","The Idea of History (1946)"]}},
young:{nome:"Edward Young", date:"Upham, 1683 · Welwyn, 1765", moduli:["05-chi"], it:{
  ruolo:"Poeta e saggista inglese",
  bio:"Ecclesiastico, celebre in tutta Europa per le <em>Notti</em>, un lungo poema meditativo sulla morte che anticipa il gusto preromantico.",
  idee:"Nelle <em>Congetture sulla composizione originale</em> oppone l'opera originale, che cresce spontanea come una pianta dalla radice del genio, all'imitazione fabbricata con materiali altrui. Il testo influenza molto lo Sturm und Drang e l'idea romantica di originalità.",
  opere:["Le notti (1742-1745)","Conjectures on Original Composition (1759)"]}, en:{
  ruolo:"English poet and essayist",
  bio:"A clergyman, famous throughout Europe for <em>Night Thoughts</em>, a long meditative poem on death that anticipates pre-Romantic taste.",
  idee:"In the <em>Conjectures on Original Composition</em> he contrasts the original work, which grows spontaneously like a plant from the root of genius, with imitation manufactured from other people's materials. The text greatly influenced the Sturm und Drang and the Romantic idea of originality.",
  opere:["Night Thoughts (1742–1745)","Conjectures on Original Composition (1759)"]}},
kant:{nome:"Immanuel Kant", date:"Königsberg, 1724 · 1804", moduli:["05-chi"], it:{
  ruolo:"Filosofo tedesco",
  bio:"Trascorre la vita a Königsberg, dove insegna logica e metafisica. Con le tre <em>Critiche</em> ridisegna i confini della conoscenza, della morale e del giudizio.",
  idee:"Nella <em>Critica del giudizio</em> definisce il genio come il talento innato attraverso cui la natura dà la regola all'arte. Il genio produce opere esemplari senza poter spiegare come, e per questo la sua capacità non si può insegnare.",
  opere:["Critica della ragion pura (1781)","Critica della ragion pratica (1788)","Critica del giudizio (1790)"]}, en:{
  ruolo:"German philosopher",
  bio:"He spent his life in Königsberg, where he taught logic and metaphysics. With the three <em>Critiques</em> he redrew the boundaries of knowledge, morality and judgement.",
  idee:"In the <em>Critique of Judgement</em> he defines genius as the innate talent through which nature gives the rule to art. Genius produces exemplary works without being able to explain how, and that is why its ability cannot be taught.",
  opere:["Critique of Pure Reason (1781)","Critique of Practical Reason (1788)","Critique of Judgement (1790)"]}},
nochlin:{nome:"Linda Nochlin", date:"New York, 1931 · 2017", moduli:["05-chi"], it:{
  ruolo:"Storica dell'arte statunitense",
  bio:"Studiosa del realismo ottocentesco, insegna al Vassar College, a Yale e all'Institute of Fine Arts di New York. È fra le fondatrici della storia dell'arte femminista.",
  idee:"Nel saggio del 1971 sposta la domanda sull'assenza di grandi artiste dalle presunte capacità individuali alle istituzioni: accademie, accesso al nudo dal vero, committenze, educazione. Il mito del genio appare così una costruzione sociale.",
  opere:["Why Have There Been No Great Women Artists? (1971)","Realism (1971)","Women, Art, and Power (1988)"]}, en:{
  ruolo:"American art historian",
  bio:"A scholar of nineteenth-century realism, she taught at Vassar College, Yale and the Institute of Fine Arts in New York. She is among the founders of feminist art history.",
  idee:"In her 1971 essay she shifts the question of the absence of great women artists from supposed individual abilities to institutions: academies, access to the live nude model, commissions, education. The myth of genius thus appears as a social construction.",
  opere:["Why Have There Been No Great Women Artists? (1971)","Realism (1971)","Women, Art, and Power (1988)"]}},
glaveanu:{nome:"Vlad Glăveanu", date:"", moduli:["05-chi"], it:{
  ruolo:"Psicologo culturale",
  bio:"Di origine romena, ha lavorato in Danimarca, Norvegia, Svizzera e Irlanda, ed è fra i principali studiosi di psicologia culturale della creatività.",
  idee:"Propone di studiare la creatività come un fenomeno distribuito, che emerge dalle relazioni fra chi crea, i pubblici, gli artefatti ereditati e le possibilità materiali e culturali, invece di cercarla dentro un individuo o in un oggetto.",
  opere:["Distributed Creativity (2014)","The Possible (2020)"]}, en:{
  ruolo:"Cultural psychologist",
  bio:"Of Romanian origin, he has worked in Denmark, Norway, Switzerland and Ireland, and is among the leading scholars of the cultural psychology of creativity.",
  idee:"He proposes studying creativity as a distributed phenomenon, emerging from the relations between creators, audiences, inherited artefacts and material and cultural possibilities, instead of looking for it inside an individual or an object.",
  opere:["Distributed Creativity (2014)","The Possible (2020)"]}},
latour:{nome:"Bruno Latour", date:"Beaune, 1947 · Parigi, 2022", moduli:["05-chi"], it:{
  ruolo:"Filosofo, sociologo e antropologo francese",
  bio:"Studia i laboratori scientifici come un etnografo, insegna all'École des Mines e a Sciences Po. Negli ultimi anni si dedica all'ecologia politica.",
  idee:"Con la teoria dell'attore-rete descrive ogni azione come l'effetto di una rete di attori umani e non umani, microbi, strumenti, testi, istituzioni. La capacità di agire si distribuisce lungo i nodi e non risiede in un centro unico.",
  opere:["La vita di laboratorio (1979, con Steve Woolgar)","Non siamo mai stati moderni (1991)","Riassemblare il sociale (2005)"]}, en:{
  ruolo:"French philosopher, sociologist and anthropologist",
  bio:"He studied scientific laboratories as an ethnographer and taught at the École des Mines and Sciences Po. In his last years he devoted himself to political ecology.",
  idee:"With actor-network theory he describes every action as the effect of a network of human and non-human actors, microbes, instruments, texts, institutions. The capacity to act is distributed along the nodes and does not reside in a single centre.",
  opere:["Laboratory Life (1979, with Steve Woolgar)","We Have Never Been Modern (1991)","Reassembling the Social (2005)"]}},
gell:{nome:"Alfred Gell", date:"Londra, 1945 · 1997", moduli:["05-chi"], it:{
  ruolo:"Antropologo britannico",
  bio:"Lavora sul campo in Papua Nuova Guinea e insegna alla London School of Economics.",
  idee:"In <em>Art and Agency</em> propone un'antropologia dell'arte centrata sull'azione invece che sul significato o sulla bellezza. Gli oggetti agiscono come agenti secondari, che trasmettono e orientano intenzioni di altri, e producono effetti su chi li incontra.",
  opere:["The Anthropology of Time (1992)","Art and Agency (1998)"]}, en:{
  ruolo:"British anthropologist",
  bio:"He did fieldwork in Papua New Guinea and taught at the London School of Economics.",
  idee:"In <em>Art and Agency</em> he proposes an anthropology of art centred on action rather than on meaning or beauty. Objects act as secondary agents, transmitting and directing the intentions of others, and produce effects on those who encounter them.",
  opere:["The Anthropology of Time (1992)","Art and Agency (1998)"]}},
clark:{nome:"Andy Clark", date:"1957", moduli:["05-chi"], it:{
  ruolo:"Filosofo della mente britannico",
  bio:"Ha insegnato a Sussex, Washington University ed Edimburgo; lavora fra filosofia, scienze cognitive e intelligenza artificiale.",
  idee:"Con David Chalmers formula la tesi della mente estesa: quando un supporto esterno, un taccuino o un dispositivo, svolge in modo affidabile una funzione cognitiva, fa parte del sistema che pensa. Gli esseri umani sono per lui cyborg nati.",
  opere:["The Extended Mind (1998, con David Chalmers)","Natural-Born Cyborgs (2003)","Surfing Uncertainty (2016)"]}, en:{
  ruolo:"British philosopher of mind",
  bio:"He has taught at Sussex, Washington University and Edinburgh; he works across philosophy, cognitive science and artificial intelligence.",
  idee:"With David Chalmers he formulated the extended mind thesis: when an external support, a notebook or a device, reliably performs a cognitive function, it is part of the system that thinks. Human beings are, for him, natural-born cyborgs.",
  opere:["The Extended Mind (1998, with David Chalmers)","Natural-Born Cyborgs (2003)","Surfing Uncertainty (2016)"]}},
chalmers:{nome:"David Chalmers", date:"Sydney, 1966", moduli:["05-chi"], it:{
  ruolo:"Filosofo della mente australiano",
  bio:"Studia matematica ad Adelaide e filosofia all'Università dell'Indiana con Douglas Hofstadter; insegna alla New York University.",
  idee:"Ha dato il nome al «problema difficile» della coscienza, cioè perché i processi cerebrali siano accompagnati da un'esperienza vissuta. Con Andy Clark sostiene che un taccuino o un dispositivo usato con costanza può far parte della mente di chi lo usa.",
  opere:["The Conscious Mind (1996)","The Extended Mind (1998, con Andy Clark)","Reality+ (2022)"]}, en:{
  ruolo:"Australian philosopher of mind",
  bio:"He studied mathematics in Adelaide and philosophy at Indiana University with Douglas Hofstadter; he teaches at New York University.",
  idee:"He gave its name to the “hard problem” of consciousness, that is, why brain processes come with lived experience. With Andy Clark he argues that a notebook or device in constant use can be part of its user's mind.",
  opere:["The Conscious Mind (1996)","The Extended Mind (1998, with Andy Clark)","Reality+ (2022)"]}},
turner:{nome:"William Turner", date:"Londra, 1775 · 1851", moduli:["05-chi"], it:{
  ruolo:"Pittore inglese",
  bio:"Entra da ragazzo alle scuole della Royal Academy, dove poi insegna prospettiva. Viaggia molto e riempie centinaia di taccuini; lascia le sue opere alla nazione britannica.",
  idee:"Porta il paesaggio al centro della pittura e fa della luce, dell'aria e del tempo atmosferico i veri soggetti del quadro, fino a dissolvere i contorni delle cose.",
  opere:["The Decline of the Carthaginian Empire (1817)","The Fighting Temeraire (1839)","Rain, Steam and Speed (1844)"]}, en:{
  ruolo:"English painter",
  bio:"He entered the Royal Academy schools as a boy and later taught perspective there. He travelled widely and filled hundreds of sketchbooks; he left his works to the British nation.",
  idee:"He brought landscape to the centre of painting and made light, air and weather the real subjects of the picture, until the outlines of things dissolve.",
  opere:["The Decline of the Carthaginian Empire (1817)","The Fighting Temeraire (1839)","Rain, Steam and Speed (1844)"]}},
shelley:{nome:"Mary Shelley", date:"Londra, 1797 · 1851", moduli:["05-chi"], it:{
  ruolo:"Scrittrice inglese",
  bio:"Figlia della filosofa Mary Wollstonecraft e di William Godwin. Nel 1816, sul lago di Ginevra con Percy Shelley e Byron, comincia Frankenstein, che esce anonimo due anni dopo.",
  idee:"Il suo romanzo racconta una creatura fatta di parti altrui e un autore che la abbandona. Nell'introduzione del 1831 scrive che l'invenzione consiste nel creare dal caos e non dal vuoto, perché i materiali devono essere già dati.",
  opere:["Frankenstein (1818, nuova edizione 1831)","Valperga (1823)","The Last Man (1826)"]}, en:{
  ruolo:"English writer",
  bio:"Daughter of the philosopher Mary Wollstonecraft and of William Godwin. In 1816, on Lake Geneva with Percy Shelley and Byron, she began Frankenstein, published anonymously two years later.",
  idee:"Her novel tells of a creature made of other people's parts and of an author who abandons it. In the 1831 introduction she writes that invention consists in creating out of chaos rather than out of void, since the materials must first be afforded.",
  opere:["Frankenstein (1818, new edition 1831)","Valperga (1823)","The Last Man (1826)"]}},
vaccari:{nome:"Franco Vaccari", date:"Modena, 1936", moduli:["05-chi"], it:{
  ruolo:"Artista e teorico della fotografia",
  bio:"Fra i protagonisti dell'arte concettuale italiana. Alla Biennale di Venezia del 1972 installa una cabina per fototessere e invita il pubblico a lasciare il proprio ritratto sulle pareti.",
  idee:"Parla di un inconscio tecnologico: la macchina fotografica struttura l'immagine secondo concetti di spazio, tempo e rappresentazione propri della cultura che l'ha prodotta, anche quando chi scatta non decide nulla.",
  opere:["Esposizione in tempo reale n. 4 (1972)","Fotografia e inconscio tecnologico (1979)"]}, en:{
  ruolo:"Artist and theorist of photography",
  bio:"One of the protagonists of Italian conceptual art. At the 1972 Venice Biennale he installed a photo booth and invited the public to leave their portraits on the walls.",
  idee:"He speaks of a technological unconscious: the camera structures the image according to concepts of space, time and representation proper to the culture that produced it, even when the person taking the picture decides nothing.",
  opere:["Exhibition in Real Time No. 4 (1972)","Fotografia e inconscio tecnologico (1979)"]}},
flusser:{nome:"Vilém Flusser", date:"Praga, 1920 · Bor u Tachova, 1991", moduli:["05-chi"], it:{
  ruolo:"Filosofo dei media",
  bio:"Ebreo praghese, fugge dal nazismo e vive a lungo in Brasile, poi in Francia. Scrive in ceco, portoghese, tedesco, inglese e francese.",
  idee:"Descrive la fotocamera come un apparato dotato di un programma: il fotografo gioca dentro le possibilità previste dalla macchina, e le immagini tecniche sono concetti tradotti in superfici.",
  opere:["Per una filosofia della fotografia (1983)","Immagini (1985)"]}, en:{
  ruolo:"Philosopher of media",
  bio:"A Jew from Prague, he fled Nazism and lived for a long time in Brazil, then in France. He wrote in Czech, Portuguese, German, English and French.",
  idee:"He describes the camera as an apparatus endowed with a program: the photographer plays within the possibilities foreseen by the machine, and technical images are concepts translated into surfaces.",
  opere:["Towards a Philosophy of Photography (1983)","Into the Universe of Technical Images (1985)"]}},
watts:{nome:"Alan Watts", date:"Chislehurst, 1915 · Mill Valley, 1973", moduli:["05-chi"], it:{
  ruolo:"Scrittore e divulgatore britannico",
  bio:"Trasferitosi negli Stati Uniti, diventa uno dei più noti interpreti occidentali del buddhismo zen e del taoismo, attraverso libri, conferenze e programmi radiofonici.",
  idee:"Insiste sull'illusione dell'io separato e sul carattere processuale della realtà. Nell'arte orientale vede un modo di fare in cui la mano, lo strumento e il materiale collaborano invece di essere dominati.",
  opere:["La via dello zen (1957)","The Book (1966)"]}, en:{
  ruolo:"British writer and popular interpreter",
  bio:"Having moved to the United States, he became one of the best-known Western interpreters of Zen Buddhism and Taoism, through books, lectures and radio programmes.",
  idee:"He insists on the illusion of the separate self and on the processual character of reality. In Eastern art he sees a way of making in which hand, tool and material collaborate instead of being dominated.",
  opere:["The Way of Zen (1957)","The Book (1966)"]}},
strachey:{nome:"Christopher Strachey", date:"Hampstead, 1916 · Oxford, 1975", moduli:["04-fare-arte"], it:{
  ruolo:"Informatico britannico",
  bio:"Insegnante di scuola, si appassiona ai calcolatori e lavora con Alan Turing sul Ferranti Mark 1 di Manchester. Diventerà professore di computazione a Oxford.",
  idee:"Scrive uno dei primi programmi per giocare a dama e, nel 1952, un generatore di lettere d'amore che combina parole da elenchi in un modello fisso. È considerato uno dei primi esempi di letteratura elettronica. Fonda con Dana Scott la semantica denotazionale.",
  opere:["Generatore di lettere d'amore (1952)","Fundamental Concepts in Programming Languages (1967)"]}, en:{
  ruolo:"British computer scientist",
  bio:"A schoolteacher, he became fascinated by computers and worked with Alan Turing on the Ferranti Mark 1 in Manchester. He later became professor of computation at Oxford.",
  idee:"He wrote one of the first draughts-playing programs and, in 1952, a love-letter generator that combined words from lists in a fixed template. It is considered one of the first examples of electronic literature. With Dana Scott he founded denotational semantics.",
  opere:["Love-letter generator (1952)","Fundamental Concepts in Programming Languages (1967)"]}},
balestrini:{nome:"Nanni Balestrini", date:"Milano, 1935 · Roma, 2019", moduli:["04-fare-arte"], it:{
  ruolo:"Poeta, scrittore e artista visivo",
  bio:"Fra i Novissimi e fondatori del Gruppo 63, attivo nella sinistra extraparlamentare negli anni Settanta, poi esule in Francia.",
  idee:"Con <em>Tape Mark I</em> usa nel 1961 un calcolatore IBM per ricombinare versi di testi diversi; nel romanzo <em>Tristano</em> ogni copia stampata è diversa dalle altre. La combinatoria diventa per lui un modo di sottrarre il testo all'io lirico.",
  opere:["Tape Mark I (1961)","Tristano (1966)","Vogliamo tutto (1971)"]}, en:{
  ruolo:"Poet, writer and visual artist",
  bio:"One of the Novissimi and founders of the Gruppo 63, active in the extra-parliamentary left in the 1970s, then an exile in France.",
  idee:"With <em>Tape Mark I</em> in 1961 he used an IBM computer to recombine lines from different texts; in the novel <em>Tristano</em> every printed copy is different from the others. Combinatorics became for him a way of removing the text from the lyric self.",
  opere:["Tape Mark I (1961)","Tristano (1966)","We Want Everything (1971)"]}},
calvino:{nome:"Italo Calvino", date:"Santiago de las Vegas, 1923 · Siena, 1985", moduli:["04-fare-arte"], it:{
  ruolo:"Scrittore italiano",
  bio:"Partigiano, redattore Einaudi, vive a lungo a Parigi dove frequenta l'OuLiPo. Passa dal neorealismo alla trilogia fantastica e alla letteratura combinatoria.",
  idee:"In <em>Cibernetica e fantasmi</em> immagina una macchina capace di scrivere letteratura per combinazione e ne trae una lezione sulla letteratura stessa, gioco combinatorio di elementi dati in cui l'autore perde il ruolo di demiurgo.",
  opere:["Le città invisibili (1972)","Il castello dei destini incrociati (1973)","Se una notte d'inverno un viaggiatore (1979)","Una pietra sopra (1980)"]}, en:{
  ruolo:"Italian writer",
  bio:"A partisan and an editor at Einaudi, he lived for a long time in Paris, where he frequented the OuLiPo. He moved from neorealism to the fantastic trilogy and to combinatorial literature.",
  idee:"In “Cybernetics and Ghosts” he imagines a machine capable of writing literature by combination and draws from it a lesson about literature itself, a combinatorial game of given elements in which the author loses the role of demiurge.",
  opere:["Invisible Cities (1972)","The Castle of Crossed Destinies (1973)","If on a Winter's Night a Traveller (1979)","The Uses of Literature (1980)"]}},
vanmeegeren:{nome:"Han van Meegeren", date:"Deventer, 1889 · Amsterdam, 1947", moduli:["05-chi"], it:{
  ruolo:"Pittore e falsario olandese",
  bio:"Pittore tradizionalista ignorato dalla critica, negli anni Trenta e Quaranta dipinge falsi Vermeer e de Hooch venduti a musei e collezionisti, fra cui Göring. Processato nel 1947, muore poco dopo la condanna.",
  idee:"Il suo caso è diventato un esempio classico in estetica: le stesse tele ammirate come capolavori furono disprezzate appena se ne conobbe l'autore, e ci si chiede se quel cambiamento riguardi l'opera o soltanto il nostro rapporto con essa.",
  opere:["La cena in Emmaus (1937)","Cristo e l'adultera (1942)"]}, en:{
  ruolo:"Dutch painter and forger",
  bio:"A traditionalist painter ignored by the critics, in the 1930s and 1940s he painted fake Vermeers and de Hoochs sold to museums and collectors, Göring among them. Tried in 1947, he died shortly after his conviction.",
  idee:"His case has become a classic example in aesthetics: the same canvases admired as masterpieces were despised as soon as their author was known, and one wonders whether that change concerns the work or only our relation to it.",
  opere:["The Supper at Emmaus (1937)","Christ and the Adulteress (1942)"]}},
/* ---------- Moduli 4, 6 e 8 · aggiunte del riordino ---------- */
navas:{nome:"Eduardo Navas", date:"Stati Uniti", moduli:["04-fare-arte"], it:{
  ruolo:"Teorico del remix e studioso di media",
  bio:"Insegna arte e media digitali alla Pennsylvania State University, dove applica i metodi della cultural analytics e delle digital humanities. Ha fondato la Net Art Review e ha curato alcune delle principali raccolte di studi sul remix.",
  idee:"Vede nel remix la struttura comune di musica, immagini e testi nell'epoca digitale. Con l'IA propone la nozione di metacreatività: il processo creativo si estende a sistemi non umani, e chi crea imposta i parametri di un processo che in parte si svolge da sé.",
  opere:["Remix Theory (2012)","Art, Media Design, and Postproduction (2018)","The Rise of Metacreativity (2023)"]}, en:{
  ruolo:"Remix theorist and media scholar",
  bio:"He teaches art and digital media at Pennsylvania State University, where he applies the methods of cultural analytics and the digital humanities. He founded the Net Art Review and has edited some of the main collections of remix studies.",
  idee:"He sees remix as the common structure of music, images and texts in the digital age. With AI he proposes the notion of metacreativity: the creative process extends to non-human systems, and the creator sets the parameters of a process that partly unfolds by itself.",
  opere:["Remix Theory (2012)","Art, Media Design, and Postproduction (2018)","The Rise of Metacreativity (2023)"]}},
condorcet:{nome:"Nicolas de Condorcet", date:"Ribemont, 1743 · Bourg-la-Reine, 1794", moduli:["06-copia"], it:{
  ruolo:"Matematico, filosofo e uomo politico",
  bio:"Segretario dell'Accademia delle scienze, deputato durante la Rivoluzione francese, girondino. Proscritto durante il Terrore, muore in carcere poco dopo l'arresto.",
  idee:"Sostiene il progresso indefinito dello spirito umano attraverso l'istruzione pubblica e la libera circolazione del sapere. Ritiene che i privilegi sui libri ostacolino quella circolazione e che le idee mal si prestino a essere oggetto di proprietà.",
  opere:["Frammenti sulla libertà di stampa (1776)","Abbozzo di un quadro storico dei progressi dello spirito umano (1795)"]}, en:{
  ruolo:"Mathematician, philosopher and politician",
  bio:"Secretary of the Academy of Sciences, a deputy during the French Revolution, a Girondin. Proscribed during the Terror, he died in prison shortly after his arrest.",
  idee:"He argued for the indefinite progress of the human mind through public education and the free circulation of knowledge. He held that privileges on books hindered that circulation and that ideas lend themselves poorly to being objects of property.",
  opere:["Fragments on the Freedom of the Press (1776)","Sketch for a Historical Picture of the Progress of the Human Mind (1795)"]}},
boyle:{nome:"James Boyle", date:"Scozia, 1959", moduli:["06-copia"], it:{
  ruolo:"Giurista, studioso della proprietà intellettuale",
  bio:"Insegna alla Duke University, dove ha fondato il Center for the Study of the Public Domain. È stato fra i primi membri del consiglio di Creative Commons e ha fondato Science Commons.",
  idee:"Descrive l'espansione della proprietà intellettuale come un secondo movimento delle recinzioni, che chiude il patrimonio comune delle idee. Difende il pubblico dominio come condizione dell'innovazione e della cultura, al pari di ciò che è protetto.",
  opere:["Shamans, Software and Spleens (1996)","The Public Domain (2008)","The Line (2024)"]}, en:{
  ruolo:"Legal scholar of intellectual property",
  bio:"He teaches at Duke University, where he founded the Center for the Study of the Public Domain. He was among the first board members of Creative Commons and founded Science Commons.",
  idee:"He describes the expansion of intellectual property as a second enclosure movement, fencing off the common heritage of ideas. He defends the public domain as a condition of innovation and culture, on a par with what is protected.",
  opere:["Shamans, Software and Spleens (1996)","The Public Domain (2008)","The Line (2024)"]}},
lessig:{nome:"Lawrence Lessig", date:"Rapid City, 1961", moduli:["06-copia"], it:{
  ruolo:"Giurista e attivista",
  bio:"Professore a Harvard, ha difeso davanti alla Corte suprema statunitense la causa contro il prolungamento del copyright del 1998, perdendola. Nel 2001 ha contribuito a fondare Creative Commons.",
  idee:"Sostiene che la cultura libera si nutre del riuso e che un copyright troppo esteso trasforma una cultura di lettura e scrittura in una cultura di sola lettura. Le licenze aperte servono a restituire agli autori la scelta di quali diritti trattenere.",
  opere:["Code (1999)","Free Culture (2004)","Remix (2008)"]}, en:{
  ruolo:"Legal scholar and activist",
  bio:"A professor at Harvard, he argued before the US Supreme Court the case against the 1998 copyright term extension, and lost. In 2001 he helped found Creative Commons.",
  idee:"He argues that free culture feeds on reuse and that over-extended copyright turns a read-write culture into a read-only culture. Open licences serve to give back to authors the choice of which rights to retain.",
  opere:["Code (1999)","Free Culture (2004)","Remix (2008)"]}},
elbakyan:{nome:"Alexandra Elbakyan", date:"Almaty, 1988", moduli:["06-copia"], it:{
  ruolo:"Programmatrice, fondatrice di Sci-Hub",
  bio:"Studentessa di neuroscienze in Kazakistan, nel 2011 crea Sci-Hub per accedere agli articoli scientifici protetti da paywall. Le cause intentate dagli editori la costringono a vivere lontana dagli Stati Uniti e dall'Europa.",
  idee:"Considera l'accesso alla conoscenza scientifica un diritto e i paywall una barriera ingiusta, soprattutto per i ricercatori dei paesi più poveri. Sci-Hub è diventato il simbolo della disobbedienza civile nell'editoria accademica.",
  opere:["Sci-Hub (dal 2011)"]}, en:{
  ruolo:"Programmer, founder of Sci-Hub",
  bio:"A neuroscience student in Kazakhstan, in 2011 she created Sci-Hub to access scientific articles behind paywalls. Lawsuits brought by publishers force her to live far from the United States and Europe.",
  idee:"She considers access to scientific knowledge a right and paywalls an unjust barrier, above all for researchers in poorer countries. Sci-Hub has become the symbol of civil disobedience in academic publishing.",
  opere:["Sci-Hub (since 2011)"]}},
swartz:{nome:"Aaron Swartz", date:"Highland Park, 1986 · New York, 2013", moduli:["06-copia"], it:{
  ruolo:"Programmatore e attivista",
  bio:"Da adolescente partecipa alla definizione di RSS e collabora all'infrastruttura di Creative Commons; è fra i primi sviluppatori di Reddit. Incriminato per aver scaricato milioni di articoli da JSTOR attraverso la rete del MIT, muore nel 2013, prima del processo.",
  idee:"Sostiene che il sapere, soprattutto quello prodotto con fondi pubblici, non possa essere proprietà privata, e che chi vi ha accesso abbia il dovere di condividerlo. Il suo caso ha reso visibile la sproporzione fra le pene previste e il danno.",
  opere:["Guerilla Open Access Manifesto (2008)"]}, en:{
  ruolo:"Programmer and activist",
  bio:"As a teenager he took part in defining RSS and worked on the infrastructure of Creative Commons; he was among the first developers of Reddit. Indicted for downloading millions of articles from JSTOR through MIT's network, he died in 2013, before the trial.",
  idee:"He argued that knowledge, especially knowledge produced with public funds, cannot be private property, and that those who have access to it have a duty to share it. His case made visible the disproportion between the penalties foreseen and the harm done.",
  opere:["Guerilla Open Access Manifesto (2008)"]}},
adorno:{nome:"Theodor W. Adorno", date:"Francoforte, 1903 · Visp, 1969", moduli:["08-zona-media"], it:{
  ruolo:"Filosofo, sociologo e musicologo",
  bio:"Esponente della Scuola di Francoforte, esule negli Stati Uniti durante il nazismo, torna in Germania nel dopoguerra e dirige l'Istituto per la ricerca sociale.",
  idee:"Con Max Horkheimer descrive l'industria culturale come un sistema che produce merci standardizzate e organizza il gusto del pubblico in categorie prevedibili. È severo con le forme popolari, dal jazz al cinema, giudizio oggi molto discusso.",
  opere:["Dialettica dell'illuminismo, con Horkheimer (1947)","Minima moralia (1951)","Teoria estetica (1970)"]}, en:{
  ruolo:"Philosopher, sociologist and musicologist",
  bio:"A leading figure of the Frankfurt School, an exile in the United States during Nazism, he returned to Germany after the war and directed the Institute for Social Research.",
  idee:"With Max Horkheimer he describes the culture industry as a system that produces standardised commodities and organises the public's taste into predictable categories. He is severe with popular forms, from jazz to cinema, a judgement much debated today.",
  opere:["Dialectic of Enlightenment, with Horkheimer (1947)","Minima Moralia (1951)","Aesthetic Theory (1970)"]}},
aristotele:{nome:"Aristotele", date:"Stagira, 384 · Calcide, 322 a.C.", moduli:["11-deeptrue"], it:{
  ruolo:"Filosofo greco",
  bio:"Entra giovanissimo nell'Accademia di Platone e vi resta vent'anni; più tardi fonda ad Atene il Liceo. I suoi scritti conservati sono appunti di lezione, densi e privi di ornamento.",
  idee:"Nella <em>Poetica</em> rovescia il giudizio platonico sull'imitazione. Imitare è un'attitudine naturale dell'essere umano, che impara imitando e prova piacere nel riconoscere; per questo guardiamo volentieri la riproduzione accurata di cose che, viste dal vero, ci ripugnerebbero. La tragedia è imitazione di un'azione, e produce negli spettatori pietà e terrore fino alla loro catarsi, un termine su cui si discute da secoli.",
  opere:["Poetica","Retorica","Politica, libro VIII"]}, en:{
  nome:"Aristotle",
  ruolo:"Greek philosopher",
  bio:"He entered Plato's Academy very young and stayed there twenty years; later he founded the Lyceum in Athens. His surviving writings are lecture notes, dense and unadorned.",
  idee:"In the <em>Poetics</em> he overturns Plato's judgement on imitation. Imitating is a natural human disposition, through which we learn and take pleasure in recognising; that is why we gladly look at accurate reproductions of things that, seen in reality, would repel us. Tragedy is the imitation of an action, and produces pity and fear in the spectators up to their catharsis, a term debated for centuries.",
  opere:["Poetics","Rhetoric","Politics, book VIII"]}},
james:{nome:"William James", date:"New York, 1842 · Chocorua, 1910", moduli:["11-deeptrue"], it:{
  ruolo:"Filosofo e psicologo statunitense",
  bio:"Fratello del romanziere Henry James, studia medicina, insegna a Harvard anatomia, psicologia e poi filosofia. I suoi <em>Principi di psicologia</em> sono uno dei testi fondativi della disciplina.",
  idee:"Rende popolare il pragmatismo, che aveva preso da Peirce dandogli un'impronta più personale. Una credenza è vera se ci guida con successo nell'esperienza e regge alla verifica; la verità diventa qualcosa che accade a un'idea, che si rende vera mettendosi alla prova.",
  opere:["Principi di psicologia, 1890","Pragmatismo, 1907","Il significato della verità, 1909"]}, en:{
  ruolo:"American philosopher and psychologist",
  bio:"The brother of the novelist Henry James, he studied medicine and taught anatomy, psychology and then philosophy at Harvard. His <em>Principles of Psychology</em> is one of the founding texts of the discipline.",
  idee:"He popularised pragmatism, which he had taken from Peirce, giving it a more personal stamp. A belief is true if it guides us successfully in experience and withstands verification; truth becomes something that happens to an idea, which is made true by being put to the test.",
  opere:["The Principles of Psychology, 1890","Pragmatism, 1907","The Meaning of Truth, 1909"]}},
gettier:{nome:"Edmund Gettier", date:"Baltimora, 1927 · Amherst, 2021", moduli:["11-deeptrue"], it:{
  ruolo:"Filosofo statunitense",
  bio:"Insegna a lungo all'Università del Massachusetts ad Amherst. È noto quasi soltanto per un articolo di tre pagine, scritto, secondo la leggenda accademica, per avere qualcosa da pubblicare.",
  idee:"Mostra con due controesempi che una credenza può essere vera e giustificata senza essere conoscenza, perché è vera per caso. La definizione di conoscenza come credenza vera giustificata, che si faceva risalire a Platone, non è più bastata, e la discussione sulle condizioni da aggiungere dura ancora.",
  opere:["Is Justified True Belief Knowledge?, 1963"]}, en:{
  ruolo:"American philosopher",
  bio:"He taught for many years at the University of Massachusetts Amherst. He is known almost solely for a three-page article written, according to academic legend, in order to have something to publish.",
  idee:"He showed with two counterexamples that a belief can be true and justified without being knowledge, because it is true by chance. The definition of knowledge as justified true belief, traced back to Plato, was no longer enough, and the discussion about what conditions to add is still going on.",
  opere:["Is Justified True Belief Knowledge?, 1963"]}},
goldman:{nome:"Alvin Goldman", date:"New York, 1938", moduli:["11-deeptrue"], it:{
  ruolo:"Filosofo statunitense",
  bio:"Insegna a lungo all'Università dell'Arizona e poi alla Rutgers. È uno dei fondatori dell'epistemologia contemporanea che dialoga con le scienze cognitive e con lo studio sociale della conoscenza.",
  idee:"Propone l'affidabilismo: una credenza è giustificata se nasce da un processo cognitivo che di regola produce credenze vere, come una buona vista in buona luce. Rende celebre l'esempio dei finti fienili, in cui un processo affidabile in un ambiente ingannevole produce una credenza vera che non è conoscenza.",
  opere:["Discrimination and Perceptual Knowledge, 1976","What Is Justified Belief?, 1979","Knowledge in a Social World, 1999"]}, en:{
  ruolo:"American philosopher",
  bio:"He taught for many years at the University of Arizona and then at Rutgers. He is one of the founders of contemporary epistemology in dialogue with the cognitive sciences and with the social study of knowledge.",
  idee:"He proposed reliabilism: a belief is justified if it arises from a cognitive process that as a rule produces true beliefs, such as good eyesight in good light. He made famous the example of the fake barns, in which a reliable process in a deceptive environment produces a true belief that is not knowledge.",
  opere:["Discrimination and Perceptual Knowledge, 1976","What Is Justified Belief?, 1979","Knowledge in a Social World, 1999"]}},
sontag:{nome:"Susan Sontag", date:"New York, 1933 · New York, 2004", moduli:["11-deeptrue"], it:{
  ruolo:"Saggista, scrittrice e regista statunitense",
  bio:"Scrive di letteratura, cinema, fotografia, malattia e politica, e diventa una delle figure pubbliche più discusse della cultura americana. Nel 1993 mette in scena <em>Aspettando Godot</em> nella Sarajevo assediata.",
  idee:"Nei saggi sulla fotografia osserva che ogni foto porta con sé la pretesa che quella cosa sia stata davanti all'obiettivo, e che proprio per questo può insieme documentare il dolore ed estetizzarlo. Decenni dopo, in <em>Davanti al dolore degli altri</em>, rivede in parte la tesi che le immagini ripetute anestetizzino chi guarda.",
  opere:["Sulla fotografia, 1977","Davanti al dolore degli altri, 2003"]}, en:{
  ruolo:"American essayist, writer and director",
  bio:"She wrote on literature, cinema, photography, illness and politics, and became one of the most debated public figures in American culture. In 1993 she staged <em>Waiting for Godot</em> in besieged Sarajevo.",
  idee:"In her essays on photography she observes that every photo carries the claim that the thing was in front of the lens, and that precisely for this reason it can at once document pain and aestheticise it. Decades later, in <em>Regarding the Pain of Others</em>, she partly revised the thesis that repeated images anaesthetise the viewer.",
  opere:["On Photography, 1977","Regarding the Pain of Others, 2003"]}},
bazin:{nome:"André Bazin", date:"Angers, 1918 · Nogent-sur-Marne, 1958", moduli:["11-deeptrue"], it:{
  ruolo:"Critico e teorico del cinema francese",
  bio:"Anima i cineclub nella Parigi del dopoguerra e nel 1951 fonda i Cahiers du cinéma, la rivista da cui usciranno i registi della Nouvelle Vague. Muore a quarant'anni, alla vigilia delle riprese dei Quattrocento colpi di Truffaut, che gli dedica il film.",
  idee:"Vede nella fotografia e nel cinema la nascita di un'immagine prodotta da un processo automatico, legata fisicamente a ciò che ritrae. Per questo difende il realismo del neorealismo italiano e di Renoir, il piano sequenza e la profondità di campo, contro il montaggio che costruisce il senso.",
  opere:["Ontologia dell'immagine fotografica, 1945","Che cosa è il cinema?, 1958-1962"]}, en:{
  ruolo:"French film critic and theorist",
  bio:"He ran film clubs in post-war Paris and in 1951 founded the Cahiers du cinéma, the magazine from which the directors of the Nouvelle Vague emerged. He died at forty, on the eve of the shooting of Truffaut's The 400 Blows, which Truffaut dedicated to him.",
  idee:"He saw in photography and cinema the birth of an image produced by an automatic process, physically linked to what it portrays. For this reason he defended the realism of Italian neorealism and of Renoir, the long take and depth of field, against montage that constructs meaning.",
  opere:["The Ontology of the Photographic Image, 1945","What Is Cinema?, 1958–1962"]}},
/* ---------- Modulo 13 · Una tesi con (e senza) l'IA ---------- */
zou:{nome:"James Zou", date:"Docente, Università di Stanford", moduli:["13-tesi"], it:{
  ruolo:"Informatico, ricercatore di apprendimento automatico",
  bio:"Insegna Biomedical Data Science a Stanford, con affiliazioni in informatica e ingegneria elettrica. Lavora sull'affidabilità dei sistemi di apprendimento automatico e sulle loro applicazioni in biologia e medicina.",
  idee:"Con Weixin Liang e altri ha mostrato nel 2023 che i rilevatori di testo generato scambiano per prodotti da una macchina più della metà dei temi scritti da studenti non madrelingua, perché misurano la prevedibilità della prosa; arricchendo il lessico degli stessi temi l'errore quasi scompare. Ne ha tratto un invito esplicito a non usare i rilevatori in ambito educativo.",
  opere:["«GPT detectors are biased against non-native English writers», <em>Patterns</em>, 2023 (con W. Liang, M. Yuksekgonul, Y. Mao, E. Wu)"]}, en:{
  ruolo:"Computer scientist, machine learning researcher",
  bio:"He teaches Biomedical Data Science at Stanford, with affiliations in computer science and electrical engineering. He works on the reliability of machine learning systems and their applications in biology and medicine.",
  idee:"With Weixin Liang and others he showed in 2023 that detectors of generated text mistake more than half of the essays written by non-native students for machine output, because they measure the predictability of prose; enriching the vocabulary of the same essays makes the error almost disappear. He drew from this an explicit call not to use detectors in education.",
  opere:["“GPT detectors are biased against non-native English writers”, <em>Patterns</em>, 2023 (with W. Liang, M. Yuksekgonul, Y. Mao, E. Wu)"]}},
/* ---------- Modulo 15 · Quanto inquina l'IA ---------- */
jevons:{nome:"William Stanley Jevons", date:"Liverpool, 1835 · Bexhill-on-Sea, 1882", moduli:["15-ambiente"], it:{
  ruolo:"Economista e logico inglese",
  bio:"Dopo alcuni anni come saggiatore alla zecca di Sydney torna in Inghilterra, insegna a Manchester e poi allo University College di Londra. È fra i fondatori della teoria marginalista del valore, con Carl Menger e Léon Walras.",
  idee:"In <em>The Coal Question</em> osserva che le macchine a vapore più efficienti avevano fatto crescere, invece che calare, il consumo britannico di carbone, perché rendevano conveniente usarle in molti più modi. È il paradosso di Jevons, o effetto rimbalzo, oggi richiamato per l'energia dei data center: rendere più efficiente un uso tende ad aumentarne la diffusione.",
  opere:["The Coal Question, 1865","The Theory of Political Economy, 1871","The Principles of Science, 1874"]}, en:{
  ruolo:"English economist and logician",
  bio:"After some years as assayer at the Sydney Mint he returned to England and taught in Manchester and then at University College London. With Carl Menger and Léon Walras he was one of the founders of the marginalist theory of value.",
  idee:"In <em>The Coal Question</em> he observed that more efficient steam engines had increased British coal consumption instead of reducing it, because they made it worthwhile to use them in many more ways. This is the Jevons paradox, or rebound effect, now invoked for the energy use of data centres: making a use more efficient tends to spread it further.",
  opere:["The Coal Question, 1865","The Theory of Political Economy, 1871","The Principles of Science, 1874"]}},
/* ---------- Modulo 5 · Chi l'ha fatto? (terza parte, dal corso di Estetica) ---------- */
becker:{nome:"Howard S. Becker", date:"Chicago, 1928 · San Francisco, 2023", moduli:["05-chi"], it:{
  ruolo:"Sociologo statunitense",
  bio:"Studiò la devianza, la professione medica e la musica, che conosceva da dentro perché per anni suonò il piano nei locali di Chicago. Insegnò a lungo alla Northwestern University.",
  idee:"Nei mondi dell'arte sostiene che ogni opera è il prodotto di una rete di cooperazione; chi fabbrica i colori, chi stampa, chi distribuisce, chi recensisce, chi compra. La figura dell'artista è il nome che quella rete dà a una delle persone che vi lavorano, scelta secondo convenzioni che cambiano da un mondo all'altro.",
  opere:["Outsiders, 1963","I mondi dell'arte, 1982"]}, en:{
  ruolo:"American sociologist",
  bio:"He studied deviance, the medical profession and music, which he knew from inside because for years he played piano in Chicago bars. He taught for a long time at Northwestern University.",
  idee:"In Art Worlds he argues that every work is the product of a network of cooperation: those who make the paints, print, distribute, review and buy. The figure of the artist is the name that network gives to one of the people working in it, chosen according to conventions that change from one world to another.",
  opere:["Outsiders, 1963","Art Worlds, 1982"]}},
durer:{nome:"Albrecht Dürer", date:"Norimberga, 1471 · 1528", moduli:["05-chi"], it:{
  ruolo:"Pittore e incisore tedesco",
  bio:"Viaggiò due volte in Italia e portò a nord le teorie rinascimentali della proporzione e della prospettiva. Le sue incisioni circolarono in tutta Europa e lo resero il primo artista con una fama davvero internazionale.",
  idee:"Firmò le opere con un monogramma riconoscibile, le sue iniziali una dentro l'altra, e lo difese come un marchio. Secondo Vasari protestò a Venezia contro Marcantonio Raimondi, che copiava le sue stampe; ottenne che l'incisore smettesse di usare il monogramma, non che smettesse di copiare.",
  opere:["Apocalisse, 1498","Autoritratto con pelliccia, 1500","Melencolia I, 1514"]}, en:{
  ruolo:"German painter and engraver",
  bio:"He travelled twice to Italy and brought the Renaissance theories of proportion and perspective north. His prints circulated throughout Europe and made him the first artist with a truly international reputation.",
  idee:"He signed his works with a recognisable monogram, his initials one inside the other, and defended it like a trademark. According to Vasari he complained in Venice about Marcantonio Raimondi, who copied his prints; he obtained that the engraver stop using the monogram, not that he stop copying.",
  opere:["Apocalypse, 1498","Self-Portrait with Fur-Trimmed Robe, 1500","Melencolia I, 1514"]}},
xiehe:{nome:"Xie He", date:"attivo nella Cina meridionale, prima metà del VI secolo", moduli:["05-chi"], it:{
  ruolo:"Pittore e critico cinese",
  bio:"Della sua vita non si sa quasi nulla. Il suo trattato di classificazione dei pittori è il più antico testo di critica pittorica cinese che ci sia giunto.",
  idee:"Formula i sei principi della pittura, che restano canonici per più di mille anni. Il primo chiede che l'opera abbia risonanza dello spirito; l'ultimo prescrive di trasmettere i modelli copiandoli, e mette così la copia dentro la definizione stessa del mestiere.",
  opere:["Registro della classificazione dei pittori antichi, VI secolo"]}, en:{
  ruolo:"Chinese painter and critic",
  bio:"Almost nothing is known of his life. His treatise classifying painters is the oldest text of Chinese painting criticism to have come down to us.",
  idee:"He formulated the six principles of painting, which remained canonical for more than a thousand years. The first asks that the work have spirit resonance; the last prescribes transmitting models by copying them, and so places copying within the very definition of the craft.",
  opere:["Record of the Classification of Old Painters, 6th century"]}},
levine:{nome:"Sherrie Levine", date:"Hazleton, Pennsylvania, 1947", moduli:["05-chi"], it:{
  ruolo:"Artista statunitense",
  bio:"Fece parte della cosiddetta Pictures Generation, il gruppo di artisti newyorkesi che fra anni Settanta e Ottanta lavorò sulle immagini già esistenti della pubblicità, della stampa e della storia dell'arte.",
  idee:"Rifotografa, ricopia e rifonde opere celebri di autori maschi, da Walker Evans a Degas a Duchamp, e le presenta con il proprio nome e il titolo After. Il gesto tocca insieme l'originalità, la proprietà e il genere dell'autore, ed è diventato il caso di scuola dell'appropriazione.",
  opere:["After Walker Evans, 1981","After Degas, anni Ottanta","Fountain (After Marcel Duchamp: A.P.), 1991"]}, en:{
  ruolo:"American artist",
  bio:"She belonged to the so-called Pictures Generation, the group of New York artists who in the 1970s and 1980s worked with existing images from advertising, the press and art history.",
  idee:"She rephotographs, recopies and recasts famous works by male artists, from Walker Evans to Degas to Duchamp, and presents them under her own name with the title After. The gesture touches at once on originality, ownership and the author's gender, and has become the textbook case of appropriation.",
  opere:["After Walker Evans, 1981","After Degas, 1980s","Fountain (After Marcel Duchamp: A.P.), 1991"]}},
evans:{nome:"Walker Evans", date:"Saint Louis, 1903 · New Haven, 1975", moduli:["05-chi"], it:{
  ruolo:"Fotografo statunitense",
  bio:"Lavorò negli anni Trenta per la Farm Security Administration, il programma governativo che documentava la povertà rurale durante la Grande Depressione. Nel 1938 fu il primo fotografo a cui il MoMA dedicò una mostra personale.",
  idee:"Uno stile volutamente frontale e asciutto, che chiamava documentario e che rifiutava l'effetto pittorico. Le fotografie scattate nel 1936 nella contea di Hale, in Alabama, con lo scrittore James Agee, sono diventate le immagini canoniche della Depressione.",
  opere:["American Photographs, 1938","Sia lode ora a uomini di fama, con James Agee, 1941"]}, en:{
  ruolo:"American photographer",
  bio:"In the 1930s he worked for the Farm Security Administration, the government programme that documented rural poverty during the Great Depression. In 1938 he was the first photographer to whom MoMA devoted a solo exhibition.",
  idee:"A deliberately frontal, spare style, which he called documentary and which refused pictorial effect. The photographs taken in 1936 in Hale County, Alabama, with the writer James Agee, have become the canonical images of the Depression.",
  opere:["American Photographs, 1938","Let Us Now Praise Famous Men, with James Agee, 1941"]}},
lichtenstein:{nome:"Roy Lichtenstein", date:"New York, 1923 · 1997", moduli:["05-chi"], it:{
  ruolo:"Pittore statunitense, protagonista della Pop Art",
  bio:"Dal 1961 dipinge ingrandimenti di vignette di fumetti e di immagini pubblicitarie, imitando a mano i puntini della stampa a basso costo. Il successo fu rapido, e con esso le accuse di aver copiato i disegnatori senza citarli.",
  idee:"Sostenne che il suo lavoro trasformava la fonte, perché ne cambiava la scala, la composizione e il colore e la sottraeva al consumo veloce. Gli autori delle vignette, per lo più disegnatori a cottimo, non ebbero né credito né compenso, e il dibattito su chi abbia fatto quei quadri non si è mai chiuso.",
  opere:["Look Mickey, 1961","Whaam!, 1963","Drowning Girl, 1963"]}, en:{
  ruolo:"American painter, a leading figure of Pop Art",
  bio:"From 1961 he painted enlargements of comic-strip panels and advertising images, imitating by hand the dots of cheap printing. Success came quickly, and with it accusations of copying the cartoonists without crediting them.",
  idee:"He argued that his work transformed the source, because it changed its scale, composition and colour and removed it from quick consumption. The authors of the panels, mostly piecework artists, received neither credit nor payment, and the debate over who made those paintings has never closed.",
  opere:["Look Mickey, 1961","Whaam!, 1963","Drowning Girl, 1963"]}},
miyazaki:{nome:"Hayao Miyazaki", date:"Tokyo, 1941", moduli:["05-chi"], it:{
  ruolo:"Regista e animatore giapponese",
  bio:"Fondò nel 1985 lo Studio Ghibli con Isao Takahata e Toshio Suzuki. Ha vinto l'Oscar per La città incantata nel 2003 e per Il ragazzo e l'airone nel 2024.",
  idee:"Lavora ancora in buona parte a mano, ed è noto per la diffidenza verso l'animazione digitale. Una sua frase del 2016 sull'animazione generata, giudicata un insulto alla vita stessa, è tornata a circolare nel 2025, staccata dal contesto originale, durante l'ondata di immagini in stile Ghibli.",
  opere:["Il mio vicino Totoro, 1988","Principessa Mononoke, 1997","La città incantata, 2001"]}, en:{
  ruolo:"Japanese director and animator",
  bio:"In 1985 he founded Studio Ghibli with Isao Takahata and Toshio Suzuki. He won the Oscar for Spirited Away in 2003 and for The Boy and the Heron in 2024.",
  idee:"He still works largely by hand and is known for his distrust of digital animation. A 2016 remark of his about generated animation, called an insult to life itself, circulated again in 2025, cut off from its original context, during the wave of Ghibli-style images.",
  opere:["My Neighbor Totoro, 1988","Princess Mononoke, 1997","Spirited Away, 2001"]}},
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
  art.innerHTML=`<button class="x">${s.close} ✕</button><span class="label">${t.ruolo}</span><h2>${t.nome||P.nome}</h2>${P.date?`<span class="dt">${P.date}</span>`:''}
  <h4>${s.bio}</h4><p>${t.bio}</p><h4>${s.idee}</h4><p>${t.idee}</p>${t.opere&&t.opere.length?`<h4>${s.opere}</h4><ul>${t.opere.map(o=>`<li>${o}</li>`).join('')}</ul>`:''}`;
  el.classList.add('open');art.scrollTop=0;art.focus();art.querySelector('.x').onclick=close}
function close(){el.classList.remove('open');if(back)back.focus()}
el.querySelector('.veil').onclick=close;
addEventListener('keydown',e=>{if(e.key=='Escape'&&el.classList.contains('open'))close()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b){e.preventDefault();open(b.dataset.p,b)}});
/* collega da sé i titoli delle tavole che coincidono con un nome (modulo 1) */
const byName={};for(const k in PEOPLE){byName[PEOPLE[k].nome]=k;if(PEOPLE[k].en&&PEOPLE[k].en.nome)byName[PEOPLE[k].en.nome]=k}
document.querySelectorAll('h3').forEach(h=>{const k=byName[h.textContent.trim()];if(k&&!h.querySelector('[data-p]')){
  h.innerHTML=`<button class="p" data-p="${k}">${h.textContent.trim()}</button>`;}});
if(!document.querySelector('style[data-p-style]')){const s2=document.createElement('style');s2.dataset.pStyle='';
  s2.textContent='.p{all:unset;cursor:pointer;border-bottom:1.5px dotted currentColor}.p:hover,.p:focus-visible{background:var(--ghost)}';document.head.appendChild(s2)}
window.SCHEDE={open,PEOPLE};
})();
