document.addEventListener("keydown" , function(event){
	let key = ['z'];
	
	if(event.ctrlKey && event.key.toLowerCase()==key[0]){
		document.getElementById("menu-toggle").click();
	}
	
});