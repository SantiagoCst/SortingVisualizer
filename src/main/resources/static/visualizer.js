const API_URL = "/api/sort";

const arrayInput = document.getElementById("arrayInput");
const randomSizeInput = document.getElementById("randomSizeInput");
const randomButton = document.getElementById("randomButton");
const algorithmOneSelect = document.getElementById("algorithmOneSelect");
const algorithmTwoSelect = document.getElementById("algorithmTwoSelect");
const speedInput = document.getElementById("speedInput");
const playButton = document.getElementById("playButton");
const resumeButton = document.getElementById("resumeButton");
const resetButton = document.getElementById("resetButton");

const panelTwo = document.getElementById("panelTwo");

const algorithmNames = {
    bubble: "Bubble Sort",
    selection: "Selection Sort",
    insertion: "Insertion Sort",
    merge: "Merge Sort",
    quick: "Quick Sort"
};

const panels = {
    one: {
        title: document.getElementById("panelOneTitle"),
        bars: document.getElementById("barsOne"),
        comparisons: document.getElementById("comparisonsOne"),
        time: document.getElementById("timeOne"),
        complexity: document.getElementById("complexityOne"),
        step: document.getElementById("stepOne"),
        totalSteps: document.getElementById("totalStepsOne"),
        intervalId: null,
        resolve: null,
        steps: null,
        currentIndex: 0,
        originalArray: null,
        algorithm: null
    },
    two: {
        title: document.getElementById("panelTwoTitle"),
        bars: document.getElementById("barsTwo"),
        comparisons: document.getElementById("comparisonsTwo"),
        time: document.getElementById("timeTwo"),
        complexity: document.getElementById("complexityTwo"),
        step: document.getElementById("stepTwo"),
        totalSteps: document.getElementById("totalStepsTwo"),
        intervalId: null,
        resolve: null,
        steps: null,
        currentIndex: 0,
        originalArray: null,
        algorithm: null
    }
};

// "idle"    -> nada corriendo, nada pausado (solo se ve Play)
// "running" -> animación en curso (solo se ve Stop)
// "paused"  -> detenido a mitad de camino (se ven Resume y Reset)
let visualizationState = "idle";

randomButton.addEventListener("click", generateRandomArray);
playButton.addEventListener("click", handlePlayButtonClick);
resumeButton.addEventListener("click", handleResumeClick);
resetButton.addEventListener("click", handleResetClick);
algorithmTwoSelect.addEventListener("change", updatePanelTwoVisibility);
randomSizeInput.addEventListener("input", () => {
    arrayInput.value = "";
});

updatePanelTwoVisibility();
setVisualizationState("idle");

function generateRandomArray() {
    const minSize = parseInt(randomSizeInput.min, 10);
    const maxSize = parseInt(randomSizeInput.max, 10);
    let size = parseInt(randomSizeInput.value, 10);

    if (isNaN(size) || size < minSize || size > maxSize) {
        alert("The size should be between " + minSize + " and " + maxSize + ". It will adjust itself automatically.");
        size = Math.min(Math.max(size || minSize, minSize), maxSize);
        randomSizeInput.value = size;
    }

    const randomArray = [];

    for (let i = 0; i < size; i++) {
        randomArray.push(Math.floor(Math.random() * 99) + 1);
    }

    arrayInput.value = randomArray.join(", ");
}

function updatePanelTwoVisibility() {
    if (algorithmTwoSelect.value === "none") {
        panelTwo.classList.add("hidden-panel");
    } else {
        panelTwo.classList.remove("hidden-panel");
    }
}

function parseArrayInput() {
    const rawValue = arrayInput.value.trim();

    if (rawValue === "") {
        return null;
    }

    const parts = rawValue.split(",");
    const numbers = [];

    for (const part of parts) {
        const number = parseInt(part.trim(), 10);

        if (isNaN(number)) {
            return null;
        }

        numbers.push(number);
    }

    return numbers;
}

async function fetchSortSteps(array, algorithm) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ array: array, algorithm: algorithm })
    });

    if (!response.ok) {
        throw new Error("Error en la petición al backend: " + response.status);
    }

    return response.json();
}

function handlePlayButtonClick() {
    if (visualizationState === "running") {
        pauseVisualization();
    } else {
        playVisualization();
    }
}

function setVisualizationState(state) {
    visualizationState = state;

    if (state === "running") {
        playButton.textContent = "■ Stop";
        playButton.classList.remove("btn-primary");
        playButton.classList.add("btn-stop");
        playButton.classList.remove("hidden-panel");
        resumeButton.classList.add("hidden-panel");
        resetButton.classList.add("hidden-panel");
    } else if (state === "paused") {
        playButton.classList.add("hidden-panel");
        resumeButton.classList.remove("hidden-panel");
        resetButton.classList.remove("hidden-panel");
    } else {
        playButton.textContent = "▶ Play";
        playButton.classList.remove("btn-stop");
        playButton.classList.add("btn-primary");
        playButton.classList.remove("hidden-panel");
        resumeButton.classList.add("hidden-panel");
        resetButton.classList.add("hidden-panel");
    }
}

async function playVisualization() {
    let array = parseArrayInput();

    if (array === null) {
        generateRandomArray();
        array = parseArrayInput();
    }

    const algorithmOne = algorithmOneSelect.value;
    const algorithmTwo = algorithmTwoSelect.value;
    const speed = parseInt(speedInput.value, 10);

    stopAllAnimations();
    resetPanelState(panels.one);
    resetPanelState(panels.two);
    setVisualizationState("running");

    try {
        const requests = [runPanel(panels.one, array, algorithmOne, speed)];

        if (algorithmTwo !== "none") {
            requests.push(runPanel(panels.two, array, algorithmTwo, speed));
        }

        const results = await Promise.all(requests);
        const wasPaused = results.some((result) => result === "paused");

        setVisualizationState(wasPaused ? "paused" : "idle");
    } catch (error) {
        alert("No se pudo conectar con el backend. Verifica que esté corriendo en " + API_URL);
        console.error(error);
        setVisualizationState("idle");
    }
}

function pauseVisualization() {
    stopAllAnimations();
}

function handleResumeClick() {
    const speed = parseInt(speedInput.value, 10);

    setVisualizationState("running");

    const requests = [];

    if (panels.one.steps !== null) {
        requests.push(resumePanel(panels.one, speed));
    }

    if (panels.two.steps !== null) {
        requests.push(resumePanel(panels.two, speed));
    }

    Promise.all(requests).then((results) => {
        const wasPaused = results.some((result) => result === "paused");
        setVisualizationState(wasPaused ? "paused" : "idle");
    });
}

function handleResetClick() {
    stopAllAnimations();
    resetPanelState(panels.one);
    resetPanelState(panels.two);
    setVisualizationState("idle");
}

function resetPanelState(panel) {
    panel.steps = null;
    panel.currentIndex = 0;
    panel.originalArray = null;
    panel.algorithm = null;
    panel.comparisons.textContent = "0";
    panel.step.textContent = "0";
    panel.totalSteps.textContent = "0";
    panel.time.textContent = "0";
    panel.complexity.textContent = "-";
    panel.bars.innerHTML = "";
}

async function runPanel(panel, array, algorithm, speed) {
    panel.title.textContent = algorithmNames[algorithm];
    panel.algorithm = algorithm;
    panel.originalArray = array;

    const response = await fetchSortSteps(array, algorithm);

    panel.steps = response.steps;
    panel.currentIndex = 0;

    panel.complexity.textContent = response.complexity;
    panel.time.textContent = response.timeMs;
    panel.totalSteps.textContent = response.steps.length;
    panel.comparisons.textContent = "0";
    panel.step.textContent = "0";

    renderBars(panel, array);

    return runStepsFromCurrentIndex(panel, speed);
}

function resumePanel(panel, speed) {
    return runStepsFromCurrentIndex(panel, speed);
}

function runStepsFromCurrentIndex(panel, speed) {
    return new Promise((resolve) => {
        const steps = panel.steps;

        panel.resolve = resolve;

        panel.intervalId = setInterval(() => {
            if (panel.currentIndex >= steps.length) {
                clearInterval(panel.intervalId);
                panel.intervalId = null;
                panel.resolve = null;
                playCompletionWave(panel).then(() => resolve("finished"));
                return;
            }

            const step = steps[panel.currentIndex];
            renderStep(panel, step);

            panel.comparisons.textContent = panel.currentIndex + 1;
            panel.step.textContent = panel.currentIndex + 1;

            panel.currentIndex++;
        }, speed);
    });
}

function renderBars(panel, array) {
    panel.bars.innerHTML = "";
    const maxValue = Math.max(...array, 1);

    for (const value of array) {
        const bar = document.createElement("div");
        bar.className = "bar";
        bar.style.height = (value / maxValue) * 100 + "%";
        panel.bars.appendChild(bar);
    }
}

function renderStep(panel, step) {
    const bars = panel.bars.children;
    const maxValue = Math.max(...step.array, 1);

    for (let i = 0; i < bars.length; i++) {
        const bar = bars[i];
        bar.style.height = (step.array[i] / maxValue) * 100 + "%";
        bar.classList.remove("comparing", "swapped");

        if (i === step.comparingOne || i === step.comparingTwo) {
            bar.classList.add(step.swapped ? "swapped" : "comparing");
        }
    }
}

function playCompletionWave(panel) {
    return new Promise((resolve) => {
        const bars = panel.bars.children;
        const waveStepMs = 35;
        const glowDurationMs = 220;

        for (const bar of bars) {
            bar.classList.remove("comparing", "swapped");
        }

        if (bars.length === 0) {
            resolve();
            return;
        }

        let index = bars.length - 1;

        const waveInterval = setInterval(() => {
            if (index < 0) {
                clearInterval(waveInterval);
                resolve();
                return;
            }

            const bar = bars[index];
            bar.classList.add("swapped");

            setTimeout(() => {
                bar.classList.remove("swapped");
            }, glowDurationMs);

            index--;
        }, waveStepMs);
    });
}

function stopAllAnimations() {
    for (const key in panels) {
        const panel = panels[key];

        if (panel.intervalId !== null) {
            clearInterval(panel.intervalId);
            panel.intervalId = null;
        }

        if (panel.resolve !== null) {
            const resolveFn = panel.resolve;
            panel.resolve = null;
            resolveFn("paused");
        }
    }
}