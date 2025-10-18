
        const diceContainer = document.getElementById('diceContainer');
        const rollBtn = document.getElementById('rollBtn');
        const numDiceInput = document.getElementById('numDice');
        const totalDisplay = document.getElementById('total');
        const historyList = document.getElementById('historyList');
        const subtitle = document.querySelector('.subtitle');
        
        let history = [];

        function createDice(number) {
            const dice = document.createElement('div');
            dice.className = 'dice';
            dice.setAttribute('data-num', number);
            
            for (let i = 0; i < 9; i++) {
                const dot = document.createElement('div');
                dot.className = 'dot';
                dice.appendChild(dot);
            }
            
            return dice;
        }

        function rollDice() {
            const numDice = parseInt(numDiceInput.value);
            
            if (numDice < 1 || numDice > 6) {
                alert('Please enter a number between 1 and 6');
                return;
            }

            subtitle.textContent = `# of dice: ${numDice}`;
            diceContainer.innerHTML = '';
            
            const values = [];
            let total = 0;

            // Add rolling animation
            for (let i = 0; i < numDice; i++) {
                const tempDice = createDice(1);
                tempDice.classList.add('rolling');
                diceContainer.appendChild(tempDice);
            }

            // After animation, show actual values
            setTimeout(() => {
                diceContainer.innerHTML = '';
                
                for (let i = 0; i < numDice; i++) {
                    const value = Math.floor(Math.random() * 6) + 1;
                    values.push(value);
                    total += value;
                    
                    const dice = createDice(value);
                    diceContainer.appendChild(dice);
                }

                totalDisplay.textContent = total;
                
                // Add to history
                const historyItem = `${values.join(', ')} = ${total}`;
                history.unshift(historyItem);
                if (history.length > 10) history.pop();
                
                updateHistory();
            }, 500);
        }

        function updateHistory() {
            historyList.innerHTML = history
                .map(item => `<div class="history-item">🎲 ${item}</div>`)
                .join('');
        }

        rollBtn.addEventListener('click', rollDice);
        
        numDiceInput.addEventListener('change', () => {
            const numDice = parseInt(numDiceInput.value);
            subtitle.textContent = `# of dice: ${numDice}`;
        });

        // Initialize with 3 dice
        rollDice();
    