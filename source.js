console.log("OK");

function createGrids(n) {
    let mainContainer = document.querySelector(".mainContainer");
    mainContainer.textContent = "";

    const gridSize = `${100 / n}%`;

    for(let i = 0; i < n * n; i++) {
        const grid = document.createElement("div");
        grid.classList.add("grid-cell");

        //dynamic width and height of each individual grid
        grid.style.flex = `0 0 ${gridSize}`;
        grid.style.height = gridSize;

        //hover effect
        grid.addEventListener("mouseover", () => {
            grid.style.backgroundColor = getRandomColor();
        })

        //each grid appended to the main div
        mainContainer.appendChild(grid);
    }
}


function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    return `rgb(${r}, ${g}, ${b})`;
}

const resizeBtn = document.querySelector(".resizeBtn");
resizeBtn.addEventListener("click", () =>{
    const input = prompt("Enter a number between 1 -50");
    if(input === null) return; //cancelled by user

    const newGridSize = Number(input);
    if(Number.isInteger(newGridSize) && newGridSize > 0 && newGridSize <= 50) {
        createGrids(newGridSize);
    } else {
        alert("Enter a whole number from 1 and 50!");
    }
});

const resetBtn = document.querySelector(".resetBtn");
resetBtn.addEventListener("click", () => {
    const cell = document.querySelectorAll(".grid-cell");
    cell.forEach((item) => {
        item.style.backgroundColor = "";
    });
});

createGrids(16);