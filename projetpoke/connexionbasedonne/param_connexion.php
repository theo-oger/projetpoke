<?php
   $monserveur = "localhost";	
   $monlogin = "root";	
   $monpass = "";		
   $mabase="projetpoke";	

	date_default_timezone_set('Europe/Paris');
	$lien_base= mysqli_connect($monserveur,$monlogin,$monpass,$mabase) ;
	mysqli_set_charset ( $lien_base ,  'utf8' );
?>