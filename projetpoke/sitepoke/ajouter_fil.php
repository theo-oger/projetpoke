<?php
session_start();
require_once('../connexionbasedonne/param_connexion.php');

if (!isset($_SESSION['id_utilisateur'])) {
    die("Veuillez vous connecter pour créer un fil.");
}

$titre = mysqli_real_escape_string($lien_base, $_POST['titre_fil']);
$id_utilisateur = $_SESSION['id_utilisateur'];

$sql = "INSERT INTO fil (titre_fil, id_utilisateur) VALUES ('$titre', $id_utilisateur)";
mysqli_query($lien_base, $sql);

header('Location: poke.php');
exit;
