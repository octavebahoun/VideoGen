# 🎥 VideoGen Renderer

Le moteur de rendu Remotion pour l'application **VideoGen**. Ce service expose une API Express permettant de générer et de prévisualiser dynamiquement des compositions vidéo basées sur des objets JSON envoyés par le frontend.

## 🚀 Démarrage

### En développement

```bash
npm run dev
```

Ceci lance le serveur Express sur le port **3001** utilisant `tsx`.

### Remotion Studio

```bash
npm run studio
```

Ceci ouvre l'interface de prévisualisation native de Remotion, permettant de voir et de déboguer toutes les compositions et animations.

## 📡 API

Le serveur expose principalement :

- **`POST /render`** : Lance le rendu d'une vidéo complète (envoie une requête vers Remotion pour produire un fichier .mp4).
- **`GET /compositions`** : Liste les compositions disponibles.

## 📁 Structure

- `src/Root.tsx` : Point d'entrée des compositions Remotion.
- `src/slides/` : Code source React pour chaque type de diapositive.
- `src/server/` : Le code du serveur Express.
- `src/design.ts` : Constantes partagées (couleurs, polices, effets) pour garantir une uniformité visuelle.

## ⚙️ Configuration

Assurez-vous d'avoir un fichier `.env` configuré pour pointer vers les assets externes (comme le service TTS).
