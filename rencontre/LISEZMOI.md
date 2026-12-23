# Nour — Module « Thèmes » — maquette du thème « La rencontre »

Maquette cliquable (brique M5 : maquette avant développement). Données fictives, aucun compte, rien n'est envoyé en ligne.

## Ouvrir la maquette
Ouvrir `index.html` dans un navigateur (Chrome ou Safari), ou utiliser le lien de la maquette en ligne.
Si les images ne s'affichent pas en ouvrant le fichier directement, ouvrir la version en ligne.

## Les 5 écrans
1. **La scène** : Salma et Adam se rencontrent (10 répliques). Chaque mot s'allume quand il est prononcé, avec son icône, sa prononciation et sa traduction.
2. **Les mots clés** : 6 cartes à écouter et à retourner.
3. **Écouter et répéter** : l'élève écoute, se répète et se réécoute. Si le prof a enregistré le modèle, l'outil compare les deux voix sur l'appareil et donne un score indicatif.
4. **L'exercice** : l'élève joue Adam et choisit la bonne réponse à Salma (4 questions, avec un indice en cas d'erreur).
5. **Le bilan** : étoiles, statistiques, expressions acquises ou à revoir.

## Les fichiers
| Fichier | Rôle |
|---|---|
| `index.html` | Structure des 5 écrans |
| `style.css` | Mise en page (ordinateur et téléphone) |
| `data.js` | **Tout le contenu du thème** (dialogue, mots, exercice). Pour un nouveau thème, on copie ce fichier et on change les textes. |
| `app.js` | Fonctionnement des écrans |
| `compare.js` | Comparaison locale de deux voix (aucun envoi en ligne) |
| `assets/` | Personnages (6 poses chacun) et décor du parc, allégés pour le web |

Les images d'origine sont dans les dossiers `Salma-Poses` et `Adam-Park`.

## Limites de la maquette
- La voix est provisoire (celle du navigateur). Le prof peut enregistrer son modèle écran 3, mais il reste sur l'appareil.
- Le score de prononciation est indicatif : la validation finale revient au prof.
- Rien n'est sauvegardé : recharger la page remet tout à zéro, sauf les voix du prof enregistrées sur l'appareil.
