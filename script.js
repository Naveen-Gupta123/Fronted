let data = [50, 20, 40, 10, 30];
const container = document.getElementById('array-container');

function render(activeIndices = []) {
    container.innerHTML = '';
    data.forEach((val, i) => {
        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.style.height = `${val * 2}px`;
        bar.innerText = val;
        if (activeIndices.includes(i)) bar.style.backgroundColor = '#ff4757';
        container.appendChild(bar);
    });
}

async function startSort() {
    for (let i = 0; i < data.length; i++) {
        for (let j = 0; j < data.length - i - 1; j++) {
            render([j, j + 1]);
            await new Promise(r => setTimeout(r, 600));
            if (data[j] > data[j + 1]) {
                [data[j], data[j + 1]] = [data[j + 1], data[j]];
                render([j, j + 1]);
            }
        }
    }
    document.getElementById('status').innerText = "Sorting Complete!";
    render();
}

function resetArray() {
    data = [50, 20, 40, 10, 30];
    document.getElementById('status').innerText = "Array Reset.";
    render();
}

render();