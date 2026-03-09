function toggleChat(){

  let chat = document.getElementById("chat-window");
  let message = document.getElementById("chat-message");

  if(chat.style.display === "none" || chat.style.display === ""){
      chat.style.display = "block";
      message.style.display = "none";
  }
  else{
      chat.style.display = "none";
  }

}
