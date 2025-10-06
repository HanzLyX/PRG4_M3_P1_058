document.addEventListener('DOMContentLoaded', () =>{
    const form = document.getElementById('myForm');
    const message = document.getElementById('message');

    form.addEventListener ('submit', (event) => {
        event.preventDefault();

        const userInput = document.getElementById('userInput').value;
        if (userInput.trim()){
            message.textContent = `Terima kasih, ${userInput}! Formulir telah dikirim.`
        }
        else{
            message.textContent = `Silahkan Masukkan Nama Anda.`
        }
    });
});