/* Classe CAP TOOL (2e année) : CAP opérateur/opératrice logistique de 2015, dernière session 2027.
   Modules de 2e année écrits ici ; révisions = modules de 1re année réutilisés avec les codes de 2015. */
window.__mkTool = function (cap, refCap) {
  const M = window.__TOOLM || {};
  const neuf = (id, num, title, competences, objectifs) => M[id] ? { id, num, ready: true, title, competences, objectifs, ...M[id] } : { id, num, title, competences, objectifs, ready: false };
  const anciens = {};
  cap.blocs.forEach(b => b.modules.forEach(m => { anciens[m.id] = m; }));
  let n = 0;
  const rev = (id, codes) => {
    const m = anciens[id];
    return { ...m, num: 'R' + (++n), competences: [...codes, ...m.competences.filter(c => c.startsWith('ÉD'))] };
  };
  const course = {
    id: 'tool', name: 'CAP TOOL', fullName: 'CAP Opérateur, opératrice logistique — 2e année', level: 'simple', paperByDefault: false,
    blocs: [
      { id: 'tool-ep1', parallel: true, title: 'Réussir l’EP1 — Flux entrants et sortants', code: 'EP1 · coefficient 6', defaultVis: 'open',
        desc: 'Recevoir, stocker, préparer, expédier : on travaille en autonomie, comme le jour de l’épreuve.', modules: [
        neuf('tool-1', 1, 'Réception : gérer les imprévus', ['G1C2', 'G1C5', 'G1C6', 'G1C7', 'G1C13', 'ÉD6'], ['Contrôler une livraison avec plusieurs anomalies', 'Écrire des réserves précises', 'Saisir la réception et rendre compte']),
        neuf('tool-2', 2, 'Suivre le stock et faire l’inventaire', ['G1C8', 'G1C12', 'G1C16', 'G1C17', 'ÉD1'], ['Tenir une fiche de stock', 'Utiliser les stocks mini, d’alerte et maxi', 'Compter, calculer un écart et le signaler']),
        neuf('tool-3', 3, 'Préparer et expédier une commande complète', ['G3C1', 'G3C3', 'G3C4', 'G3C5', 'G3C9', 'G3C10', 'G3C13', 'ÉD6'], ['Organiser son circuit de prélèvement', 'Monter une palette stable et conforme', 'Éditer les documents et charger le camion']),
        neuf('tool-4', 4, 'EP1 blanc : une matinée à l’entrepôt', ['G1C1', 'G1C5', 'G1C7', 'G1C12', 'G3C4', 'G3C6', 'G3C7', 'G3C15'], ['S’entraîner sur une situation complète', 'Repérer ce que le jury regarde', 'Savoir ce qu’il me reste à revoir'])] },
      { id: 'tool-ep2', parallel: true, title: 'Réussir l’EP2 — Conduite de chariots en sécurité', code: 'EP2 · coefficient 5', defaultVis: 'open',
        desc: 'Les chariots, la plaque de charge, les responsabilités, puis un QCM de 20 questions comme à l’examen.', modules: [
        neuf('tool-5', 5, 'Choisir le bon chariot', ['G2C1', 'G2C2', 'G2C3'], ['Reconnaître les catégories de chariots', 'Choisir le chariot adapté à la tâche', 'Connaître les énergies et les accessoires']),
        neuf('tool-6', 6, 'Prévenir l’accident : plaque de charge et responsabilités', ['G2C4', 'G2C5', 'G2C6', 'G2C7', 'G2C9', 'ÉD5'], ['Lire une plaque de charge sans erreur', 'Calculer une distance d’arrêt', 'Savoir qui est responsable et qui prévient les accidents']),
        neuf('tool-7', 7, 'EP2 blanc : le QCM de 20 questions', ['G2C1', 'G2C3', 'G2C8', 'G2C9'], ['Connaître les règles du QCM', 'S’entraîner thème par thème', 'Passer un QCM blanc complet'])] },
      { id: 'tool-ep3', parallel: true, title: 'Réussir l’EP3 — Étude de situations professionnelles', code: 'EP3 · coefficient 4', defaultVis: 'open',
        desc: 'Bien communiquer au travail, comprendre son entreprise et présenter ses deux fiches à l’oral.', modules: [
        neuf('tool-8', 8, 'Communiquer au travail', ['S4.1', 'S4.2', 'S4.3'], ['Accueillir et renseigner un interlocuteur', 'Écrire un message professionnel court', 'Choisir le bon outil de communication']),
        neuf('tool-9', 9, 'Mon salaire, mon entreprise', ['S4.2', 'ÉD1', 'ÉD2', 'ÉD5'], ['Lire un bulletin de paie', 'Calculer une productivité', 'Comprendre à quoi servent les cotisations et les impôts']),
        neuf('tool-10', 10, 'Préparer mes deux fiches et mon oral', ['S4.1', 'S4.2', 'ÉD3', 'ÉD4', 'ÉD6'], ['Choisir deux documents de stage', 'Remplir une fiche d’analyse', 'S’entraîner aux questions du jury'])] },
      { id: 'tool-rev-e', parallel: true, libre: true, title: 'Révisions — Réception et stockage', code: 'Révision · EP1', defaultVis: 'open', desc: 'Les modules de 1re année à refaire quand un point n’est plus clair.', modules: [
        rev('cap-m0', ['G1C3', 'G3C1']), rev('cap-b1-1', ['G1C3']), rev('cap-b1-2', ['G1C2', 'G1C3']), rev('cap-b1-3', ['G1C1', 'G1C4']),
        rev('cap-b1-4', ['G1C5', 'G1C6', 'G1C7']), rev('cap-b1-5', ['G1C8', 'G1C9', 'G1C10', 'G1C11', 'G1C12', 'G1C13', 'G1C16', 'G1C17'])] },
      { id: 'tool-rev-s', parallel: true, libre: true, title: 'Révisions — Préparation et expédition', code: 'Révision · EP1', defaultVis: 'open', desc: 'De la commande du client au chargement du camion.', modules: [
        rev('cap-b3-1', ['G3C1', 'G3C2']), rev('cap-b3-2', ['G3C1', 'G3C10']), rev('cap-b3-3', ['G3C2', 'G3C3']), rev('cap-b3-4', ['G3C4', 'G3C5', 'G3C6', 'G3C7']),
        rev('cap-b3-5', ['G3C8']), rev('cap-b3-6', ['G3C9']), rev('cap-b3-7', ['G3C11', 'G3C12', 'G3C13', 'G3C14']), rev('cap-b3-8', ['S4.2']), rev('cap-b3-9', ['G1C14', 'G1C15', 'G3C15', 'G3C16'])] },
      { id: 'tool-rev-c', parallel: true, libre: true, title: 'Révisions — Chariots', code: 'Révision · EP2', defaultVis: 'open', desc: 'Prise de poste, circulation, manœuvres et fin de poste.', modules: [
        rev('cap-b2-1', ['G2C1', 'G2C2', 'G2C3']), rev('cap-b2-2', ['G2C4', 'G2C6']), rev('cap-b2-3', ['G2C5', 'G2C7']), rev('cap-b2-4', ['G2C8', 'G2C9'])] },
    ],
  };

  const c = (pre, l) => l.map((t, i) => ({ code: pre + (i + 1), title: t, sous: [] }));
  const ed = refCap.poles.find(p => p.id === 'ED') || {};
  const ref = {
    classId: 'tool', title: 'CAP Opérateur/Opératrice logistique (2015)', source: 'Arrêté du 2 mars 2015 créant la spécialité « opérateur/opératrice logistique » de CAP (JO du 20 mars 2015)', sourceUrl: 'https://pedagogie.ac-rennes.fr/sites/pedagogie.ac-rennes.fr/IMG/pdf/referentiel_cap_ol.pdf',
    facts: [['Dernière session', '2027'], ['Remplacé par', 'CAP OOL 2026 (1re session 2028)'], ['Épreuves professionnelles', 'EP1 · EP2 · EP3'], ['Niveau', '3']],
    metier: 'Le titulaire prend en charge les flux entrants et sortants (réception, stockage, préparation, expédition) et conduit en sécurité des chariots automoteurs à conducteur porté.',
    poles: [
      { id: 'G1', icon: '<i class=ic-inbox></i>', title: 'Groupe 1 — Flux entrants', bloc: 'Prise en charge des flux entrants', unite: 'EP1', activites: [],
        epreuve: [['EP1 — Prise en charge des flux entrants et sortants (coefficient 6)', 'En contrôle en cours de formation : évaluation en entreprise et/ou au lycée avec une grille nationale. En ponctuel : épreuve pratique de 40 minutes sur une situation simulée, flux entrants ou flux sortants.']],
        competences: c('G1C', ['Accueillir les conducteurs (trices)', 'Vérifier les documents', 'Identifier les informations nécessaires à l’activité', 'Décharger les marchandises selon la nature des produits et les règles de sécurité et d’hygiène', 'Contrôler les quantités et l’état de la livraison', 'Détecter les anomalies et les avaries', 'Transmettre les informations relatives aux anomalies et aux avaries', 'Repérer l’implantation et l’adressage des marchandises', 'Dégrouper les marchandises', 'Reconditionner les marchandises', 'Transférer les marchandises', 'Affecter les marchandises en fonction de la destination', 'Saisir les informations relatives à la réception', 'Trier et valoriser les déchets', 'Nettoyer la zone de travail', 'Compter les produits dans le cadre de l’inventaire', 'Saisir les informations sur les supports d’inventaire']),
        savoirs: [['S1 — Les flux entrants', ['La chaîne logistique', 'Organisation des zones d’activités', 'Matériels de manutention', 'Sécurité sur les zones d’activités', 'Documents de réception', 'Marchandises', 'Contrôle de la réception', 'Adressage', 'Stockage', 'Inventaire']]] },
      { id: 'G2', icon: '<i class=ic-forklift></i>', title: 'Groupe 2 — Conduite de chariots', bloc: 'Conduite en sécurité des chariots automoteurs à conducteur porté', unite: 'EP2', activites: [],
        epreuve: [['EP2 — Conduite de chariots en sécurité (coefficient 5)', 'Un QCM écrit de 20 questions, dont au moins deux sur la plaque de charge ou le diagramme de capacité, puis une partie pratique de conduite. Le QCM passe toujours avant la conduite. Catégories citées par le texte de 2015 : 1, 3 et 5.']],
        competences: c('G2C', ['Choisir le matériel adapté à la tâche de manutention', 'Assurer le fonctionnement du chariot de manière à effectuer l’activité en sécurité', 'Mettre le chariot en état opérationnel compte tenu des tâches à réaliser', 'Manœuvrer le chariot', 'Prendre une charge', 'Déplacer une charge', 'Déposer une charge', 'Arrêter le chariot', 'Signaler les anomalies et les difficultés éventuelles']),
        savoirs: [['S2 — Conduite en sécurité des chariots', ['Réglementation', 'Instances et organismes de prévention', 'Facteurs d’accidents', 'Types de chariots', 'Technologie', 'Accessoires', 'Maintenance', 'Conduite en sécurité', 'Équipements de protection individuelle']]] },
      { id: 'G3', icon: '<i class=ic-truck></i>', title: 'Groupe 3 — Flux sortants', bloc: 'Prise en charge des flux sortants', unite: 'EP1', activites: [],
        competences: c('G3C', ['Collecter les informations liées à la préparation de commandes', 'Repérer l’implantation et l’adressage de la marchandise', 'Suivre ou établir le circuit de prélèvements', 'Préparer la marchandise selon la nature des produits et les règles de sécurité et d’hygiène', 'Contrôler la qualité et la conformité des produits prélevés', 'Transmettre les informations relatives aux anomalies et aux avaries', 'Saisir les informations relatives à la préparation', 'Grouper et reconditionner les commandes', 'Constituer une unité de charge stable et équilibrée', 'Participer à l’édition des documents administratifs', 'Transférer les marchandises', 'Accueillir l’interlocuteur', 'Charger les marchandises selon la nature des produits et les règles de sécurité et d’hygiène', 'Transmettre les documents', 'Trier et valoriser les déchets', 'Nettoyer la zone de travail']),
        savoirs: [['S3 — Les flux sortants', ['Affectation des emplacements', 'Documents de préparation et d’expédition', 'Matériels de manutention', 'Économie d’efforts', 'Méthodes de prélèvement', 'Palettisation et dépalettisation', 'Pictogrammes et symboles normalisés', 'Emballages et unités de chargement', 'Reconditionnement', 'Traitement des déchets']]] },
      { id: 'S4', icon: '<i class=ic-message-circle></i>', title: 'Communication professionnelle', bloc: 'Savoirs S4', unite: 'EP3', activites: [],
        epreuve: [['EP3 — Étude de situations professionnelles (coefficient 4)', 'Une situation de communication orale, un entretien de 10 minutes maximum à partir de deux fiches d’analyse d’un document professionnel (sans les deux fiches : zéro à cette situation), et la prévention-santé-environnement (coefficient 1).']],
        competences: c('S4.', ['Communication orale', 'Communication écrite', 'Technologies de l’information et de la communication']), savoirs: null },
      { ...ed, unite: 'EP3', bloc: 'Savoirs S5 — Environnement économique et juridique', intro: 'Ces savoirs sont travaillés dans les modules sans être annoncés aux élèves. Cette page n’est visible que des professeurs.' },
    ],
    general: ['Français et histoire-géographie-éducation civique (coefficient 3)', 'Mathématiques et sciences physiques et chimiques (coefficient 2)', 'Éducation physique et sportive (coefficient 1)', 'Facultatif — Langue vivante'],
  };
  return { course, ref };
};
