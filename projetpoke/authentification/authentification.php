<?php
session_start(); 
include '../connexionbasedonne/param_connexion.php'; 


if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $pseudo = $_POST['pseudo']; 
    $motdepasse = $_POST['motdepasse']; 

    if (empty($pseudo) || empty($motdepasse)) {
        echo "Pseudo ou mot de passe manquant.";
        exit();
    }

    
    $requete = "SELECT * FROM utilisateur WHERE pseudo_utilisateur = '$pseudo' AND mdp_utilisateur = '$motdepasse'";

    $resultat = mysqli_query($lien_base, $requete);

    if ($resultat && mysqli_num_rows($resultat) > 0) {
        $utilisateur = mysqli_fetch_assoc($resultat);

       
        if ($motdepasse === $utilisateur['mdp_utilisateur']) {
            $_SESSION['id'] = $utilisateur['id_utilisateur']; // 
            $_SESSION['pseudo'] = $utilisateur['pseudo_utilisateur'];
            $_SESSION['prenom'] = $utilisateur['prenom_utilisateur'];
            $_SESSION['nom'] = $utilisateur['nom_utilisateur'];
            $_SESSION['choixpoke'] = $utilisateur['nom_poke_utilisateur'];
            $_SESSION['datenaiss'] = $utilisateur['date_naiss_utilisateur'];
            $_SESSION['motdepasse'] = $utilisateur['mdp_utilisateur'];
            

            header('Location: ../sitepoke/poke.php');
            exit();
        } else {
            echo "Mot de passe incorrect.";
        }
    } else {
        echo "Pseudo introuvable.";
    }

    mysqli_close($lien_base);
}
?>
