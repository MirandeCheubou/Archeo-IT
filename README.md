# Archéo Passion

Site web d'une association fictive dédiée à l'archéologie française. Projet réalisé dans le cadre de ma formation BTS SIO option SLAM.

---

## Présentation

Le site permet de consulter des actualités archéologiques, de s'inscrire pour accéder au contenu complet et de contacter l'association. Un espace d'administration permet de gérer les données.

L'accès aux articles est restreint : les visiteurs non connectés voient uniquement 3 actualités, les membres inscrits ont accès à tout le contenu.

---

## Fonctionnalités

- Inscription avec génération automatique de mot de passe via un script Python
- Authentification sécurisée (hachage `password_hash`, sessions PHP)
- Actualités dynamiques stockées en base de données
- Formulaire de contact enregistré en BDD
- Panneau d'administration : consultation et suppression des entrées (contacts, inscriptions, actualités)
- Mode jour / nuit avec mémorisation de la préférence
- Design responsive (mobile, tablette, desktop)

---

## Stack technique

- **Backend** : PHP 8, MySQL, PDO
- **Frontend** : HTML5, CSS3, JavaScript, Bootstrap 5
- **Outils** : Python (génération MDP), Git, Laragon, VS Code

---

## Structure du projet

```
├── php/
│   ├── index.php          # Page d'accueil — actualités dynamiques
│   ├── activites.php      # Articles et activités de l'association
│   ├── apropos.php        # Présentation de l'association
│   ├── contact.php        # Formulaire de contact
│   ├── connexion.php      # Authentification
│   ├── inscription.php    # Création de compte
│   ├── administration.php # Panneau admin
│   ├── header.php         # En-tête commun
│   ├── footer.php         # Pied de page commun
│   └── db.php             # Connexion base de données
├── css/
│   ├── style.css
│   └── style-responsive.css
├── java/
│   └── script.js
└── images/
```
---

## Base de données

3 tables principales :

| Table | Description |
|---|---|
| `inscription` | Comptes utilisateurs (nom, email, mot de passe hashé) |
| `formulaire` | Messages envoyés via le formulaire de contact |
| `actualités` | Articles affichés sur la page d'accueil |

---

## Auteure

**Mirande Cheubou** — Étudiante BTS SIO SLAM  
[GitHub](https://github.com/MirandeCheubou) · [LinkedIn](https://www.linkedin.com/in/mirande-cheubou-1bb406363/)
