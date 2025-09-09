 function valor(){

    var usuario = document.getElementById("usuario").value;
    var senha= document.getElementById("senha").value;

    if(usuario == "Eduardo" && senha == 1234) window.location.href = "home.html";
    else alert("Usuario ou senha icorretos.")

 }
 