function addCoordinatesToBoard() {
    let board = document.querySelector('.board');
    
    if (board) {
        // Удаляем старые координаты, чтобы избежать дублирования
        board.querySelectorAll('.coord').forEach(coord => coord.remove());

        // Определяем размеры доски
        let boardRect = board.getBoundingClientRect();
        let boardSize = boardRect.width; // Предполагаем, что доска квадратная
        let squareSize = boardSize / 8;  // Размер одной клетки

        // Координаты (буквы для вертикали и цифры для горизонтали)
        const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
        const ranks = [8, 7, 6, 5, 4, 3, 2, 1];

        // Проверяем, перевернута ли доска
        const isFlipped = board.classList.contains('flipped');

        // Если доска перевернута, инвертируем координаты
        const flippedFiles = [...files].reverse();
        const flippedRanks = [...ranks].reverse();

        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                // Выбираем правильный порядок в зависимости от перевернутости доски
                let file = isFlipped ? flippedFiles[col] : files[col];
                let rank = isFlipped ? flippedRanks[row] : ranks[row];
                
                let coord = document.createElement('div');
                coord.className = 'coord';  // Добавляем класс, чтобы предотвратить повторную вставку
                coord.style.position = 'absolute';
                coord.style.color = 'rgba(255, 255, 255, 0.7)';
                coord.style.fontSize = '10px';
                coord.style.top = `${row * squareSize + 5}px`;
                coord.style.left = `${col * squareSize + 5}px`;
                coord.innerText = `${file}${rank}`;
                
                board.appendChild(coord);
            }
        }
    }
}

function observeBoardChanges() {
    const targetNode = document.body;
    const config = { childList: true, subtree: true };

    const callback = function(mutationsList, observer) {
        for (let mutation of mutationsList) {
            if (mutation.type === 'childList') {
                let board = document.querySelector('.board');
                if (board) {
                    // Отключаем наблюдатель, чтобы избежать бесконечной рекурсии
                    observer.disconnect();
                    addCoordinatesToBoard();
                    // Снова включаем наблюдатель
                    observer.observe(targetNode, config);
                }
            }
        }
    };

    const observer = new MutationObserver(callback);
    observer.observe(targetNode, config);
}

// Запускаем наблюдатель при загрузке страницы
window.onload = observeBoardChanges;
