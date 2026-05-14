function scrollToCards(){
    document.getElementById('cards').scrollIntoView({
        behavior:'smooth'
    });
}

function openModal(name, message){
    document.getElementById('modal').style.display='flex';
    document.getElementById('modalName').innerText=name;
    document.getElementById('modalMessage').innerText=message;
}

function closeModal(){
    document.getElementById('modal').style.display='none';
}

window.onclick=function(e){
    const modal=document.getElementById('modal');
    if(e.target===modal){
        closeModal();
    }
}
