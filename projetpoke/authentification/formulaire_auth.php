<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Authentification</title>
    <meta name="author" content="Théo OGER, Benoit DUFOUR">
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Authentification sur Pokésite</h1>
        <form method="POST" action="../authentification/authentification.php" name="annuaire" enctype="application/x-www-form-urlencoded">
            <div class="form-group">
                <label for="pseudo">Votre pseudo :</label>
                <input type="text" name="pseudo" id="pseudo" required>
            </div>
            <div class="form-group">
                <label for="motdepasse">Votre mot de passe :</label>
                <input type="password" name="motdepasse" id="motdepasse" required>
            </div>
            <div class="form-actions">
                <input type="submit" value="S'inscrire">
            </div>
        </form>
    </div>
</body>
</html>
