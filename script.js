let currentTagFilter = null;
let currentSearchQuery = "";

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
        const matchesSearch = currentSearchQuery === "" || searchAttr.toLowerCase().includes(currentSearchQuery);
        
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

function filterMenu() {
    const searchInput = document.getElementById('menuSearch');
    if (searchInput) {
        currentSearchQuery = searchInput.value.toLowerCase().trim();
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
    "CLAUSTHALER": "Birra analcolica. Seriamente? Sei venuto al Silence per bere dell'acqua aromatizzata al luppolo? Deludente.",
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
    "Prosciutto Cotto, Fontina, Cetriolo e Senape": "Cetriolo caldo nel toast? Sei un vero anarchico del gusto, o semplicemente non hai papille gustative.",
    "Melanzane e Zucchine grigliate, Fontina, Menta e Pomodori secchi": "Verdure nel toast. Lele ti sta guardando malissimo in questo momento.",
    "Rape stufate, Formaggio Fontina e Pomodori secchi": "Rape stufate e fontina. Un esperimento pugliese-valdostano che solo a Bari potevamo inventare.",
    "Salame Piccante, Formaggio Fontina e Rape stufate": "Salame piccante e rape stufate. Domani il tuo stomaco presenterà formale denuncia.",
    // Dolci
    "Mousse Doppio Cioccolato": "Doppio cioccolato. Perché una sola dose di sensi di colpa non ti bastava.",
    "Cheesecake Fantasy": "La fantasia dello chef. Traduzione: quello che era rimasto in frigo assemblato con del caramello sopra.",
    // Rossi
    "Sellato Primitivo DOP": "Primitivo biologico. Almeno se domani hai il mal di testa, sai che è naturale e certificato.",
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
    "Aglianico IGT": "Aglianico bio. Sentori di cuoio e fumo. Praticamente profuma di giacca da motociclista bagnata.",
    "Borgo Lucano": "Un aglianico base. La scelta di chi vuole spendere il giusto senza farsi troppe domande.",
    "Doline Nero di Troia IGP": "Nero di Troia con sentori di liquirizia. Ottimo per rinfrescare l'alito... o peggiorarlo.",
    // Bianchi
    "Chardonnay DOC Bottega Vinai": "Chardonnay. Il vino delle signore e di chi ha paura dei rossi pugliesi.",
    "Pinot Grigio Bottega Vinai": "Pinot Grigio. Il vino bianco più ordinato al mondo dai non intenditori.",
    "Sauvignon DOC Bottega Vinai": "Sauvignon. Sentori di pompelmo e foglia di fico. Praticamente una macedonia alcolica.",
    "Bergspiel Riesling DOC": "Riesling. Il vino acido preferito dai sommelier hipster. Preparati a stringere i denti.",
    "Justina Gewurztraminer DOC": "Gewurztraminer. Profumatissimo e dolce. Praticamente un profumo da donna in formato liquido.",
    "Falanghina Maioliche IGP": "Falanghina pugliese bio. Ottimo per farti credere che bere bianco d'estate sia una scelta matura.",
    // Rosati
    "Calafuria Negroamaro Rosato": "Calafuria. Il rosato preferito dalle comitive di ragazze e da chi vuole fare foto su Instagram.",
    "Kreos Rosato": "Susumaniello rosato. Per chi vuole il rosato ma vuole comunque fare l'alternativo.",
    "Tramari Rosé": "Rosé leggero. Ottimo per rinfrescarti mentre cerchi di capire cosa stai facendo della tua vita stasera.",
    // Bollicine
    "Jeio Prosecco Superiore Brut": "Prosecco. Perché stasera c'è da festeggiare qualcosa, tipo il fatto che sei sopravvissuto a un'altra giornata.",
    "Franciacorta Cuvée Royale": "Franciacorta da 38 euro. O hai appena ottenuto un aumento, o stai cercando disperatamente di impressionare qualcuno.",
    "Ferrari Maximum Blanc de Blancs": "Spumante Ferrari. La scelta patriottica per brindare alla tua imminente povertà.",
    // Liquori
    "Vecchio Amaro del Capo": "Amaro del Capo ghiacciato. La scelta standard per digerire la pizza di ieri o il tuo senso di colpa.",
    "Jägermeister": "Jäger. Preparati a risvegliarti domattina senza alcun ricordo delle ultime tre ore.",
    "Grappa Bianca": "Grappa bianca. Praticamente alcol etilico puro per disinfettare lo stomaco.",
    "Limoncello": "Limoncello. Il digestivo dei nonni, ma fa sempre il suo dovere.",
    "Sambuca Molinari": "Sambuca. Dolce e forte. Ottimo se vuoi l'alito all'anice e lo stomaco in fiamme.",
    // Cocktails
    "Silence Mule": "Il cocktail speciale del locale. Se non ti piace, non ti lamentare con Lele, ti avevamo avvertito che era speciale.",
    "Negroni": "Negroni. Forte, amaro e deciso. Il cocktail di chi non ha paura di farsi del male.",
    "Gin Tonic / Lemon": "Gin Tonic. Il drink più noioso della storia, ma almeno non si può sbagliare... spero.",
    "Spritz (Aperol o Campari)": "Spritz a 5 euro. La scelta economica per fare l'aperitivo tardivo e sentirsi a Milano.",
    "Moscow Mule": "Moscow Mule. Il drink dei modaioli servito nella tazza di rame (che speriamo di non dover contare a fine serata).",
    // Analcolici
    "Virgin Mojito": "Mojito analcolico. Praticamente una limonata costosa con della menta deludente. Contento tu...",
    "Crodino": "Crodino. L'analcolico biondo. Ottimo se devi guidare, o se hai dodici anni.",
    "Bibite in lattina (Coca Cola, Fanta, Sprite)": "Una lattina di Coca Cola. Praticamente sei l'autista designato della serata, condoglianze.",
    "Acqua Minerale (Naturale / Frizzante)": "Acqua. Sei venuto al Silence per ordinare dell'acqua. Lele ti ha già cancellato dalla lista dei clienti graditi."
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
    "Liquori": "Un digestivo. La via più breve per iniziare a parlare correntemente lingue che non conosci.",
    "Cocktails": "Un cocktail. Preparato con ghiaccio in abbondanza per mascherare quanto poco alcol ci abbiamo messo.",
    "Analcolici": "Un drink analcolico. Il Silence si riserva il diritto di guardarti con estrema disapprovazione mentre lo consumi."
};

function openDecisionMaker() {
    const items = Array.from(document.querySelectorAll('.menu-item'));
    if (items.length === 0) return;

    const overlay = document.getElementById('decisionModal');
    if (!overlay) return;
    
    overlay.classList.add('active');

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

    setTimeout(() => {
        const randomItem = items[Math.floor(Math.random() * items.length)];
        
        let nameEl = randomItem.querySelector('.item-title h3') || randomItem.querySelector('.stuzzicheria-title') || randomItem.querySelector('h3');
        let name = nameEl ? nameEl.innerText : "Prodotto Misterioso";
        
        // Clean name for key lookup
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

function closeDecisionMaker() {
    const overlay = document.getElementById('decisionModal');
    if (overlay) {
        overlay.classList.remove('active');
    }
}
