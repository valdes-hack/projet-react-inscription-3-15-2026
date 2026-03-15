📋 Cahier des Charges : Système d'Authentification Full-Stack
Frontend : React (Hooks, Framer Motion, Zod)
Backend : PHP (API REST)
Base de données : MySQL
1. Objectifs du Projet
Créer une plateforme d'authentification moderne où l'utilisateur ne ressent aucune latence, avec une validation ultra-visuelle en temps réel et une sécurité robuste côté serveur.
2. Pile Technique (Tech Stack)
Frontend (L'Interface)
React.js (Vite) : Utilisation intensive des hooks (useState, useEffect, useContext).
Validation : React Hook Form + Zod (pour le typage et la validation temps réel).
Animations : Framer Motion (transitions entre pages, états des boutons).
Design : Tailwind CSS + Lucide React (icônes).
Communication : Axios pour envoyer les données au PHP.
Backend (Le Cerveau)
PHP 8+ : Architecture en mode API (retourne du JSON).
Sécurité : password_hash() (Bcrypt) pour les mots de passe.
Authentification : JWT (JSON Web Token) pour maintenir la connexion sans cookies de session classiques.
OAuth : Intégration de bibliothèques (ex: Google API Client) pour le Social Login.
Base de Données (Le Stockage)
MySQL : Table users optimisée (indexation sur l'email).
3. Spécifications Fonctionnelles (Le "Wow" Factor)
A. Formulaires Intelligents
Validation instantanée : Dès que l'utilisateur tape, Zod vérifie le format. La bordure du champ passe au vert (valide) ou rouge (erreur) avec un message animé.
Force du mot de passe : Une barre de progression qui change dynamiquement :
Rouge : Trop court / Simple.
Orange : Lettres + Chiffres.
Vert : Lettres + Chiffres + Caractères spéciaux.
Toggle Password : Icône "œil" animée pour masquer/afficher.
B. Expérience Utilisateur (UX) "Invisible"
Bouton "Smart" : Au clic sur "Se connecter", le texte disparaît, le bouton rétrécit légèrement et affiche un spinner. Si erreur, le bouton secoue (effet "shake").
Transitions fluides : Changement entre "Connexion" et "Inscription" via un glissement fluide avec Framer Motion.
Skeleton Screens : Pendant que PHP vérifie le token JWT au chargement de la page, afficher des formes grises animées à la place du contenu.
Social Login : Boutons Google/GitHub qui créent automatiquement un compte en base de données s'il n'existe pas.
4. Architecture de la Base de Données (MySQL)
Table : users
id : INT AUTO_INCREMENT (Primary Key)
username : VARCHAR(50)
email : VARCHAR(100) UNIQUE
password : VARCHAR(255) (Hashé)
social_id : VARCHAR(255) (Pour Google/GitHub)
avatar : VARCHAR(255)
created_at : TIMESTAMP
5. Sécurité Backend (PHP)
CORS : Configuration pour n'autoriser que ton domaine React.
Prepared Statements : Utilisation de PDO pour bloquer les injections SQL.
JWT : Envoi d'un token crypté au frontend après connexion. Le frontend stockera ce token pour accéder aux pages protégées.
6. Roadmap de Développement
Phase 1 : Setup & Backend (PHP/MySQL)
Création de la base de données.
Script PHP register.php (Validation email, hashage mot de passe).
Script PHP login.php (Vérification et génération du Token JWT).
Phase 2 : Frontend de base (React + useState)
Installation de React et Tailwind.
Création des formulaires avec useState pour capturer les saisies.
Phase 3 : La "Révolution" Visuelle (Validation & Animations)
Intégration de Zod pour les messages d'erreur en direct.
Ajout de la barre de force du mot de passe.
Animations de transition avec Framer Motion.
Phase 4 : Authentification Sociale & Finalisation
Mise en place du bouton Google Login (Frontend + Backend).
Gestion des Skeleton Screens pour le chargement.
Nettoyage du code (Refactoring avec des Custom Hooks).
