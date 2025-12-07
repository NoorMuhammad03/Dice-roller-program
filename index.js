function rollDice(){
    const numofDice = document.getElementById("numofDice").value;
    const diceResult = document.getElementById("diceResult");
    const diceImages = document.getElementById("diceImages");

    const images = [];
    const values = [];

    for(let i=0;i<numofDice;i++){
        const value = Math.floor(Math.random() * 6) + 1;
        values.push(value);
        images.push('images/' + value + '.png');
        
    }
    console.log(values);

     diceResult.textContent = 'Rolls: ' + values.join(', ');
     diceImages.innerHTML = images.map(src => `<img src="${src}" alt="dice" />`).join('');
} 