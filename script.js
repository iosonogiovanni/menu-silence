let currentTagFilter = null;
let currentSearchQuery = "";
let selectedDecisionType = null;

// Initialize page
document.addEventListener("DOMContentLoaded", () => {
    // Setup modal overlay click to close
    const overlay = document.getElementById('decisionModal');
    if (overlay) {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                closeDecisionMaker();
            }
        });
    }
});

function applyFilters() {
    const items = document.querySelectorAll('.menu-item');
    const sections = document.querySelectorAll('.menu-section');
    let visibleItemsCount = 0;

    items.forEach(item => {
        // Get search content
        const searchAttr = item.getAttribute('data-search') || "";
        const haystack = normalizeMenu(searchAttr + ' ' + item.textContent);
        const matchesSearch = currentSearchQuery.split(/\s+/).every(word => haystack.includes(word));
        
        // Get tags content
        let matchesTag = true;
        if (currentTagFilter) {
            const tagsAttr = item.getAttribute('data-tags') || "";
            const tags = tagsAttr ? tagsAttr.split(' ') : [];
            matchesTag = tags.includes(currentTagFilter);
        }

        if (matchesSearch && matchesTag) {
            item.classList.remove('hidden');
            visibleItemsCount++;
        } else {
            item.classList.add('hidden');
        }
    });

    // Hide/Show sections based on visible items
    sections.forEach(section => {
        const visibleInSection = section.querySelectorAll('.menu-item:not(.hidden)').length;
        if (visibleInSection === 0) {
            section.style.display = 'none';
        } else {
            section.style.display = 'block';
        }
    });

    // Handle no results
    const noResults = document.getElementById('noResults');
    if (noResults) {
        if (visibleItemsCount === 0) {
            noResults.style.display = 'block';
        } else {
            noResults.style.display = 'none';
        }
    }
}

function toggleQuickFilter(tag) {
    const btnIdMap = {
        'gluten-free': 'btn-filter-gluten',
        'lactose-free': 'btn-filter-lactose',
        'bio-organic': 'btn-filter-bio'
    };

    const targetBtn = document.getElementById(btnIdMap[tag]);

    if (currentTagFilter === tag) {
        // Toggle off
        currentTagFilter = null;
        if (targetBtn) targetBtn.classList.remove('active');
    } else {
        // Clear active classes from other filter buttons
        Object.values(btnIdMap).forEach(id => {
            const btn = document.getElementById(id);
            if (btn) btn.classList.remove('active');
        });
        
        // Set active class on target button
        currentTagFilter = tag;
        if (targetBtn) targetBtn.classList.add('active');
    }

    applyFilters();
}

function normalizeMenu(text) {
    return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

function filterMenu() {
    const searchInput = document.getElementById('menuSearch');
    if (searchInput) {
        currentSearchQuery = normalizeMenu(searchInput.value);
        applyFilters();
    }
}

function scrollToSection(id) {
    const section = document.getElementById('section-' + id);
    if (section) {
        const headerOffset = 135; // adjusted for header height
        const elementPosition = section.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    }
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function resetFilters() {
    currentTagFilter = null;
    currentSearchQuery = "";
    
    const searchInput = document.getElementById('menuSearch');
    if (searchInput) searchInput.value = "";
    
    const filterBtnIds = ['btn-filter-gluten', 'btn-filter-lactose', 'btn-filter-bio'];
    filterBtnIds.forEach(id => {
        const btn = document.getElementById(id);
        if (btn) btn.classList.remove('active');
    });

    applyFilters();
}

const leleComments = {
    // Spina
    "BITBURGER Premium Pils": "Una Pils classica tedesca. Sicuro di non voler rischiare qualcosa di più forte? Tipo dell'acqua gassata?",
    "CHARLES QUINT Rouge": "8.5 gradi di pura illusione che questa serata possa finire bene. Ottima scelta per dimenticare il prezzo.",
    "GUINNESS Draught": "La ordini solo per sentirti alternativo e per guardare la schiuma scendere. Ammettilo, ti piace sentirti un intellettuale da pub.",
    // Bottiglia
    "BALI Vertiga": "Una IPA in lattina. Perché bere birra normale quando puoi fare l'hipster e pagare il doppio?",
    "PILSNER URQUELL": "La pils ceca originale. Praticamente stai ordinando il minimo sindacale per non essere cacciato dal locale.",
    "TENNENT'S SUPER": "Ah, la Tennent's Super. Ideale se il tuo scopo stasera è rissare o addormentarti in un fosso entro mezzanotte.",
    "WEIHENSTEPHANER \"Vitus\"": "Weizenbock. Se volevi un pasto completo liquido lo dovevi dire prima. Praticamente pane liquido a 7.7 gradi.",
    "AUGUSTINER EDELSTOFF": "Helles tedesca classica. La scelta di chi non vuole sbagliare, ma nemmeno farsi notare. Un perfetto grigio burocratico.",
    "SUPER 8 EXPORT": "Senza glutine. Perché il tuo colon merita rispetto, ma il tuo fegato decisamente no.",
    "CLAUSTHALER ANALCOLICA": "Birra analcolica. Seriamente? Sei venuto al Silence per bere dell'acqua aromatizzata al luppolo? Deludente.",
    // Stuzzicheria
    "Patatine": "Patatine da un euro. Il budget stasera è ridotto all'osso, vedo.",
    "Cetriolini Sott'aceto": "Cetriolini. La scelta di chi ha gusti molto particolari, o di chi vuole far scappare il proprio partner stasera.",
    "Arachidi": "Arachidi. Il cibo preferito delle scimmie e di chi non vuole spendere più di un euro.",
    "Anacardi Salati": "Anacardi salati. Addio pressione arteriosa, benvenuta ritenzione idrica.",
    "Fave Fritte": "Fave fritte. Croccanti, salate e perfette per distruggerti i denti prima del conto.",
    "Olive": "Olive. Praticamente l'antipasto dei poveri, ma almeno fanno scena.",
    "Taralli ai 5 Cereali": "Taralli ai 5 cereali. Ti senti in colpa per le birre e provi a compensare con le fibre? Illuso.",
    "Pistacchi": "Pistacchi. Metà del tempo la passerai a cercare di aprirli con le unghie. Buona fortuna.",
    // Appetizer
    "Carote con salsa Cocktail": "Carote con salsa cocktail. Praticamente un insulto alla cucina, ma almeno ti fa sentire a dieta.",
    "Tortillas con salsa piccante": "Tortillas piccanti. Preparati a chiedere un litro d'acqua che ti faremo pagare a peso d'oro.",
    "Speck a cubetti": "Speck a cubetti. Un carico di sale e grasso per farti bere altre tre birre alla spina.",
    "Mortadella a cubetti": "Mortadella. Il profumo si sentirà fino all'ingresso. Ottimo per socializzare a distanza.",
    "Grana a cubetti": "Grana a cubetti. Se volevi fare il sofisticato dovevi ordinare un vino da cento euro, non dei cubetti di formaggio.",
    "Feta con olio, origano e pomodori secchi": "Feta e pomodori secchi. Ti credi a Mykonos, ma sei in via Amendola a Bari. Svegliati.",
    "Polpettine di Soia con salsa Senape Heinz": "Polpettine di soia. Sei vegano o ti piace solo soffrire in silenzio?",
    "Alici del Cantabrico (46 gr.)": "46 grammi di alici a 6 euro. Praticamente le stai pagando più dell'oro, ma ehi, la qualità si paga.",
    // Toast
    "Prosciutto Cotto e Formaggio Fontina": "Il toast base. La scelta di chi ha la fantasia culinaria di un sasso.",
    "Prosciutto Cotto, Formaggio Fontina, Cetriolo fresco e Senape": "Cetriolo caldo nel toast? Sei un vero anarchico del gusto, o semplicemente non hai papille gustative.",
    "Melanzane e Zucchine grigliate, Formaggio Fontina, Menta e Pomodori secchi": "Verdure nel toast. Lele ti sta guardando malissimo in questo momento.",
    "Rape stufate, Formaggio Fontina e Pomodori secchi": "Rape stufate e fontina. Un esperimento pugliese-valdostano che solo a Bari potevamo inventare.",
    "Salame Piccante, Formaggio Fontina e Rape stufate": "Salame piccante e rape stufate. Domani il tuo stomaco presenterà formale denuncia.",
    // Dolci
    "Mousse Doppio Cioccolato": "Doppio cioccolato. Perché una sola dose di sensi di colpa non ti bastava.",
    "Cheesecake Fantasy": "La fantasia dello chef. Traduzione: quello che era rimasto in frigo assemblato con del caramello sopra.",
    // Rossi
    "Sellato Primitivo DOP Bio": "Primitivo biologico. Almeno se domani hai il mal di testa, sai che è naturale e certificato.",
    "Oltremè": "Susumaniello. Un nome difficile per dire che volevi fare il figo ordinando qualcosa che non sia il solito Primitivo.",
    "Morso Rosso Susumaniello IGP": "Morso Rosso. Attento che il morso te lo dà Lele sul portafoglio se continui a ordinare bottiglie.",
    "Dogliani DOCG": "Dolcetto piemontese. Sei a Bari e ordini un vino del Piemonte? Un po' di sano campanilismo no?",
    "Tittà IGT": "Tittà. Suona strano, ma dopo mezza bottiglia ti sembrerà il nome più bello del mondo.",
    "Teresa Manara": "Negroamaro importante. Ottimo per far credere al tuo tavolo che te ne intendi di vino.",
    "Madrigale": "15 gradi di Primitivo dolce. Ottimo per addormentarsi direttamente sul tavolo dopo il secondo bicchiere.",
    "Cabernet Sauvignon DOC": "Un cabernet classico. La scelta standard per chi non vuole rischiare, ma si annoia a morte.",
    "Merlot DOC": "Merlot. Il vino di chi non sa cosa scegliere e va sul sicuro. Che noia.",
    "Lagrein DOC": "Lagrein. Un vino altoatesino nel profondo sud. Ti piace proprio sentirti fuori luogo.",
    "T Cuvée Rosso": "Merlot e Pinot Nero insieme. Un'unione che stasera metterà d'accordo il tuo fegato e la tua tristezza.",
    "Vigna Pedale": "Nero di Troia. Corposo, intenso, e perfetto per macchiare i denti di viola per tutta la serata.",
    "Campofiorin (Ripasso)": "Vino veneto importante. Se volevi impressionare qualcuno, speriamo che stia guardando il conto e non te.",
    "Le Volte dell'Ornellaia": "40 euro di bottiglia. Qualcuno stasera vuole fare il grande signore. Speriamo che la carta non venga rifiutata.",
    "Syrah": "Syrah siciliano. Speziato e intenso. Ottimo per fingere di sentire note di pepe nero e cuoio.",
    "Lirica": "Lirica. Il vino ideale per cantare disperati a fine serata.",
    "Maccone Primitivo": "15,5 gradi. Praticamente carburante per razzi, ma con un retrogusto di amarena.",
    "Vereto Rosso D.O.P.": "Negroamaro classico. Il vino da battaglia, ma elegante. Un po' come te stasera.",
    "Blauburgunder": "Pinot Nero. Leggero ed elegante. Forse troppo elegante per questo locale.",
    "Aglianico IGT Bio": "Aglianico bio. Sentori di cuoio e fumo. Praticamente profuma di giacca da motociclista bagnata.",
    "Borgo Lucano": "Un aglianico base. La scelta di chi vuole spendere il giusto senza farsi troppe domande.",
    "Doline Nero di Troia IGP": "Nero di Troia con sentori di liquirizia. Ottimo per rinfrescare l'alito... o peggiorarlo.",
    // Bianchi
    "Chardonnay DOC Bottega Vinai": "Chardonnay. Il vino delle signore e di chi ha paura dei rossi pugliesi.",
    "Pinot Grigio Bottega Vinai": "Pinot Grigio. Il vino bianco più ordinato al mondo dai non intenditori.",
    "Sauvignon DOC Bottega Vinai": "Sauvignon. Sentori di pompelmo e foglia di fico. Praticamente una macedonia alcolica.",
    "Bergspiel Riesling DOC": "Riesling. Il vino acido preferito dai sommelier hipster. Preparati a stringere i denti.",
    "Justina Gewurztraminer DOC": "Gewurztraminer. Profumatissimo e dolce. Praticamente un profumo da donna in formato liquido.",
    "Falanghina Maioliche IGP Bio Puglia": "Falanghina pugliese bio. Ottimo per farti credere che bere bianco d'estate sia una scelta matura.",
    // Rosati
    "Morso Rosa Susumaniello IGP": "Un rosato pugliese. Ottimo se non volevi bere un rosso ma avevi comunque voglia di spendere soldi.",
    "Calarosa Nero di Troia Rosato IGP": "Rosato di Nero di Troia. Se volevi della freschezza dovevi ordinare un ghiacciolo, ma ehi, la bottiglia fa scena.",
    "Bacche Rosa Masseria Cardillo": "Cerasuolo lucano. Colore rosa ciliegia, sapore di fragola. Praticamente uno sciroppo per bambini ma a 13 gradi.",
    "\"Minimo\" IGT": "Minimo di nome e di fatto. Minimo sforzo per Lele nel consigliartelo.",
    // Bollicine
    "Blanquette de Limoux Brut-Carte Noire AOP": "Spumante francese. Perché per festeggiare ti serviva il tocco d'oltralpe, anche se siamo in via Amendola.",
    "Cremant de Limoux Brut Rosè AOP": "Cremant rosato. Ottimo per fare brindisi eleganti prima di finire a cantare cori da stadio.",
    "Prosecco Extra Dry Bedin": "Il prosecco classico. Il re delle serate sprecate, ma almeno ha un perlage finissimo.",
    // Liquorosi
    "Porto Rosso/Bianco": "Porto. La scelta di chi vuole concludere la serata con un carico di zuccheri e alcol, o di chi si crede un lord inglese dell'800.",
    "Moscato di Trani": "Moscato dolce pugliese. Perfetto per attirare le api o per appiccicarti la bocca.",
    "Passito di Pantelleria": "Passito siciliano. Ricco di aromi di fichi e sole. Ottimo per viaggiare con la mente mentre Lele prepara il conto.",
    "Zibibbo": "Zibibbo. Il nome fa ridere, ma dopo il terzo bicchiere riderai per motivi completamente diversi.",
    // Liquori
    "Amaro e Limoncello": "Limoncello o Amaro classico. Il fine pasto dei campioni... o di chi ha mangiato troppo fritto.",
    "Mirto di Sardegna": "Mirto sardo. Profuma di vacanze a Olbia, ma ti riporta dritto alla realtà di Bari.",
    "Sambuca": "Sambuca. Dolce e forte. Ottimo se vuoi l'alito all'anice e lo stomaco in fiamme.",
    "Grappa Bianca/Barrique": "Grappa. Se volevi sciogliere il grasso dello speck, questa è praticamente benzina verde.",
    "Anima Nera (Liquore alla liquirizia)": "Liquore alla liquirizia nero come il tuo futuro se continui a bere così.",
    "OUZO (Grecia)": "Ouzo greco. Sa di anice e decisioni sbagliate prese in vacanza.",
    "LIQUORE 43": "Liquore 43 spagnolo. Dolce, vanigliato e misterioso. Come la tua presenza stasera.",
    "Baileys": "Crema di whisky. Praticamente latte e nesquik alcolico. Adatto a chi non ama il sapore dell'alcol vero.",
    "Pastis": "Pastis francese. Profumo intenso di anice. Diventerai subito il miglior amico dei vecchietti al bar.",
    "Irish Mist": "Liquore al miele e whisky irlandese. Dolce e ingannevole, proprio come chi te lo consiglia.",
    "Drambuie": "Whisky al miele ed erbe scozzesi. La scelta di chi vuole sentirsi nobile in mezzo al frastuono.",
    "Grand Marnier": "Cognac all'arancia. Classico ed elegante, ottimo per fingere di essere a Parigi.",
    "Southern Comfort": "Southern Comfort americano. Whiskey aromatizzato alla frutta. Dolcissimo, preparati alla carie.",
    "Kahlúa": "Liquore al caffè. Perfetto se hai sonno ma vuoi comunque continuare a bere.",
    "Calvados": "Acquavite di mele francese. Un bicchiere di mele alcoliche per farti credere sano.",
    "Armagnac": "Distillato francese pregiato. Per intenditori, o per chi vuole semplicemente spendere 5 euro con dignità.",
    "Amaretto di Saronno": "Amaretto. Dolce e profumato di mandorle. Ottimo per accompagnare le chiacchiere.",
    "Assenzio": "Assenzio. Se vedi la fata verde, salutamela. E ricordati di pagare prima di svenire.",
    "Cognac": "Cognac francese. Per riflettere sui tuoi errori esistenziali riscaldando il bicchiere con le mani.",
    "Brandy": "Brandy classico. Il digestivo dei film polizieschi anni '70.",
    "Vodka": "Vodka liscia fredda. Per spegnere l'ultimo neurone rimasto attivo.",
    "Rum": "Rum liscio. Ottimo se sogni i Caraibi ma sei bloccato a Bari.",
    "Rum Invecchiati": "Rum invecchiato. Da sorseggiare lentamente con del cioccolato... che ovviamente non abbiamo.",
    "Whisky e Bourbon": "Whisky liscio. Ideale per sentirsi duri e puri mentre si guarda il vuoto.",
    "Classic Malt": "Single malt scozzese. Un sorso di torba e pioggia delle Highlands.",
    "NIKKA (Whisky Giapponese)": "Whisky Nikka giapponese. Perché stasera vuoi fare il raffinato internazionale.",
    // Cocktails
    "Gin Tonic": "Il drink più noioso della storia, ma almeno non si può sbagliare... spero.",
    "Vodka Tonic": "Vodka e tonica. Praticamente dell'acqua frizzante con un retrogusto di rimpianto.",
    "Vodka Lemon": "Vodka e lemon. La scelta del sabato sera universitario per dimenticare gli esami.",
    "Negroni": "Negroni. Forte, amaro e deciso. Il cocktail di chi non ha paura di farsi del male.",
    "Negroni Sbagliato": "Negroni Sbagliato. Spumante al posto del gin. Meno forte, più bollicine, stessa delusione finale.",
    "Negroski": "Negroski. Il Negroni con la vodka. Per chi trova il gin troppo profumato e preferisce le maniere forti.",
    "Americano": "Americano. Il padre del Negroni. Più leggero, ma fa comunque il suo dovere.",
    "Spritz": "Spritz. Aperol o Campari? Scegli in fretta che Lele non ha tempo da perdere con gli indecisi dello spritz.",
    "Cuba Libre": "Cuba Libre. Rum e cola con una spruzzata di lime. Semplice, dolce, ed estremamente efficace.",
    "Cocktail Martini": "Martini dry. Molto James Bond, peccato che tu non sia in smoking ma in maglietta stropicciata.",
    "Manhattan": "Manhattan. Whisky e vermouth rosso. Ti senti a New York, ma sei sempre in via Amendola.",
    "Old Fashioned": "Old Fashioned. Zucchero, angostura e bourbon. Il drink dei veri tradizionalisti nostalgici.",
    "God Mother": "Vodka e amaretto. Dolce ma letale. Ottimo per farti coccolare dall'alcol.",
    "God Father": "Whisky e amaretto. Il drink preferito dei padrini cinematografici.",
    "Blowjob": "Bourbon, menta e lime. Il nome è un programma, ma Lele consiglia di concentrarsi sul sapore.",
    "Sole": "Southern Comfort e lemonsoda. Dolce e fresco, un raggio di sole nella nebbia della tua mente.",
    "Snatch": "Southern Comfort, arancia, ananas, fragola e cocco. Praticamente un frullato tropicale alcolico.",
    "Bloody Mary": "Succo di pomodoro, vodka e tabasco. Praticamente un gazpacho alcolico. Chi è che ordina una zuppa al bar?",
    "Vivienne": "Assenzio e ginger ale. Molto chic, molto bohémien, molto probabile che domani non ti svegli.",
    "Kodeina": "Campari, Porto e Bianco Sarti. Nome inquietante, sapore micidiale. Ottimo per anestetizzare i pensieri.",
    "Tommasois 1981": "Bourbon, arancia, rosmarino e ginger ale. Un drink complesso e speziato, per palati esigenti.",
    "Canadianbrooklyn": "Campari, Canadian Club e Rosso Antico. Un ponte tra Italia e Canada ad alta gradazione.",
    "Burbero": "Gin, cannella e ginger beer. Un drink speziato e dal carattere spigoloso, proprio come Lele.",
    "Eclipse": "Gin, triple sec e bergamotto. Fresco, agrumato e misterioso come un'eclissi.",
    "Masti-Kaz": "Gin, agave e Mastika greca. Il nome dice tutto: se non ti piace, masti-cazzi.",
    "Mr. Hyde": "Campari, vermouth e assenzio. La parte oscura che uscirà dopo averlo bevuto.",
    "Negroni di Lele": "Bitter, Tanqueray e Barolo Chinato. La ricetta speciale del capo. Ordinalo solo se vuoi ingraziarti Lele.",
    "Scozzese": "Campari e Whisky. Il Negroni incontra la Scozia. Un connubio ruvido ma affascinante.",
    "Serenade": "Rum, amaretto e pompelmo. Una dolce melodia che nasconde una forte gradazione.",
    "Follia Discreta": "Rum, cherry e limone. Un tocco di dolcezza fruttata per nascondere la follia della serata.",
    "Piccolo Diavolo": "Gin, rum e triple sec. Un cocktail ingannevole che ti accenderà la serata.",
    "Black Caipiroska": "Vodka, lime e liquirizia nera. Il nero che ti conquisterà.",
    "Black Mojito": "Mojito con liquirizia. Il classico cubano si tinge di nero e mistero.",
    "Supreme Mojito": "Mojito con assenzio. Se il rum non ti bastava a farti sognare, l'assenzio farà il resto.",
    "Mojito allo Zenzero": "Mojito con zenzero e ginger beer. Una sferzata piccante per risvegliare i sensi.",
    "Moscow Mule": "Moscow Mule. Il drink dei modaioli servito nella tazza di rame (che speriamo di non dover contare a fine serata).",
    "London Mule": "Gin e ginger beer con rosmarino. Ottimo per sentirti in un giardino botanico di Londra anziché al pub.",
    "Jamaican Mule": "Rum scuro e zenzero. Praticamente una vacanza nei Caraibi ma senza spiaggia.",
    "Kentucky Mule": "Bourbon, zenzero e salvia. La versione del sud degli Stati Uniti. Manca solo il cappello da cowboy.",
    "Tequila Mule": "Tequila e zenzero. Il Messico incontra il Silence. Preparati a ballare sul tavolo.",
    "Napoleon Mule": "Chartreuse, mela verde e zenzero. Agrumato ed imperiale.",
    "L'Olandese": "Petrus, Campari e ginger beer. Amaro, forte ed olandese. Solo per stomaci d'acciaio.",
    "Penicillina": "Whisky, zenzero e agave. Il rimedio medico preferito dal Silence per ogni delusione amorosa.",
    "Milano Bogotà": "Campari, Mezcal e Amaro Zucca. Un ponte italo-colombiano che ti farà viaggiare senza passaporto.",
    "President": "Rum, lime e agave. Il cocktail dei presidenti, o di chi vuole sentirsi tale per una sera.",
    // Analcolici
    "Lemonsoda": "Lemonsoda classica. Se volevi una gassosa fresca potevi prenderla al supermercato, ma ehi, qui c'è l'atmosfera.",
    "Acqua Tonica": "Acqua tonica liscia. Molto inglese, molto amara, molto deludente senza gin.",
    "Ginger Ale": "Ginger ale. Dolce e frizzante, ottimo per far finta di bere uno spritz senza alcol.",
    "Ginger Beer": "Zenzero piccante analcolico. Ottimo per bruciarsi la gola in modo sano.",
    "Succhi di Frutta": "Succo di frutta al pub. Ti senti un bambino all'asilo o sei a dieta di zuccheri?",
    "Acqua": "Acqua. Sei venuto al Silence per ordinare dell'acqua. Lele ti ha già cancellato dalla lista dei clienti graditi."
};

const fallbackComments = {
    "Birre alla spina": "Un'altra birra alla spina. Lele consiglia di prenderne subito un'altra per dimezzare i tempi di attesa del servizio.",
    "Birre in bottiglia": "Una birra in bottiglia. Perfetta per chi ha paura dei batteri dei nostri rubinetti, che puliamo raramente.",
    "Stuzzicheria": "Un piattino di stuzzicheria. Perché spendere soldi per un pasto vero quando puoi mangiare sale puro?",
    "Appetizer": "Un antipasto del Silence. Piccole porzioni, grandi pretese, conti spropositati. Consumare con rassegnazione.",
    "Maxi Toast": "Un toast gigante. Ottimo se hai la fame chimica ma zero fantasia culinaria.",
    "Dolci": "Un dolce. Ottimo per indorare la pillola del conto finale.",
    "Vini Rossi": "Un calice di rosso. Ideale per macchiare la camicia bianca o per fare discorsi di cui ti pentirai domani.",
    "Vini Bianchi": "Un bianco freddo. Ottimo se vuoi far finta di essere a un aperitivo elegante a Capri anziché a Bari.",
    "Vini Rosati": "Vino rosato. L'indecisione fatta bevanda: non è rosso, non è bianco. Un po' come il tuo orientamento stasera.",
    "Bollicine": "Bollicine. Perché stasera c'è da festeggiare... o da affogare i dispiaceri in modo frizzante.",
    "Vini Liquorosi": "Un vino dolce forte per finire la serata in dolcezza alcolica. Attento che incolla la bocca.",
    "Liquori": "Un digestivo. La via più breve per iniziare a parlare correntemente lingue che non conosci.",
    "Cocktails": "Un cocktail. Preparato con ghiaccio in abbondanza per mascherare quanto poco alcol ci abbiamo messo.",
    "Analcolici": "Un drink analcolico. Il Silence si riserva il diritto di guardarti con estrema disapprovazione mentre lo consumi."
};

function openDecisionMaker() {
    const overlay = document.getElementById('decisionModal');
    if (!overlay) return;
    
    decisionDialog.showModal();
    overlay.classList.add('active');
    
    // Show step 1 (choice) and hide step 2 (result)
    document.getElementById('decisionStep1').style.display = 'block';
    document.getElementById('decisionStep2').style.display = 'none';
}

function selectDecisionType(type) {
    selectedDecisionType = type;
    
    // Hide step 1 and show step 2
    document.getElementById('decisionStep1').style.display = 'none';
    const step2 = document.getElementById('decisionStep2');
    step2.style.display = 'block';
    
    const modalTitle = document.getElementById('modalTitle');
    const modalResultCard = document.getElementById('modalResultCard');
    
    modalTitle.innerText = "Interrogando il Vuoto...";
    modalResultCard.innerHTML = `
        <div style="font-size: 3rem; color: #ef4444; margin: 20px 0; animation: spinDice 1s infinite linear;">
            <i class="fa-solid fa-dice-d20"></i>
        </div>
        <p style="color: #9ca3af; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.1em;">Lele sta decidendo per te...</p>
    `;

    if (!document.getElementById('spin-dice-style')) {
        const style = document.createElement('style');
        style.id = 'spin-dice-style';
        style.innerHTML = `
            @keyframes spinDice {
                0% { transform: rotate(0deg) scale(1); }
                50% { transform: rotate(180deg) scale(1.2); }
                100% { transform: rotate(360deg) scale(1); }
            }
        `;
        document.head.appendChild(style);
    }

    // Configure the Retry button to call selectDecisionType again with same type
    const retryBtn = document.getElementById('btnRetryDecision');
    if (retryBtn) {
        retryBtn.onclick = () => selectDecisionType(type);
    }

    clearTimeout(decisionTimer);
    decisionTimer = setTimeout(() => {
        const allItems = Array.from(document.querySelectorAll('.menu-item'));
        if (allItems.length === 0) {
            modalResultCard.innerHTML = "<p>Nessun elemento disponibile nel menù.</p>";
            return;
        }

        // Filter items based on selected type
        const filteredItems = allItems.filter(item => {
            if (currentTagFilter && !(item.dataset.tags || '').split(' ').includes(currentTagFilter)) return false;
            const section = item.closest('.menu-section');
            if (!section) return false;
            
            const sectionId = section.id;
            const foodSections = ['section-stuzzicheria', 'section-appetizer', 'section-maxi-toast', 'section-dolci'];
            const isFood = foodSections.includes(sectionId);
            
            if (type === 'food') {
                return isFood;
            } else {
                return !isFood; // Everything else is drink
            }
        });

        if (filteredItems.length === 0) {
            modalResultCard.innerHTML = "<p>Nessun elemento corrispondente alla categoria selezionata.</p>";
            return;
        }

        const randomItem = filteredItems[Math.floor(Math.random() * filteredItems.length)];
        
        let nameEl = randomItem.querySelector('.item-title h3') || randomItem.querySelector('.stuzzicheria-title') || randomItem.querySelector('h3');
        let name = nameEl ? nameEl.innerText : "Prodotto Misterioso";
        
        // Clean name for key lookup (remove tags like "Lattina", "Senza Glutine", etc.)
        let cleanName = name.replace(/Senza Glutine|Senza Lattosio|Bio|BIO|Lattina|Analcolica|Special/gi, '').replace(/\s+/g, ' ').trim();

        let priceEl = randomItem.querySelector('.item-price') || randomItem.querySelector('.stuzzicheria-box span.text-red-500') || randomItem.querySelector('span.text-red-500');
        let price = priceEl ? priceEl.innerText : "Prezzo su richiesta";

        const section = randomItem.closest('.menu-section');
        const category = section ? section.querySelector('.section-label').innerText : "Consigliato";
        
        let descEl = randomItem.querySelector('.item-description');
        let description = descEl ? descEl.innerText : "Fidati dell'istinto di chi ti serve.";

        // Find sarcastic comment
        let sarcasticComment = leleComments[cleanName];
        if (!sarcasticComment) {
            sarcasticComment = fallbackComments[category] || "Fidati di Lele. Oppure no, fa lo stesso.";
        }

        modalTitle.innerText = "La Scelta è Compiuta!";
        modalResultCard.innerHTML = `
            <div class="result-category" style="font-size: 0.65rem; color: #ef4444; font-weight: 700; letter-spacing: 0.1em; margin-bottom: 8px;">${category}</div>
            <div class="result-name" style="font-size: 1.35rem; font-weight: 700; color: #fff; font-family: 'Space Grotesk', sans-serif; margin-bottom: 5px;">${name}</div>
            <div class="result-price" style="font-size: 1.1rem; color: #ef4444; font-weight: 700; margin-bottom: 12px;">${price}</div>
            <div style="border-bottom: 1px solid #7f1d1d; margin: 12px 0;"></div>
            <div class="result-details" style="font-size: 0.8rem; color: #ccc; font-style: italic; line-height: 1.4; margin-bottom: 15px;">"${description}"</div>
            
            <!-- Riquadro con commento sarcastico di Lele -->
            <div class="lele-comment-box" style="margin-top: 15px; padding: 12px; background: rgba(239, 68, 68, 0.1); border: 1px dashed #ef4444; text-align: left; font-size: 0.8rem;">
                <strong style="color: #ef4444; font-family: 'Space Grotesk', sans-serif; display: block; margin-bottom: 5px; text-transform: uppercase; letter-spacing: 0.05em;"><i class="fa-solid fa-comment-dots"></i> Lele dice:</strong>
                <span id="leleCommentText" style="color: #ff8a8a; font-style: normal;">"${sarcasticComment}"</span>
            </div>
        `;
    }, 1200);
}

function resetDecisionMaker() {
    clearTimeout(decisionTimer);
    document.getElementById('decisionStep1').style.display = 'block';
    document.getElementById('decisionStep2').style.display = 'none';
}

function closeDecisionMaker() {
    const overlay = document.getElementById('decisionModal');
    if (overlay) {
        clearTimeout(decisionTimer);
        overlay.classList.remove('active');
        if (overlay.open) overlay.close();
    }
}

// Challenge mode variables and state
const challengeTopics = {
    "Alcolici e Bar": [
        "Il ghiaccio tritato come crimine contro l'umanità.",
        "Perché il cliente non ha mai ragione, soprattutto dopo la mezzanotte.",
        "La geopolitica del Mezcal vs Gin Tonic: chi vincerà la guerra dei banconi?",
        "L'uso dello shaker a due mani: arte scenica o semplice esibizionismo?",
        "Il bicchiere caldo per la birra: la fine dei rapporti civili."
    ],
    "Scienza e Tecnologia": [
        "Le proprietà miracolose del grafene (e perché non salverà comunque la serata).",
        "La fisica quantistica applicata al galleggiamento del ghiaccio nel cocktail.",
        "Perché l'intelligenza artificiale non saprà mai dosare il gin come si deve.",
        "I cookie internet e perché sono meno digeribili di quelli al cioccolato."
    ],
    "Geopolitica e Attualità": [
        "L'impatto economico dell'inflazione sul prezzo delle noccioline da bar.",
        "Confini terrestri e dispute territoriali assurde che potremmo risolvere a braccio di ferro.",
        "Le dinamiche sociali del tavolo dei single vs il tavolo degli spiantati.",
        "La globalizzazione del luppolo e l'imperialismo delle IPA artigianali."
    ],
    "Arte, Cinema e Musica": [
        "Il minimalismo nell'arte contemporanea vs il minimalismo nei cocktail.",
        "Perché i sequel dei film anni '80 rovinano l'infanzia e la digestione.",
        "L'esatta correlazione tra la playlist del bar e la qualità della vita dell'avventore.",
        "Perché il neorealismo italiano spiega perfettamente l'ansia da pre-ordinazione."
    ]
};

const leleAnswers = [
    "Ci l'ava arròst la salsìzz?",
    "Ma non è che... stai chiedendo una cosa incredibilmente stupida?",
    "Ma non è che... faresti meglio a farti i fatti tuoi?",
    "Pagare e sorridere.",
    "La risposta è dentro di te. E, fidati, è meglio che rimanga lì.",
    "C'è una probabilità del 99% che tu stia per fare una colossale sciocchezza. Ma ehi, io vendo solo da bere.",
    "Sei serio? Concentrati su qualcosa di più fattibile.",
    "Nel dubbio ordina, che a pensare ti viene solo mal di testa.",
    "Se continui a fare domande del genere, stasera bevi solo acqua del rubinetto.",
    "La risposta è no. Ora lascia spazio a chi ha davvero sete.",
    "Solo se mi paghi il doppio.",
    "Secondo me hai già bevuto abbastanza per stasera.",
    "Fidati del gestore: lascia perdere e bevi."
];

let countdownInterval = null;

function toggleChallengeMode(show) {
    const header = document.querySelector('header');
    const main = document.querySelector('main');
    const challengeScreen = document.getElementById('challengeScreen');
    
    if (show) {
        header.classList.add('hidden-view');
        main.classList.add('hidden-view');
        challengeScreen.classList.remove('hidden-view');
        setTimeout(() => {
            challengeScreen.classList.add('active-view');
        }, 20);
        window.scrollTo(0, 0);
    } else {
        header.classList.remove('hidden-view');
        main.classList.remove('hidden-view');
        challengeScreen.classList.remove('active-view');
        setTimeout(() => {
            challengeScreen.classList.add('hidden-view');
        }, 350);
        window.scrollTo(0, 0);
        resetChallengeState();
    }
}

function resetChallengeState() {
    // Reset Sezione 1
    const topicOutput = document.getElementById('topicOutputCard');
    if (topicOutput) topicOutput.style.display = 'none';
    
    // Reset Sezione 2
    resetBookOfAnswers();
}

function generateRandomTopic() {
    const categories = Object.keys(challengeTopics);
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    const topicsList = challengeTopics[randomCategory];
    const randomTopic = topicsList[Math.floor(Math.random() * topicsList.length)];
    
    const outputCard = document.getElementById('topicOutputCard');
    const categorySpan = document.getElementById('topicCategory');
    const topicP = document.getElementById('topicText');
    
    if (categorySpan && topicP && outputCard) {
        categorySpan.innerText = randomCategory;
        topicP.innerText = `"${randomTopic}"`;
        outputCard.style.display = 'block';
    }
}

function startQuestionCountdown() {
    const btnStart = document.getElementById('btnStartQuestion');
    const countdownBox = document.getElementById('countdownBox');
    const countdownText = document.getElementById('countdownText');
    const btnReveal = document.getElementById('btnRevealSentence');
    const outputCard = document.getElementById('sentenceOutputCard');
    
    if (!btnStart || !countdownBox || !countdownText || !btnReveal || !outputCard) return;
    
    // Disable start button
    btnStart.style.display = 'none';
    outputCard.style.display = 'none';
    countdownBox.style.display = 'flex';
    
    let secondsLeft = 5;
    countdownText.innerText = `Concentrati... ${secondsLeft}`;
    
    if (countdownInterval) clearInterval(countdownInterval);
    
    countdownInterval = setInterval(() => {
        secondsLeft--;
        if (secondsLeft > 0) {
            countdownText.innerText = `Concentrati... ${secondsLeft}`;
        } else {
            clearInterval(countdownInterval);
            countdownBox.style.display = 'none';
            btnReveal.style.display = 'inline-flex';
        }
    }, 1000);
}

function revealSentence() {
    const btnReveal = document.getElementById('btnRevealSentence');
    const outputCard = document.getElementById('sentenceOutputCard');
    const sentenceText = document.getElementById('sentenceText');
    
    if (!btnReveal || !outputCard || !sentenceText) return;
    
    btnReveal.style.display = 'none';
    
    const randomAnswer = leleAnswers[Math.floor(Math.random() * leleAnswers.length)];
    sentenceText.innerText = `"${randomAnswer}"`;
    
    outputCard.style.display = 'block';
}

function resetBookOfAnswers() {
    if (countdownInterval) clearInterval(countdownInterval);
    
    const btnStart = document.getElementById('btnStartQuestion');
    const countdownBox = document.getElementById('countdownBox');
    const btnReveal = document.getElementById('btnRevealSentence');
    const outputCard = document.getElementById('sentenceOutputCard');
    
    if (btnStart) btnStart.style.display = 'inline-flex';
    if (countdownBox) countdownBox.style.display = 'none';
    if (btnReveal) btnReveal.style.display = 'none';
    if (outputCard) outputCard.style.display = 'none';
}
