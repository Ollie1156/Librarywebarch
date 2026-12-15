## Ubiquitous language (additions)

| Term | Definition |
|---|---|
| **User** | A person with an account, identified by a unique username and email. |
| **Catalog** | All books known by the application, shared by every user. |
| **Library entry** | A book in a user's personal library, with that user's reading status, rating and dates. A user has at most one entry per book. |
| **Rating** | A user's score for a book, an integer from 1 to 5. Optional. |
| **Comment** | A public text written by a user about a book. A user can post several comments. |
| **Profile** | A user's page showing their statistics: books read, books by genre, comments posted, average rating. |

## Les pages de l'application (frontend)

| Page | Contenu |
|---|---|
| **Login / Register** | Connexion et création de compte |
| **Catalog** | Tableau ag-grid de tous les livres, ajout d'un livre, bouton « Add to my library » |
| **My Library** | Tableau ag-grid de mes livres, avec le statut et la note modifiables directement dans le tableau |
| **Book detail** | Infos du livre, note moyenne et commentaires |
| **Profile** | Graphiques Highcharts : livres lus par genre, répartition par statut, nombre de commentaires, note moyenne |