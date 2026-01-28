<?php


function insert_utilisateur($nom,$prenom,$pseudo,$datenaiss,$motdepasse,$choixpoke)
{
	include '../connexionbasedonne/param_connexion.php';

	
	$requete= "INSERT INTO utilisateur (nom_utilisateur,prenom_utilisateur,pseudo_utilisateur,date_naiss_utilisateur,mdp_utilisateur,nom_poke_utilisateur) VALUES ('$nom','$prenom','$pseudo','$datenaiss','$motdepasse','$choixpoke');";
	
	$reponse_serveur=mysqli_query($lien_base, "$requete");
	
	if($reponse_serveur == false) 
	{	
		$message_erreur="Impossible d'executer la requete: $requete " . mysqli_error($lien_base);
		echo $message_erreur;
		die(); 
	}
	else 
	{
		$nb_lignes=mysqli_affected_rows($lien_base);

	}

	return $nb_lignes ; 

 } 
   ?>