<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Inscription</title>
    <meta name="author" content="Théo OGER, Benoit DUFOUR">
    <link rel="stylesheet" href="style_op.css">
</head>
<body>
<div class="container">
    <img src="https://upload.wikimedia.org/wikipedia/commons/9/98/International_Pokémon_logo.svg" alt="Pokémon" class="logo">

    <h1>Inscription à Pokésite</h1>
    <p class="subtext">Par Théo OGER & Benoit DUFOUR – Rejoins l’univers Pokémon !</p>

    <form method="POST" action="inscription.php" onsubmit="return verifierFormulaire();">
        <div class="form-group">
            <label for="nom">Nom :</label>
            <input type="text" name="nom" id="nom" required>
        </div>
        <div class="form-group">
            <label for="prenom">Prénom :</label>
            <input type="text" name="prenom" id="prenom" required>
        </div>
        <div class="form-group">
            <label for="pseudo">Pseudo :</label>
            <input type="text" name="pseudo" id="pseudo" required>
        </div>
        <div class="form-group">
            <label for="datenaiss">Date de naissance :</label>
            <input type="date" name="datenaiss" id="datenaiss" required>
        </div>
        <div class="form-group">
            <label for="motdepasse">Mot de passe :</label>
            <input type="password" name="motdepasse" id="motdepasse" required>
        </div>
        <div class="form-group">
            <label for="motdepasse2">Confirmation du mot de passe :</label>
            <input type="password" id="motdepasse2" required>
        </div>
        <div class="form-group">
            <label for="choixpoke">Choisis ton Pokémon de départ :</label>
            <select name="choixpoke" id="choixpoke">
                <option value="Bulbizarre">Bulbizarre</option>
                <option value="Salameche">Salamèche</option>
                <option value="Carapuce">Carapuce</option>
            </select>
        </div>

        <div class="form-actions">
            <input type="submit" value="S'inscrire">
        </div>
    </form>
</div>
<script>
function verifierFormulaire() {
    const mdp1 = document.getElementById('motdepasse').value;
    const mdp2 = document.getElementById('motdepasse2').value;
    const dateNaiss = document.getElementById('datenaiss').value;

    if (mdp1 !== mdp2) {
        alert("⚠️ Les mots de passe ne correspondent pas.");
        return false;
    }

    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(dateNaiss)) {
        alert("⚠️ La date de naissance doit être au format AAAA-MM-JJ.");
        return false;
    }

    alert("✅ Inscription réussie !");
    return true;
}
</script>

</body>
</html>
