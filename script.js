const setupLetterHighlights = () => {
	const input = document.querySelector("input");
	const cells = document.querySelectorAll("td");

	if (!input) return;

	const updateHighlights = () => {
		const counts = new Map();
		for (const character of input.value.toLowerCase()) {
			if (/^[a-z]$/.test(character)) {
				counts.set(character, (counts.get(character) || 0) + 1);
			}
		}

		cells.forEach((cell) => {
			const letter = cell.textContent.trim().toLowerCase();
			const count = letter.length === 1 ? counts.get(letter) || 0 : 0;

			cell.classList.toggle("taken", count === 1);
			cell.classList.toggle("duplicate", count > 1);
		});
	};

	input.addEventListener("input", updateHighlights);
	updateHighlights();
};

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", setupLetterHighlights, { once: true });
} else {
	setupLetterHighlights();
}

document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("activate");
    const sound = document.getElementById("sound");

    if (!button || !sound) {
        console.error("Button or sound element not found!");
        return;
    }

    function playSound() {
        sound.pause();
        sound.currentTime = 0;

        sound.play().catch(error => {
            console.error("Sound playback failed:", error);
        });
    }

    button.addEventListener("pointerdown", playSound);
});