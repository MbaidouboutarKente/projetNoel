# Carte de Noël animée

Une carte de Noël festive et responsive, accompagnée d'une musique AAC.

## Aperçu local

```bash
python3 -m http.server 4173
```

Ouvrir `http://localhost:4173`.

## Personnalisation

Ajoutez des paramètres à l'adresse pour personnaliser la carte :

```text
?name=Sophie&from=Marc&message=Que+la+magie+de+Noel+t'accompagne.
```

Pour choisir l'heure d'ouverture du compte à rebours :

```text
?open=2026-12-25T00:00:00
```

Pour personnaliser directement le nom de l'ami :

```text
?name=Sophie
```

Pour choisir le style du message :

```text
?tone=deep
```

Styles disponibles : `elegant`, `warm`, `deep`, `funny`, `family`, `romantic`, `solemn`.

## GitHub Pages

1. Publiez ce dossier sur GitHub.
2. Dans **Settings > Pages**, choisissez **Deploy from a branch**.
3. Sélectionnez la branche `main` et le dossier `/ (root)`.
4. Ouvrez l'adresse GitHub Pages affichée par GitHub.
