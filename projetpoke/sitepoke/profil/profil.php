<?php
session_start();

include '../../connexionbasedonne/param_connexion.php';

if (!isset($_SESSION['pseudo'])) {
    echo "Accès refusé.";
    exit;
}
?>

<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <link href="profil.css" rel="stylesheet" type="text/css" />
    <title>Profil</title>
</head>
<body>
<header class="navbar">
    <img src="logo.png" alt="Logo Pokémon" class="logo">
    <a href="../poke.php" class="profile-btn">Accueil</a>
</header>
<h1>Votre Profil</h1>

<p>Pseudo : <?= $_SESSION['pseudo'] ?></p>
<form action="modifier_profil.php" method="POST">
    <input type="text" name="new_pseudo" placeholder="Nouveau pseudo">
    <button type="submit" name="action" value="pseudo">Changer le pseudo</button>
</form>

<p>Mot de passe : <?= $_SESSION['motdepasse'] ?></p>
<form action="modifier_profil.php" method="POST">
    <input type="text" name="new_password" placeholder="Nouveau mot de passe">
    <button type="submit" name="action" value="motdepasse">Changer le mot de passe</button>
</form>

<p>Pokémon : <?= $_SESSION['choixpoke'] ?></p>
<p>Nom : <?= $_SESSION['nom'] ?></p>
<p>Prénom : <?= $_SESSION['prenom'] ?></p>
<p>Date de Naissance : <?= $_SESSION['datenaiss'] ?></p>

</body>
</html>