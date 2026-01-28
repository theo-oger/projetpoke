<?php
require_once('../connexionbasedonne/param_connexion.php');
session_start();

if (!isset($_SESSION['id_utilisateur'])) {
    die("Veuillez vous connecter.");
}

$contenu = mysqli_real_escape_string($lien_base, $_POST['contenu_message']);
$id_utilisateur = $_SESSION['id_utilisateur'];
$id_fil = (int)$_POST['id_fil'];

$date = date('Y-m-d');
$sql_message = "INSERT INTO message (id_utilisateur, date_message, contenu_message, nb_like, nb_dislike, id_utilisateur_1) 
                VALUES ($id_utilisateur, '$date', '$contenu', 0, 0, $id_utilisateur)";
mysqli_query($lien_base, $sql_message);

$id_message = mysqli_insert_id($lien_base);
$sql_repondre = "INSERT INTO repondre_fil (id_message, id_fil) VALUES ($id_message, $id_fil)";
mysqli_query($lien_base, $sql_repondre);

header("Location: poke.php");
exit;
