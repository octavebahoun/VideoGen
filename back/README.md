# 🎙️ VideoGen Back - Service Synthèse Vocale (TTS)

Ce micro-service **Flask** gère la génération des fichiers audio qui accompagnent les vidéos. Il traite les textes issus des diapositives pour les transformer en voix synthétique.

## 🚀 Démarrage

Le service est automatiquement lancé par le script principal `./start.sh` à la racine du projet.

Pour le lancer manuellement :

1. Créez un environnement virtuel Python : `python3 -m venv venv`
2. Installez les dépendances : `./venv/bin/pip install -r requirements.txt`
3. Lancez le serveur Flask (port **5000**) : `./venv/bin/python3 app.py`

## 📡 API

Le service expose :

- **`POST /process`** : Accepte un texte et retourne un lien vers un fichier audio généré (.mp3).

## 📁 Structure

- `app.py` : Point d'entrée de l'application Flask et logique d'API.
- `requirements.txt` : Liste des packages Python nécessaires.
- `venv/` : Environnement virtuel Python local.
