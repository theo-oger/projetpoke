
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Barre Pokémon</title>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <header class="navbar">
    <img src="logo.png" alt="Logo Pokémon" class="logo">
    <a href="profil/profil.php" class="profile-btn">Profil</a>
  </header>

  <main class="container">
    <form autocomplete="off" class="search-form">
      <input type="text" class="form-control" id="input" placeholder="Rechercher un personnage" />
      <ul class="list list-group"></ul>
    </form>
  </main>

  <script src="poke.js"></script>



<?php
session_start();
require_once('../connexionbasedonne/param_connexion.php');
?>

<link rel="stylesheet" href="style_discussion.css">

<section id="discussion">
    <h2>Fils de discussion</h2>

    <form action="ajouter_fil.php" method="post" class="form-fil">
        <input type="text" name="titre_fil" placeholder="Titre du fil" required>
        <input type="submit" value="Créer un fil">
    </form>

    <?php
    $sql_fils = "SELECT f.id_fil, f.titre_fil, u.pseudo_utilisateur 
                 FROM fil f 
                 JOIN utilisateur u ON f.id_utilisateur = u.id_utilisateur 
                 ORDER BY f.id_fil DESC";
    $result_fils = mysqli_query($lien_base, $sql_fils);

    while($fil = mysqli_fetch_assoc($result_fils)):
    ?>
        <div class="fil">
            <h3><?= htmlspecialchars($fil['titre_fil']) ?></h3>
            <p class="auteur">Créé par : <?= htmlspecialchars($fil['pseudo_utilisateur']) ?></p>

            <?php
            $id_fil = $fil['id_fil'];
            $sql_messages = "SELECT m.contenu_message, u.pseudo_utilisateur 
                             FROM message m 
                             JOIN utilisateur u ON m.id_utilisateur = u.id_utilisateur
                             JOIN repondre_fil rf ON m.id_message = rf.id_message
                             WHERE rf.id_fil = $id_fil
                             ORDER BY m.date_message ASC";
            $result_messages = mysqli_query($lien_base, $sql_messages);
            ?>
            <div class="reponses">
                <?php while($msg = mysqli_fetch_assoc($result_messages)): ?>
                    <div class="message">
                        <span class="pseudo"><?= htmlspecialchars($msg['pseudo_utilisateur']) ?></span>
                        : <?= htmlspecialchars($msg['contenu_message']) ?>
                    </div>
                <?php endwhile; ?>
            </div>

            <form class="form-reponse" action="ajouter_message.php" method="post">
                <input type="hidden" name="id_fil" value="<?= $id_fil ?>">
                <textarea name="contenu_message" placeholder="Votre réponse" required></textarea>
                <input type="submit" value="Répondre">
            </form>
        </div>
    <?php endwhile; ?>
</section>
