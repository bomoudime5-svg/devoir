FROM	 Choisit l'image de départ avec Node.js.
WORKDIR	 Définit le dossier de travail dans le conteneur.
COPY	 Copie les fichiers du projet.
RUN      Exécute une commande pendant la construction.
EXPOSE	Indique le port utilisé par l'application.
CMD	    Définit la commande de démarrage.


5173:5173 signifie :
 Premier 5173 : port de ton ordinateur.
 Deuxième 5173 : port à l'intérieur du conteneur.