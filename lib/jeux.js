/* Espace jeux : révisions fabriquées à partir des cours et des activités déjà vus par l'élève.
   - Aucun score n'est envoyé à la base ni gardé sur l'appareil : le meilleur score ne vit que le temps de la séance.
   - Les questions des tests notés ne sont jamais utilisées.
   - Tout nouveau module ayant des `cours` et des `activites` est pris en compte sans rien changer ici.
   - Photo mystère : une nouvelle photo doit être ajoutée à PHOTOS (ce qu'on voit vraiment dessus) pour être utilisée. */
(() => {
  // [ce que montre la photo, famille]. Deux photos d'une même famille ne sont jamais proposées ensemble : elles se ressemblent trop.
  const PHOTOS = {
    'otm-rayons-x': ['Un colis passe aux rayons X', 'air'],
    'otm-douane': ['La douane contrôle des cartons', 'douane'],
    'otm-frigo': ['On contrôle la température dans une remorque froide', 'controle'],
    'otm-empotage': ['On remplit un conteneur de cartons', 'conteneur'],
    'otm-mise-a-bord': ['Une grue charge un conteneur sur un navire', 'conteneur'],
    'otm-descente-cabine': ['Un conducteur descend de sa cabine avec trois appuis', 'geste'],
    'otm-atelier': ['On contrôle les freins d’un camion à l’atelier', 'atelier'],
    'otm-hayon': ['On descend une palette avec un hayon', 'livraison'],
    'otm-messagerie': ['On trie des colis sur un convoyeur', 'colis'],
    'otm-cinq-modes': ['Camions, train et péniche se croisent sur une plateforme', 'conteneur'],
    'log-sol-glissant': ['On balise une flaque d’huile', 'panne'],
    'otm-adr': ['Un camion-citerne transporte un produit dangereux', 'danger'],
    'otm-plomb': ['On pose un plomb sur les portes d’une remorque', 'plomb'],
    'log-palettier': ['Un palettier vu de face', 'rack'],
    'log-semi-pleine': ['Une semi-remorque est remplie de palettes', 'palette'],
    'log-ramasse-groupee': ['On prépare plusieurs commandes avec un chariot à bacs', 'prelever'],
    'log-conducteur-etranger': ['On montre le quai à un conducteur', 'papiers'],
    'log-accueil-inclusion': ['On accueille un nouveau collègue', 'reunion'],
    'log-5s': ['Un poste de travail est bien rangé', 'zone'],
    'log-retours': ['On contrôle un casque de vélo retourné', 'controle'],
    'log-oral': ['Un candidat présente son dossier au jury', 'reunion'],
    'log-examen': ['Un élève passe une épreuve écrite', 'examen'],
    'log-crossdocking': ['Des palettes attendent entre deux quais', 'palette'],
    'log-temperature': ['On contrôle la température d’un carton', 'controle'],
    'log-supports': ['Une palette, un roll, un bac et une caisse-palette', 'engins'],
    'log-copacking': ['On assemble des lots dans une boîte', 'colis'],
    'log-secours': ['On alerte les secours pour un collègue blessé', 'secours'],
    'log-mat-retractable': ['Un chariot à mât rétractable roule dans une allée étroite', 'rack'],
    'log-gerbeur': ['On lève une palette avec un gerbeur', 'rack'],
    'log-batteries': ['Des batteries sont rangées dans une armoire de sécurité', 'danger'],
    'log-chronotachygraphe': ['Un conducteur insère sa carte dans le chronotachygraphe', 'cabine'],
    'log-kanban': ['On scanne un bac vide en bord de ligne', 'scan'],
    'log-ligne-velos': ['On monte une roue sur une ligne de vélos', 'usine'],
    'log-dechets-dangereux': ['Des fûts sont posés sur un bac de rétention', 'danger'],
    'log-palette-cassee': ['On repère une palette abîmée', 'controle'],
    'log-drive-in': ['Un chariot range une palette dans un palettier profond', 'rack'],
    'log-stockage-dynamique': ['Les palettes avancent sur des rouleaux', 'rack'],
    'log-recommande': ['On prépare un courrier de réclamation avec des photos', 'courrier'],
    'log-conteneur-vrac': ['On vide un conteneur carton par carton', 'conteneur'],
    'log-repalettisation': ['On refait une palette trop haute', 'palette'],
    'cap-b1-protocole': ['On explique les consignes de sécurité au chauffeur', 'papiers'],
    'cap-b3-reparation': ['On répare une palette en bois', 'reparer'],
    'cap-b3-etiquette': ['On colle une étiquette sur une palette filmée', 'film'],
    'cap-b3-destruction': ['On jette un papier confidentiel dans un bac fermé à clé', 'tri'],
    'cap-b3-regroupement': ['On compare les articles avec le bon de préparation', 'papiers'],
    'cap-b3-scan': ['On scanne un produit avant de le prélever', 'scan'],
    'cap-b1-dechargement': ['On décharge un camion avec un transpalette', 'palette'],
    'cap-b1-zone': ['On prépare la zone de réception avant l’arrivée du camion', 'zone'],
    'cap-b2-gerber': ['Un cariste dépose une palette en hauteur', 'rack'],
    'cap-b2-tour': ['On contrôle le chariot avant de démarrer', 'verif'],
    'cap-b2-vgp': ['Une technicienne fait le contrôle obligatoire du chariot', 'verif'],
    'cap-b3-bon': ['On lit le bon de préparation avant de partir en allée', 'papiers'],
    'cap-b3-calage': ['On cale un produit avec du papier', 'colis'],
    'cap-b3-filmage': ['On filme une palette à la main', 'film'],
    'cap-b3-gestes': ['On soulève un carton dos droit, jambes pliées', 'geste'],
    'cap-b3-picking': ['On prélève des articles avec un chariot à bacs', 'prelever'],
    'cap-b3-tri': ['On trie les cartons et le plastique', 'tri'],
    'cap-caces-cales': ['Une cale bloque la roue du camion', 'cale'],
    'cap-caces-categories': ['Quatre engins de manutention côte à côte', 'engins'],
    'cap-caces-panneaux': ['Des panneaux de sécurité à l’entrée', 'panneau'],
    'cap-b2-1a': ['On conduit un transpalette debout sur la plateforme', 'palette'],
    'cap-b2-equilibre': ['Un chariot élévateur transporte une palette', 'rack'],
    'cap-b2-formation': ['Un formateur explique la conduite d’un chariot', 'formation'],
    'cap-b2-marche-arriere': ['Un cariste roule en marche arrière, il regarde derrière lui', 'rack'],
    'cap-b2-pente': ['Un chariot chargé monte une rampe', 'rack'],
    'cap-b2-pietons': ['Le chariot s’arrête pour laisser passer une piétonne', 'pieton'],
    'cap-b2-plaque': ['On lit la plaque de charge du chariot', 'plaque'],
    'cap-b2-recharge': ['On recharge la batterie d’un chariot', 'batterie'],
    'cap-b2-rendre-compte': ['On signale une fuite d’huile sous un chariot', 'panne'],
    'cap-b2-stationnement': ['Le chariot est garé, le cariste part avec la clé', 'gare'],
    'cap-chaine-matieres': ['On récolte du coton, une matière première', 'matiere'],
    'cap-chaine-usine': ['On fabrique des vêtements en usine', 'usine'],
    'cap-eco-menages': ['Un ménage range ses courses', 'maison'],
    'cap-eco-etat': ['Deux personnes entrent dans une mairie', 'mairie'],
    'cap-eco-banque': ['Un client parle avec sa conseillère bancaire', 'reunion'],
    'doc-bordereau': ['Un bordereau de préparation', 'doc'], 'doc-commande': ['Un bon de commande', 'doc'], 'doc-etiquette': ['Une étiquette de transport', 'doc'],
    'doc-livraison': ['Un bon de livraison', 'doc'], 'doc-stock': ['Une fiche de stock', 'doc'],
    'gatl-l1-cariste': ['Un cariste range une palette en hauteur', 'rack'], 'gatl-l1-emplacement': ['On scanne l’étiquette d’un emplacement', 'scan'],
    'gatl-l2-picking': ['On déplace une palette filmée avec un transpalette', 'palette'], 'gatl-l3-chargement': ['On charge un camion à quai', 'palette'],
    'gatl-l3-palettes': ['On compte des palettes vides', 'compte'], 'gatl-l3-pesee': ['On emballe et on pèse un colis', 'colis'],
    'gatl-l4-avarie': ['On constate une avarie : le carton est écrasé', 'controle'], 'gatl-l4-recomptage': ['On recompte des cartons à deux', 'compte'],
    'gatl-l5-accueil': ['Un chauffeur se présente à l’accueil', 'papiers'], 'gatl-l5-reunion': ['Un entretien autour d’une table', 'reunion'],
    'gatl-l5-telephone': ['On prend des notes au téléphone', 'tel'], 'gatl-t2-exploitant': ['L’exploitation organise les transports par téléphone', 'tel'],
    'gatl-r1-controle': ['On ouvre un carton pour contrôler la livraison', 'controle'], 'gatl-r1-quai': ['L’agent de quai et le chauffeur comparent leurs documents', 'papiers'],
    'gatl-r2-inventaire': ['On fait l’inventaire des rayons', 'compte'], 'gatl-r2-rupture': ['Un emplacement est vide dans le rayon', 'compte'],
    'gatl-t1-ferroviaire': ['Le transport par train', 'conteneur'], 'gatl-t1-port': ['Le transport par mer', 'conteneur'], 'gatl-t1-routier': ['Le transport par la route', 'route'],
    'gatl-t3-aerien': ['Le transport par avion', 'air'], 'gatl-t3-fluvial': ['Le transport par péniche', 'conteneur'],
    'gatl-t3-vehicules': ['Un fourgon, un porteur et une semi-remorque', 'route'], 'gatl-t2-mesure': ['On mesure une palette', 'controle'],
    'gatl-t4-arrimage': ['On attache les palettes avec des sangles', 'palette'], 'gatl-t4-chargement': ['Des palettes chargées sur deux rangées', 'palette'],
    'gatl-t4-planification': ['On prépare une tournée sur une carte', 'reunion'], 'gatl-t5-carburant': ['On fait le plein d’un camion', 'route'],
    'gatl-t5-peage': ['Un camion passe au péage', 'route'], 'gatl-t6-scan': ['Un livreur prend un colis dans son fourgon', 'livraison'],
    'gatl-t6-signature': ['On signe les documents de transport au quai', 'papiers'], 'gatl-t7-cabine': ['Un conducteur au volant de son camion', 'cabine'],
    'gatl-t7-pause': ['Un conducteur fait sa pause', 'pause'], 'gatl-t7-securite': ['Le triangle signale un camion arrêté', 'panne'],
    'gatl-t8-livraison': ['On livre un colis à une commerçante', 'livraison'], 'gatl-t8-reclamation': ['Un client rapporte un colis au comptoir', 'livraison']
  };
  const JEUX = {
    eclair: { t: 'Défi éclair', d: 'Réponds à un maximum de questions.', img: 'gatl-t1-routier', min: 6 },
    memory: { t: 'Memory', d: 'Retrouve les paires de cartes.', img: 'gatl-l3-palettes', min: 1 },
    tri: { t: 'Tri express', d: 'Envoie chaque élément au bon endroit.', img: 'gatl-l2-picking', min: 1 },
    photo: { t: 'Photo mystère', d: 'Découvre la photo case par case et devine.', img: 'gatl-l1-emplacement', min: 4 },
    mission: { t: 'Mission entrepôt', d: 'Résous 5 énigmes pour ouvrir le quai.', img: 'gatl-l3-chargement', min: 5 }
  };
  const CSS = `.jx-tete{display:flex;flex-wrap:wrap;gap:8px 20px;align-items:flex-end;justify-content:space-between}.jx-tete h1{margin:0}.jx-tete p{margin:4px 0 0}.jx-tete label{font-weight:600;max-width:100%}.jx-tete select{display:block;width:320px;max-width:100%;margin-top:4px;padding:10px;font:inherit;border:1.5px solid var(--line);border-radius:var(--r-m);background:#fff;color:var(--ink)}
.jx-grille{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px;margin-top:16px}.jx-carte{display:block;overflow:hidden;background:#fff;border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);color:inherit;text-decoration:none}a.jx-carte:hover{border-color:var(--teal);color:inherit}.jx-carte img{display:block;width:100%;height:150px;object-fit:cover}.jx-carte div{padding:12px 16px 16px}.jx-carte h2{font-size:1.25rem;margin:0 0 4px}.jx-carte p{margin:0}.jx-carte small{display:block;margin-top:6px;font-weight:700;color:var(--teal-2)}.jx-carte.off{opacity:.6}
.jx .runner-meta{white-space:nowrap}.jx .opt{width:100%}.jx-sit{margin:0 0 10px;color:var(--muted)}.jx-suite{display:flex;justify-content:flex-end;margin-top:14px}.jx-suite:empty{display:none}.jx-choix{display:grid;gap:10px;max-width:340px;margin:14px auto 0}
.jx-objet{display:grid;place-items:center;min-height:130px;padding:18px;margin:12px 0;border-radius:var(--radius);background:var(--navy);color:#fff;font:700 1.3rem/1.35 var(--title);text-align:center}.jx-bacs{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}.jx-bacs .opt{min-height:64px;font-weight:700;text-align:center}
.jx-photo{position:relative;overflow:hidden;border-radius:var(--r-m);background:var(--navy)}.jx-photo:before{content:"";display:block;padding-top:56.25%}.jx-photo img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}.jx-cases{position:absolute;left:0;top:0;right:0;bottom:0;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(3,1fr)}.jx-cases button{border:1px solid rgba(255,255,255,.35);background:var(--navy);color:var(--amber);font:800 1.2rem var(--title);cursor:pointer;padding:0;min-width:0}.jx-cases button:hover{background:var(--teal-2)}.jx-cases button:focus-visible{outline-offset:-4px}.jx-cases button.vu{visibility:hidden}
.jx .retour .fb{margin-top:12px}.jx-code{display:flex;justify-content:center;gap:8px;margin:0 0 12px}.jx-code span{display:grid;place-items:center;width:46px;height:52px;border-radius:var(--r-m);background:var(--navy);color:#fff;font:800 1.5rem var(--title)}.jx-code .ok{background:var(--ok)}.jx-code .ici{outline:3px solid var(--amber);outline-offset:2px}
.jx-revoir{text-align:left;margin:16px 0;padding:14px 16px;border-radius:var(--r-m);background:var(--alt)}.jx-revoir ul{margin:6px 0 0;padding-left:20px}@media(max-width:480px){.jx-carte{display:flex}.jx-grille{grid-template-columns:1fr}.jx-carte img{width:112px;height:auto;min-height:120px;flex:none}.jx .actions .btn{align-self:stretch}.jx-objet{min-height:110px;font-size:1.15rem}}`;
  // Consignes qui n'apportent aucune information sur la situation, et questions qui dépendent de la précédente.
  const VIDE = /secondes|minutes? *:|minutes pour|min 30|prends ton temps|vrai ou faux|^première série|remets tout/i;
  const ORDRE = /^(Affecte|Applique|Associe|Calcule|Choisis|Classe|Compare|Complète|Décide|Identifie|Justifie|Lis|Oriente|Organise|Place|Range|Remets|Repère|Réponds|Retrouve|Trie|Trouve|Vérifie)\b/, PRECIS = /\d|[a-zé,] [A-ZÉ]/;
  const SUITE = /^(Et (par|ces)|Encore |Ce voyage)|^Dans ce contrat|\bces? (24|e-mail)\b/i;
  const ITEMS_VITE = ['qcm', 'vf'];
  let vus = {}, records = {}, choix = '', eleve = null;

  window.OTMjeux = (e, jeu, x) => {
    const { c, U, ne, Et, Oe, le } = x, sans = x.adapte || x.calme;
    if (eleve !== x.eleve) { eleve = x.eleve; vus = {}; records = {}; choix = ''; }
    if (!document.getElementById('jx-css')) { const s = document.createElement('style'); s.id = 'jx-css'; s.textContent = CSS; document.head.append(s); }
    if (choix && !x.mods.some(m => m.id === choix)) choix = '';
    const mods = choix ? x.mods.filter(m => m.id === choix) : x.mods;
    const F = fabrique(mods);
    const dispo = k => F[k].length >= JEUX[k].min;

    let z;

    function fabrique(l) {
      const eclair = [], memory = [], tri = [], mission = [], ph = new Set();
      l.forEach(m => {
        (m.cours || []).forEach(s => {
          (s.html.match(/img\/[a-z0-9-]+\.webp/g) || []).forEach(p => { p = p.slice(4, -5); PHOTOS[p] && ph.add(p); });
          s.check && range(s.check, m, null);
        });
        (m.activites || []).forEach(a => a.type === 'memory' ? paires({ t: 'match', q: a.consigne || '', pairs: a.pairs }, m) : a.items.forEach(i => range(i, m, a)));
      });
      function paires(i, m) {
        const u = k => new Set(i.pairs.map(p => p[k])).size === i.pairs.length;
        i.pairs.length > 2 && u(0) && u(1) && memory.push({ i, m });
      }
      function range(i, m, a) {
        if (SUITE.test(i.q || '')) return;
        const o = { i, m, sit: a && !a.context && a.consigne && !VIDE.test(a.consigne) && (!ORDRE.test(a.consigne) || PRECIS.test(a.consigne)) ? a.consigne : '', ctx: a && a.context || '' }, seul = !o.ctx && !i.doc;
        if (seul && ITEMS_VITE.includes(i.t)) eclair.push(o);
        if (seul && i.t === 'match') paires(i, m);
        if (seul && i.t === 'sort') tri.push(o);
        // Les calculs du cours s'appuient sur la page du cours : ils ne sont pas repris hors contexte.
        if (a || i.t !== 'num') mission.push(o);
      }
      return { eclair, memory, tri, mission, photo: [...ph] };
    }
    // Tirage au sort qui sert d'abord ce qui n'a pas encore été vu pendant la séance.
    function pioche(k, l, cle) {
      const v = vus[k] || (vus[k] = new Set()), t = ne(l), neuf = t.filter(o => !v.has(cle(o)));
      return [...neuf, ...t.filter(o => v.has(cle(o)))];
    }
    const vu = (k, cle) => { const v = vus[k]; v.add(cle); };
    const cleQ = o => o.m.id + '|' + o.i.q + '|' + JSON.stringify(o.i.o || o.i.items || o.i.pairs || o.i.text || o.i.a);
    const num = m => typeof m.num === 'number' ? 'Module ' + m.num : c(m.num);

    function accueil() {
      const n = Object.keys(JEUX).filter(dispo).length;
      le(e, `<div class="jx"><div class="jx-tete"><div><h1>Espace jeux</h1><p class="muted">Révise en jouant. Tes notes et ta progression ne changent pas.</p></div>
        ${x.mods.length > 1 ? `<label>Je révise<select><option value="">Tous les modules commencés</option>${x.mods.map(m => `<option value="${c(m.id)}" ${m.id === choix ? 'selected' : ''}>${num(m)} · ${c(m.title)}</option>`).join('')}</select></label>` : ''}</div>
        ${x.mods.length ? '' : `<div class="card empty-state"><h2>Termine d’abord un cours</h2><p>Les jeux utilisent ce que tu as déjà appris. Ils s’ouvrent dès que ton premier cours est terminé.</p><a class="btn primary" href="#/eleve">Retour à mon parcours</a></div>`}
        ${n || !x.mods.length ? '' : '<p class="card">Ce module n’a pas encore assez de contenu pour jouer. Choisis « Tous les modules commencés ».</p>'}
        <div class="jx-grille">${x.mods.length ? Object.entries(JEUX).map(([k, j]) => {
          const ok = dispo(k), b = ok ? 'a' : 'div';
          return `<${b} class="jx-carte ${ok ? '' : 'off'}" ${ok ? `href="#/eleve/jeux/${k}"` : ''}><img src="img/${j.img}.webp" alt=""><div><h2>${j.t}</h2><p>${j.d}</p>${ok ? records[k] != null ? `<small>Meilleur score de la séance : ${records[k]} %</small>` : '' : `<small>${choix ? 'Pas disponible pour ce module' : 'Avance dans tes cours pour l’ouvrir'}</small>`}</div></${b}>`;
        }).join('') : ''}</div></div>`, { back: '#/eleve' });
      const s = e.querySelector('.jx select');
      if (s) s.onchange = () => { choix = s.value; window.OTMjeux(e, null, x); };
    }
    function cadre(titre, corps) {
      z.innerHTML = `<div class="runner"><div class="runner-top"><a class="btn ghost sm" href="#/eleve/jeux"><i class=ic-x></i> Arrêter</a><div class="runner-title">${titre}</div><div class="runner-meta"></div></div><div class="bar"><div class="bar-fill"></div></div>${corps || '<div class="card stage"></div>'}</div>`;
      const f = z.querySelector('.bar-fill');
      return { s: z.querySelector('.stage'), meta: h => { z.querySelector('.runner-meta').innerHTML = h; }, bar: p => { f.style.width = Math.min(100, p * 100) + '%'; } };
    }
    function intro(k, txt, boutons) {
      z.innerHTML = `<div class="intro card"><img class="act-photo" src="img/${JEUX[k].img}.webp" alt=""><h2>${JEUX[k].t}</h2><p>${txt}</p><div class="jx-choix go">${boutons.map(b => `<button type="button" class="btn big ${b[2] ? 'primary' : ''}">${b[0]}</button>`).join('')}</div></div>`;
      z.querySelectorAll('.go button').forEach((b, i) => { b.onclick = boutons[i][1]; });
    }
    const suite = (s, t, fn) => { const b = U(`<button type="button" class="btn primary">${t}</button>`); b.onclick = fn; s.querySelector('.jx-suite').append(b); b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' }); };
    const avis = (ok, t) => `<div class="fb ${ok ? 'ok' : 'ko'}" role="status"><i class=ic-${ok ? 'check' : 'x'}></i> ${t}</div>`;
    const expl = i => i.e ? `<div class="explain"><i class=ic-idea></i> ${i.e}</div>` : '';
    function fin(k, pct, phrase, rates) {
      pct = Math.round(pct); const mieux = records[k] != null && pct > records[k]; records[k] = Math.max(records[k] || 0, pct);
      const l = [...new Map((rates || []).map(m => [m.id, m])).values()].slice(0, 3);
      z.innerHTML = `<div class="card result"><h2>${JEUX[k].t}</h2><div class="result-stars">${Oe(pct)}</div><div class="big-grade">${pct}<small>%</small></div><p>${phrase}</p>${mieux ? '<p><b>Nouveau meilleur score de la séance !</b></p>' : ''}
        ${l.length ? `<div class="jx-revoir"><b>À relire pour progresser</b><ul>${l.map(m => `<li><a href="#/eleve/m/${m.id}/cours">${num(m)} · ${c(m.title)}</a></li>`).join('')}</ul></div>` : ''}
        <div class="nav"><a class="btn" href="#/eleve/jeux">Autres jeux</a><button type="button" class="btn primary again"><i class=ic-rotate-ccw></i> Rejouer</button></div></div>`;
      z.querySelector('.again').onclick = () => window.OTMjeux(e, k, x);
      window.scrollTo(0, 0);
    }

    function eclair() {
      const chrono = ['Avec chrono : 60 secondes', () => jouer(60), !sans], libre = ['Sans chrono : 10 questions', () => jouer(0), sans];
      intro('eclair', 'Touche la bonne réponse. Le chrono s’arrête pendant les corrections.', sans ? [libre, chrono] : [chrono, libre]);
      function jouer(sec) {
        const l = pioche('eclair', F.eclair, cleQ), max = sec ? l.length : Math.min(10, l.length), k = cadre('Défi éclair'), rates = [];
        let n = 0, bon = 0, serie = 0, top = 0, reste = sec * 1000, actif = false, avant = Date.now();
        const meta = () => k.meta(`<span>${bon} juste${bon > 1 ? 's' : ''}</span>${sec ? `<span class="chrono ${reste <= 10000 ? 'hot' : ''}"><i class=ic-timer></i> ${Math.max(0, Math.ceil(reste / 1000))}s</span>` : ''}`);
        const horloge = sec ? setInterval(() => {
          const t = Date.now(), d = t - avant; avant = t;
          if (!k.s.isConnected) return clearInterval(horloge);
          // Onglet caché ou aide à la lecture ouverte : le temps ne tourne pas.
          if (!actif || document.hidden || document.querySelector('.modal-bg')) return;
          reste -= Math.min(d, 1000); meta(); k.bar(1 - reste / (sec * 1000)); if (reste <= 0) bilan();
        }, 250) : 0;
        const bilan = () => { actif = false; clearInterval(horloge); fin('eclair', n ? bon / n * 100 : 0, `${bon} bonne${bon > 1 ? 's' : ''} réponse${bon > 1 ? 's' : ''} sur ${n}. Meilleure série : ${top}.`, rates); };
        const question = () => {
          if (n >= max) return bilan();
          const o = l[n], it = Et(o.i); vu('eclair', cleQ(o)); if (!sec) k.bar(n / max);
          k.s.innerHTML = `<div class="qnum">${sec ? 'Question ' + (n + 1) : `Question ${n + 1} / ${max}`}</div>${o.sit ? `<p class="jx-sit">${c(o.sit)}</p>` : ''}<div class="q"></div><div class="retour" aria-live="polite"></div><div class="jx-suite"></div>`;
          k.s.querySelector('.q').append(it.root); meta(); actif = true;
          it.root.addEventListener('change', () => {
            if (!actif) return; actif = false; n++;
            const ok = it.grade().earned === 1; it.reveal(); ok ? (bon++, serie++, top = Math.max(top, serie)) : (serie = 0, rates.push(o.m)); meta();
            k.s.querySelector('.retour').innerHTML = avis(ok, ok ? serie > 2 ? `Exact ! ${serie} d’affilée` : 'Exact !' : 'Regarde la bonne réponse.') + (ok && sec ? '' : expl(o.i));
            if (ok && sec) setTimeout(() => k.s.isConnected && question(), 700); else suite(k.s, n >= max ? 'Voir mon résultat' : 'Continuer', question);
          });
        };
        question();
      }
    }

    function memory() {
      const cle = o => o.m.id + JSON.stringify(o.i.pairs), l = pioche('memory', F.memory, cle), o = l.find(o => o.i.pairs.length > 3 && !vus.memory.has(cle(o))) || l[0]; vu('memory', cle(o));
      const P = ne(o.i.pairs).slice(0, x.adapte ? 4 : 6), cartes = ne(P.flatMap((p, i) => [{ i, s: 0, t: p[0] }, { i, s: 1, t: p[1] }]));
      const q = o.i.q && !/^(Associe|Lis)|prends ton temps/i.test(o.i.q) ? o.i.q : 'Retourne deux cartes : trouve celles qui vont ensemble.';
      const k = cadre('Memory', `<p class="hint">${q}</p><div class="memory">${cartes.map((t, i) => `<button type="button" class="mcard side${t.s}" data-k="${i}" aria-label="Carte ${i + 1}, cachée"><span class="back">?</span><span class="front">${c(t.t)}</span></button>`).join('')}</div>`);
      let ouv = [], coups = 0, ok = 0, bloque = false; const fermer = () => { ouv.forEach(b => { b.classList.remove('flip'); b.setAttribute('aria-label', `Carte ${+b.dataset.k + 1}, cachée`); }); ouv = []; bloque = false; };
      const meta = () => k.meta(`<span>Coups : ${coups}</span>`); meta(); k.bar(0);
      z.querySelector('.memory').addEventListener('click', ev => {
        const b = ev.target.closest('.mcard'); if (!b || b.classList.contains('found')) return;
        // Une paire fausse reste visible jusqu'à la carte suivante : chacun lit à son rythme.
        if (bloque) fermer(); else if (ouv.includes(b)) return;
        b.classList.add('flip'); b.removeAttribute('aria-label'); ouv.push(b); if (ouv.length < 2) return;
        coups++; meta(); const [a, d] = ouv.map(y => cartes[+y.dataset.k]);
        if (a.i !== d.i) { bloque = true; return; }
        ouv.forEach(y => y.classList.add('found')); ouv = []; ok++; k.bar(ok / P.length);
        if (ok === P.length) setTimeout(() => z.isConnected && z.querySelector('.memory') && fin('memory', Math.min(100, 100 * P.length * 1.5 / coups), `${P.length} paires trouvées en ${coups} coups.`), 900);
      });
    }

    function tri() {
      const l = pioche('tri', F.tri, cleQ), but = x.adapte ? 8 : 12, file = [];
      for (const o of l) { if (file.length >= but) break; vu('tri', cleQ(o)); ne(o.i.items).slice(0, 6).forEach(t => file.push({ o, t })); }
      const k = cadre('Tri express'), rates = []; let n = 0, bon = 0;
      const pas = () => {
        if (n >= file.length) return fin('tri', bon / file.length * 100, `${bon} bien triés sur ${file.length}.`, rates);
        const { o, t } = file[n]; let fait = false; k.bar(n / file.length); k.meta(`<span>${n + 1} / ${file.length}</span>`);
        k.s.innerHTML = `${o.sit ? `<p class="jx-sit">${c(o.sit)}</p>` : ''}<div class="item"><div class="item-q">${o.i.q}</div><div class="jx-objet">${c(t[0])}</div><div class="jx-bacs">${o.i.cats.map((y, i) => `<button type="button" class="opt" data-i="${i}">${c(y)}</button>`).join('')}</div></div><div class="retour" aria-live="polite"></div><div class="jx-suite"></div>`;
        k.s.querySelector('.jx-bacs').onclick = ev => {
          const b = ev.target.closest('.opt'); if (!b || fait) return; fait = true; n++;
          const ok = +b.dataset.i === t[1]; k.s.querySelector(`.jx-bacs [data-i="${t[1]}"]`).classList.add('ok');
          if (ok) { bon++; k.s.querySelector('.retour').innerHTML = avis(true, 'Bien trié !'); setTimeout(() => k.s.isConnected && pas(), sans ? 1200 : 700); }
          else { b.classList.add('ko'); rates.push(o.m); k.s.querySelector('.retour').innerHTML = avis(false, `C’était : ${c(o.i.cats[t[1]])}.`); suite(k.s, 'Continuer', pas); }
        };
      };
      pas();
    }

    function photo() {
      const l = pioche('photo', F.photo, p => p).slice(0, 5), k = cadre('Photo mystère'), nb = x.adapte ? 3 : 4; let n = 0, pts = 0;
      const pas = () => {
        if (n >= l.length) return fin('photo', pts / l.length, `${Math.round(pts / 10)} points sur ${l.length * 10}. Moins tu ouvres de cases, plus tu gagnes.`);
        const p = l[n], [nom, fam] = PHOTOS[p], doc = fam === 'doc', faux = [], fams = [fam]; vu('photo', p);
        for (const q of ne([...new Set([...F.photo, ...ne(Object.keys(PHOTOS))])])) {
          if (faux.length === nb - 1) break; const [t, f] = PHOTOS[q]; if (q === p || (doc ? f !== 'doc' : f === 'doc' || fams.includes(f))) continue; faux.push(t); fams.push(f);
        }
        let ouv = 0, fait = false; const val = () => Math.max(20, 100 - 10 * Math.max(0, ouv - 2));
        k.bar(n / l.length);
        k.s.innerHTML = `<div class="jx-photo"><img src="img/${p}.webp" alt="Photo à deviner"><div class="jx-cases">${Array.from({ length: 12 }, (_, i) => `<button type="button" aria-label="Ouvrir la case ${i + 1}">?</button>`).join('')}</div></div>
          <div class="item" style="margin-top:14px"><div class="item-q">${doc ? 'Quel est ce document ?' : 'Que montre cette photo ?'}</div><p class="jx-sit">Touche une case pour l’ouvrir, ou réponds tout de suite.</p><div class="opts">${ne([nom, ...faux]).map(t => `<button type="button" class="opt">${c(t)}</button>`).join('')}</div></div><div class="retour" aria-live="polite"></div><div class="jx-suite"></div>`;
        const im = k.s.querySelector('img'), cases = [...k.s.querySelectorAll('.jx-cases button')], meta = () => k.meta(`<span>${n + (fait ? 0 : 1)} / ${l.length}</span><span>${val() / 10} pts</span>`);
        const ouvrir = b => { if (fait || b.classList.contains('vu')) return; b.classList.add('vu'); ouv++; meta(); };
        cases.forEach(b => { b.onclick = () => ouvrir(b); }); ne(cases).slice(0, 2).forEach(ouvrir);
        // Photo absente ou réseau coupé : on passe à la suivante.
        im.onerror = () => { if (fait) return; fait = true; l.splice(n, 1); l.length ? pas() : (location.hash = '#/eleve/jeux'); };
        k.s.querySelector('.opts').onclick = ev => {
          const b = ev.target.closest('.opt'); if (!b || fait) return; const ok = b.textContent === nom, v = val(); fait = true; n++; if (ok) pts += v;
          cases.forEach(y => y.classList.add('vu')); im.alt = nom; k.s.querySelectorAll('.opts .opt').forEach(y => { y.textContent === nom ? y.classList.add('ok') : y === b && y.classList.add('ko'); });
          k.s.querySelector('.retour').innerHTML = avis(ok, ok ? `Bravo, ${v / 10} points !` : `C’était : ${c(nom)}.`); suite(k.s, n >= l.length ? 'Voir mon résultat' : 'Photo suivante', pas);
        };
      };
      pas();
    }

    function mission() {
      intro('mission', 'Le camion attend, mais la porte du quai est fermée par un code à 5 chiffres. Chaque énigme réussie te donne un chiffre.', [['Commencer la mission', jouer, 1]]);
      function jouer() {
        const code = Array.from({ length: 5 }, () => Math.floor(Math.random() * 10)), l = pioche('mission', F.mission, cleQ), rates = [];
        // On varie les énigmes : jamais deux fois de suite la même forme tant qu'il y a le choix.
        let etape = 0, essais = 0, premier = 0, aide = 0, dernier = '';
        const prend = () => { if (!l.length) l.push(...ne(F.mission)); let i = l.findIndex(o => o.i.t !== dernier && !(vus.mission.has(cleQ(o)))); if (i < 0) i = l.findIndex(o => o.i.t !== dernier); if (i < 0) i = 0; return l.splice(i, 1)[0]; };
        const codeH = () => `<div class="jx-code" aria-label="Code : ${code.map((d, i) => i < etape ? d : 'inconnu').join(', ')}">${code.map((d, i) => `<span class="${i < etape ? 'ok' : i === etape ? 'ici' : ''}">${i < etape ? d : '?'}</span>`).join('')}</div>`;
        const k = cadre('Mission entrepôt', '<div class="porte"></div><div class="card stage"></div>'), porte = z.querySelector('.porte');
        const pas = () => {
          porte.innerHTML = codeH(); k.bar(etape / 5); k.meta(`<span>${Math.min(5, etape + 1)} / 5</span>`);
          if (etape === 5) return gagne();
          const o = prend(); dernier = o.i.t; vu('mission', cleQ(o));
          const it = Et(o.i), sit = o.ctx ? `<details class="context" open><summary><i class=ic-file></i> Document / situation</summary><div class="context-body">${o.ctx}</div></details>` : o.sit ? `<p class="jx-sit">${c(o.sit)}</p>` : '';
          k.s.innerHTML = `<div class="qnum">Énigme ${etape + 1} / 5${essais ? ' · nouvel essai' : ''}</div>${sit}${o.i.doc ? `<div class="qdoc">${o.i.doc}</div>` : ''}<div class="q"></div><div class="retour" aria-live="polite"></div><div class="jx-suite"></div>`;
          k.s.querySelector('.q').append(it.root); window.scrollTo(0, 0);
          const v = U('<button type="button" class="btn primary" disabled>Valider</button>'); k.s.querySelector('.jx-suite').append(v);
          it.root.addEventListener('change', () => { v.disabled = !it.answered(); });
          v.onclick = () => {
            const r = it.grade(), ok = r.earned === r.total; it.reveal(); v.remove(); essais++;
            let t; if (ok) { essais === 1 && premier++; t = `Énigme résolue ! Chiffre trouvé : ${code[etape]}`; } else { rates.push(o.m); t = essais > 1 ? `Le chef d’équipe t’aide : le chiffre est ${code[etape]}.` : 'Pas encore. Lis la correction, puis essaie une autre énigme.'; if (essais > 1) aide++; }
            if (ok || essais > 1) { etape++; essais = 0; }
            porte.innerHTML = codeH(); k.s.querySelector('.retour').innerHTML = avis(ok, t) + expl(o.i); suite(k.s, etape === 5 ? 'Ouvrir la porte' : 'Continuer', pas);
          };
        };
        const gagne = () => { fin('mission', premier * 20 + Math.max(0, etape - premier - aide) * 10, `Code ${code.join(' ')} : la porte s’ouvre, le camion peut être chargé !`, rates); const s = z.querySelector('.result-stars'); s && s.insertAdjacentHTML('beforebegin', '<img class="act-photo" src="img/gatl-l3-chargement.webp" alt="Chargement du camion à quai">'); };
        pas();
      }
    }

    if (!JEUX[jeu]) return accueil();
    if (!dispo(jeu)) { location.hash = '#/eleve/jeux'; return; }
    le(e, '<div class="jx"></div>', { back: '#/eleve/jeux' });
    z = e.querySelector('.jx');
    ({ eclair, memory, tri, photo, mission })[jeu]();
  };
  window.OTMjeux.PHOTOS = PHOTOS;
})();
