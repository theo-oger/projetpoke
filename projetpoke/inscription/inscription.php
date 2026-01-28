<?php

$nom=$_POST["nom"];
$prenom=$_POST["prenom"];
$pseudo=$_POST["pseudo"];
$datenaiss=$_POST["datenaiss"];
$motdepasse=$_POST["motdepasse"];
$choixpoke=$_POST["choixpoke"];



if( empty($nom) || empty($prenom) || empty($pseudo) || empty($datenaiss) || empty($motdepasse) || empty($choixpoke) )  
{
	$message_erreur="ATTENTION : Un champ n'a pas été rempli correctement, veuillez vérifier";
	exit(); 

	
}
else 
{
	include 'fonctions_inscription.php'; 
	echo 'oui non';
	$nb_lignes=insert_utilisateur($nom,$prenom,$pseudo,$datenaiss,$motdepasse,$choixpoke); 

	header("Location:../authentification/formulaire_auth.php?nb=$nb_lignes"); 
	
	
} 
?>