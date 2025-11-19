document.addEventListener('DOMContentLoaded', () => {
    
    let totalRolls = 0; 
    const rollButtons = document.querySelectorAll('.roll-btn');
    const diceElement = document.getElementById('dice');
    const resultText = document.getElementById('result-text');
    const rollCounterElement = document.getElementById('roll-counter');

    // NOVO: Apenas o elemento de áudio do dado
    const diceRollSound = document.getElementById('diceRollSound');

    const updateRollCounter = () => {
        rollCounterElement.textContent = `Total de Rolagens: ${totalRolls}`;
    };

    updateRollCounter(); 

    const rollDice = (sides) => {
        
        // Toca o som de rolagem do dado
        diceRollSound.currentTime = 0; // Reinicia o som
        diceRollSound.volume = 0.8; // Ajuste o volume (0.0 a 1.0)
        // Adiciona .catch() para evitar erros no console caso o navegador bloqueie
        diceRollSound.play().catch(e => console.log("Som de dado não pôde ser iniciado. Clique em um dado para permitir o áudio.")); 
        
        diceElement.textContent = '?';
        resultText.textContent = `Rolando D${sides}...`;
        diceElement.classList.add('rolling'); 

        setTimeout(() => {
            diceElement.classList.remove('rolling');

            const result = Math.floor(Math.random() * sides) + 1;

            diceElement.textContent = result;
            resultText.textContent = `Resultado do D${sides}: ${result}`;
            
            totalRolls++;
            updateRollCounter(); 

            diceElement.style.transition = 'transform 0.1s ease-in-out';
            diceElement.style.transform = 'scale(1.2)';
            setTimeout(() => {
                diceElement.style.transform = 'scale(1)';
            }, 100);

        }, 1500); 
    };

    rollButtons.forEach(button => {
        button.addEventListener('click', () => {
            const sides = parseInt(button.getAttribute('data-sides'));
            rollDice(sides);
        });
    });
});