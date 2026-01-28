<?php
session_start();
include('../../connexionbasedonne/param_connexion.php');

if (!isset($_SESSION['id'])) {
    header("Location: profil.php");
    exit;
}

$id = $_SESSION['id']; 

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    if (isset($_POST['new_pseudo']) && !empty($_POST['new_pseudo'])) {
        $newPseudo = $_POST['new_pseudo']; 
        
        $sql = "UPDATE utilisateur SET pseudo_utilisateur = '$newPseudo' WHERE id_utilisateur = $id";
        if (mysqli_query($lien_base, $sql)) {
            $_SESSION['pseudo'] = $newPseudo;
        }
    }

    if (isset($_POST['new_password']) && !empty($_POST['new_password'])) {
        $newPass = $_POST['new_password'];
        
        $sql = "UPDATE utilisateur SET mdp_utilisateur = '$newPass' WHERE id_utilisateur = $id";
        if (mysqli_query($lien_base, $sql)) {
            $_SESSION['motdepasse'] = $newPass;
        }
    }
    header("Location: profil.php");
    exit;
}
