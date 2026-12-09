# Prototypage avancé adaptatif, 3D / 4D, parité implémentation

## But

Verko inclut un espace de prototypage de type Figma, mais enrichi par la simulation scientifique, la sécurité, la qualité, l'hygiène et la fabrication. Un prototype n'est pas une image : c'est un **modèle exécutable** dont les effets, résultats et interactions sont testés, puis livrés à l'implémentation sans reconstruction manuelle.

## Types de screens / scènes

- **2D** — frames, écrans, composants, pages, états.
- **Adaptive / responsive** — breakpoints ; constraints ; auto-layout ; grids ; alignment ; min/max ; flexible ; safe areas ; orientation ; scale ; platform ; device profiles ; dark ; reduced motion ; locale ; accessibility ; keyboard ; touch ; pointer.
- **3D** — scènes ; scene graph ; caméras ; objets ; pièces CAO ; meshes ; matériaux ; textures ; lumière ; ombres ; transforms ; animations ; collisions ; physique ; capteurs ; interactions spatiales ; variants ; robot / moteur / machine / produit alimentaire si module.
- **4D** — **3D + temps** : timeline ; keyframes ; easing ; springs ; durée ; délai ; replay ; snapshots ; scénario ; event stream ; simulation ; état interne ; comparaisons avant / après ; événements temporels ; historique ; variations de paramètres.
- **4D spacetime** — **espace + temps dans le même monde canonique** ; worldlines ; events ; event intervals ; causal ordering ; reference frames ; space + time manipulés ensemble ; spatial transforms + temporal transforms recalculées cohéremment ; replay + recompute ; scrub temps + manipulation spatiale ; conditions initiales + boundary ; proper time si module relativité.
- **Scientific screens** — courbes ; plots ; tableaux ; capteurs ; jauges ; heatmaps ; graphiques temps réel ; alarmes ; contrôles ; scenario inputs ; outputs ; test verdicts ; audit.
- **Composite screens** — combinaison Figma + 3D + 4D + données + code + simulation + checks sécurité / hygiène / qualité.

## Prototypage interactif

- Triggers : clic ; hover ; press ; drag ; swipe ; scroll ; keyboard ; voice _(si module)_ ; timer ; time tick ; sensor ; signal ; condition ; event externe ; data change.
- Actions : navigation ; page transition ; component variant ; state change ; variable set ; parameter change ; animation ; spring ; timeline ; scroll ; overlay ; modal ; drawer ; focus ; toast ; sound / haptic _(si disponible)_ ; async ; API mock ; scientific model step ; test run ; alert ; safe stop.
- Système : variables ; bindings ; expressions ; conditions ; constraints ; component props ; slots ; variants ; data sources ; state machine ; scenario ; mock real data ; worst case ; permissions ; roles.
- Accessibility : clavier ; focus order ; contraste ; labels ; screen reader ; reduced motion ; touch targets ; localization ; error / empty / loading / disabled / invalid / danger states.

## Spacetime physics

Un scénario `spacetime` relie espace + temps, pas deux panneaux séparés :

- **Coordinates / events** — `(t, x, y, z)`, event id, position, time, reference frame, observer, worldline, event interval, causal past / future, simultaneity.
- **Manipulation unifiée** — déplacer un objet dans l'espace modifie sa worldline ; changer le temps réévalue l'espace + les observables ; changer la position + le temps ensemble recalcule la trajectoire + les effets ; conditions initiales + boundary + scenario params sont versionnées + reproductibles.
- **Causality** — event ordering ; light cone ; timelike / lightlike / spacelike si SR/GR ; no impossible retrocausality unless module explicitly models it ; checks contradictions ; safe stop / invalid scenario.
- **Frames / time** — inertial / non-inertial si supporté ; proper time ; coordinate time ; Lorentz transforms ; gravitational time dilation si GR ; local vs distant observer ; reference-frame diffs.
- **Geometry** — metric tensor ; curvature ; geodesics ; invariant interval ; distance + duration measurements ; gravity source ; boundary + initial data + gauge constraints selon modèle.
- **Levels** — `classical-4d`, `sr`, `gr`, `numerical-relativity`, `custom`. Chaque niveau déclare équations, unités, contraintes, solveur, précision, incertitude, limites ; aucun mélange silencieux.
- **Cosmology / exotic physics** — black holes, wormholes, closed timelike curves, warp, teleportation, time travel, quantum gravity etc. = modules séparés avec hypothèses + validation ; pas inclus par défaut ; aucune revendication de manipulation du réel.

**But exact** : dans le même monde canonique, espace + temps ne sont pas deux couches : leur modification produit le même nouvel état + même outputs + même effets dans prototype et implémentation, reproductibles, testés et traçables. **Parité logicielle** ne vaut pas **preuve physique** : concordance avec le réel exige mesures + calibration + incertitude + validation indépendante dans les limites du modèle.

## Design system

Tokens primitifs + sémantiques + composant ; typographie ; espacement ; couleur ; effet ; motion ; 3D material ; icons ; components ; variants ; responsive ; theming ; libraries ; versions ; changesets ; traceability. Skill `web-styling-design-tokens`, `apple-design`, `design-system-audit` disponibles.

## Contrat de parité exacte prototype → implémentation

Le prototype `verko/1` est la **source de vérité exécutable**. Toute implémentation (web, Tauri desktop, mobile, robot, machine, embarqué si validé, plugin, export) doit pouvoir prouver, pour chaque scénario testé :

1. **Same structure** — screens / scenes / components / tokens / assets ; routes ; layouts ; breakpoints ; variants ; versions.
2. **Same state** — initial + intermediate + final ; variables ; component state ; scientific model state ; events ; errors ; permissions ; scenario params ; spacetime coordinates ; worldlines ; reference frame ; metric + constraints si module.
3. **Same interaction** — triggers + actions + transitions + timing ; order ; async ; scroll ; drag ; keyboard ; focus ; accessibility.
4. **Same output** — texte ; layout ; screenshots ; video ; animation frames ; 3D render ; numeric outputs ; charts ; reports ; BOM / SPICE / JSON / CSV si produit.
5. **Same effect** — animations ; physics ; scientific reactions ; simulation results ; alerts ; safe stop ; haptic / sound ; external effects _(simulés en test, jamais dangereux sans validation explicite)_.
6. **Same conditions** — viewport ; platform ; locale ; theme ; reduced motion ; accessibility ; network ; permissions ; data ; seed ; time ; calibration ; version.

### Tests obligatoires

- `prototype scenario replay` contre implémentation.
- `golden screenshot` + `pixel / image regression` par breakpoint / theme / locale / 3D camera.
- `video frame` comparison pour animations + timeline 4D.
- `event trace` diff : entrées → actions → événements → outputs ; ordre + timing.
- `numeric output` diff avec tolérance explicite, pas seulement visuel.
- `scientific result` diff : trajectoire ; valeurs ; invariants ; units ; error bounds.
- `spacetime` diff : worldlines ; event intervals ; causal ordering ; proper time ; reference-frame transforms ; invariant scalar outputs ; metric constraints ; replay recompute equality.
- `interaction test` clavier + souris + touch + screen reader + reduced motion.
- `accessibility`, `responsive`, `worst case`, `empty`, `loading`, `error`, `offline`, `safe stop`, `danger`, `quality`, `hygiene`.
- `deterministic seed` + fixed clock + recorded fixtures + reproducible environment.
- `round trip` `verko/1` → implementation → test → diff ; format migration + version.

**Tolérances** : déclarées par test (0 pour event order / state / text / safety, epsilon numérique pour floats, pixel threshold pour rendu, temps pour animation) ; aucune tolérance cachée. Toute divergence est **bloquante** si elle touche résultat, effet, sécurité, hygiène, qualité, accessibilité ou contrat public. Sinon elle est reportée explicitement avec cause + impact + correctif. Jamais silencieusement acceptée.

## Limites honnêtes

- **Prototype → implementation fidelity** peut exiger zéro diff sur scénarios déterministes.
- **Model → real world fidelity** n'est pas automatique : calibration, mesures, incertitude, conditions physiques, tolérances, validation réelle séparées.
- Effets réels dangereux, irréversibles, réglementés, physiques, alimentaires, chimiques, robotiques ou machine ne sont pas exécutés pour prouver un test ; validation physique contrôlée requise.
- Le rendu réaliste + les tests internes ne prouvent pas certification externe.
