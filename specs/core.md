# Noyau scientifique Verko

## But

**Verko** est une plateforme numérique multi-projets de type **Figma + prototypage avancé + simulation scientifique**. Elle va au-delà de la mécatronique : robots, moteurs, mécanique, électronique, contrôle, chimie, chimie alimentaire, transformation alimentaire, sécurité, hygiène, qualité, et autres domaines scientifiques pris en charge par des modules. Un projet peut combiner plusieurs domaines.

Objectif : **créer, prototyper, adapter, animer, simuler, tester, comparer et valider des scénarios en logiciel avant toute expérience physique**, avec screens adaptatifs, scènes **3D**, timelines **4D**, rendu réaliste, interactions, états, données, réaction dynamique aux changements, contrôles qualité / hygiène / sécurité, traçabilité, facilité d'usage et **parité exacte prototype → implémentation** sur scénarios déterministes.

Le détail du contrat de prototypage adaptatif, 3D / 4D et des tests de parité est dans [prototyping.md](prototyping.md).

**Premier livrable technique de l'étape 1 :** noyau pur `@verko/core`, sans DOM, réutilisable par web, desktop Tauri, mobile, CLI, MCP serveur, plugins et futurs rendus. Le produit complet (dashboard + templates + prototypage + simulation + sécurité + fabrication + validation physique) est construit par phases sur ce noyau ; il n'est pas exigé dans le premier paquet `core`.

## Langage / environnement

- Application **Verko**; repo `verko`.
- TypeScript strict ; Node 22 LTS + navigateur ; aucun accès DOM dans le noyau.
- pnpm + Turborepo ; validation zod ; tests Vitest ; conformité Node + browser.
- UI et documentation en français ; identifiants de code, formats et API en anglais.
- Paquet `@verko/core`; bibliothèque `verko-core`; format projet `verko/1`.

## Contrat du format `verko/1`

Un projet contient au minimum : identité ; version de format `verko/1` ; `projectType` extensible ; métadonnées humaines ; domaine scientifique ; paramètres + unités ; composants / pièces / réactifs / matériaux ; connexions ; screens + composants + tokens + variants + breakpoints adaptatifs ; scènes 3D + timelines 4D + scénarios spacetime ; worldlines + event stream + reference frames + metric si module ; géométrie ou références 3D ; interactions + triggers + actions + transitions + animations ; états + variables + données + mocks ; code source ; scénarios ; contraintes ; tests de parité + résultats ; règles de sécurité / hygiène / qualité ; hypothèses ; source de données + niveau de confiance ; historique + résultats.

Sections spécifiques par type (électronique, robotique, moteur, chimie alimentaire, process, hygiène, HACCP, sécurité) sont des extensions de schema, pas des formats incompatibles. Toute version antérieure `verko/0`, si présente, est migrée explicitement ; aucune perte silencieuse. Toute évolution structurelle crée `verko/N` + migration + fixtures.

## Fonctionnalités du noyau `@verko/core`

- Charger / sauvegarder / valider / migrer un projet `verko/1`.
- Système d'unités SI + unités usuelles ; conversion sûre ; refus des unités invalides ; traçabilité des origines.
- Modèles scientifiques **pluggables** avec préconditions, hypothèses, limites de validité, calibration et incertitude.
- Simulation reproductible et reactive : entrées → état interne → sorties mesurables ; changement de paramètre → réaction cohérente avec le modèle réel **seulement dans les limites validées** ; scénarios ; replay ; snapshots ; comparaison expérience réelle / référence / simulation.
- Tests purs + scénarios + tests de régression ; critères pass/fail/warn ; seuils ; alertes ; blocage des validations dangereuses ; traceability specs → requirements → test → result.
- Règles **Safety / Quality / Hygiene** transverses : hazards ; risques ; safe stop ; emergency stop ; verrouillages ; protections ; périmètre ; permissions ; validation explicite avant usage physique ; contrôle des dangers (chaleur, feu, électrique, mécanique, pression, chimie, biologique, alimentaire, pollution, perte de contrôle, dégât matériel, blessure).
- Food chemistry / food processing si module : recette ; ingrédients ; lots ; pH ; température ; durée ; eau disponible ; microbiologie selon modèle ; toxines / contaminants / résidus ; allergènes ; additifs ; traces ; hygiène ; nettoyage ; désinfection ; contamination croisée ; CCP / HACCP ; conservation ; durabilité ; conformité.
- Robot si module : morphologie ; capteurs ; actionneurs ; contrôle ; tâche ; environnement ; collisions ; limites mécaniques ; batterie / alimentation ; sécurité humaine.
- Motor si module : type ; alimentation ; couple ; vitesse ; charge ; température ; efficacité ; usure ; courant ; surcharge ; blocage ; refroidissement ; protections.
- Rapports exportables ; historique ; différences ; recommandations correctives ; distinction claire **simulation vs mesure réelle**.
- Exports : projet `verko/1`, JSON résultats, CSV, SPICE (partie électronique / motor), BOM + données fabrication (pièces, CAO, impression, assemblage si données disponibles). Exports purs ; aucune exécution externe requise pour le core.

## Types de projets initiaux

- `mechatronic` — systèmes mixtes mécanique + électronique + contrôle.
- `robot` — robots mobiles / bras / humanoïdes / industriels / pédagogiques.
- `motor` — moteurs électriques, actionneurs, réducteurs, transmissions.
- `electronic` — schémas, PCB, puissance, commande, embarqué.
- `food-chemistry` — formulation, chimie alimentaire, transformation, conservation.
- `food-processing` — procédés alimentaires, hygiène, HACCP, sécurité alimentaire.
- `chemistry` — chimie, synthèse, réactions, sécurité, déchets.
- `fluid-thermal` — fluides, thermique, pression, refroidissement.
- `structural` — pièces, contraintes, mécanique, impression 3D / fabrication.
- `scientific` — expérience scientifique générale avec modèle + tests.
- `spacetime` — espace + temps unifiés ; worldlines ; event intervals ; causalité ; repères ; métrique si module SR / GR ; scénarios + replay.
- `custom` — type projet utilisateur + plugins.

## Dashboard et création de projets

- Écran d'accueil : **Nouveau projet** ; recherche ; projets récents ; favoris ; statut sécurité / qualité / test ; activité.
- Sélecteur `projectType` ; templates ; assistant simple ; presets sûrs ; niveau expert.
- Dashboard projet : paramètres ; scène / modèle ; contrôles ; scénarios ; simulation live ; graphes ; alertes ; checks safety + hygiene + quality ; rapports ; historique.
- Dashboard sécurité global : projets bloqués ; checks échoués ; hazards ; recommandations ; audit trail.
- Exporter / importer `verko/1` ; dupliquer ; comparer ; restaurer.

## Sécurité non négociable

Le logiciel permet d'explorer et rejeter des conceptions dangereuses sans les exposer physiquement. Il **ne promet pas** une exactitude physique totale ni une certification. Toute action physique (machine, moteur, robot, chauffe, pression, produit alimentaire, procédé chimique, déploiement) requiert validation indépendante, mesures réelles calibrées, limites, procédures d'arrêt, habilitations, EPI, HACCP / réglementation, revue qualité + sécurité + hygiène + expert domaine, et validation progressive sécurisée. Le rendu réaliste ne vaut pas preuve.

**Simulation first :** scénarios dangereux / coûteux / interdits doivent être testés en logiciel, avec analyse de risque, avant toute validation physique contrôlée. Aucun envoi automatique de commande physique dans l'étape 1.

## Hors périmètre immédiat étape 1

- UI dashboard web / Tauri / mobile (specs produit, implémentation ultérieure).
- Serveur MCP et plugins.
- Fabrication automatique, robotique live, contrôle embarqué, déploiement.
- Certification réglementaire, validation clinique, sécurité alimentaire juridique.
- ngspice exécuté ou autres solveurs externes ; exports si déjà spécifiés en core ; modules domaine validés.

## Questions ouvertes

- Quels modules + templates sont indispensables au MVP, et quelles données physiques + normes qualité / hygiène / sécurité sont disponibles ?
- Quel niveau d'exactitude est promis : pédagogique, exploration, simulation calibrée, ou validation certifiable ?
- Quelles sont les exigences réglementaires pour alimentaire, robotique, moteurs, chimie ?
- Quelle source de données + logiciels de référence pour comparaison réelle ?
- Facilité d'usage : quels profils (élève, maker, ingénieur, chercheur, qualité, hygiène) et quels parcours ?
