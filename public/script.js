
const createBtn = document.getElementById("createBtn");
const gameName = document.getElementById("gameName");
const gameDescription = document.getElementById("gameDescription");
const status = document.getElementById("status");

createBtn.addEventListener("click", async () => {
    const name = gameName.value.trim();
    const description = gameDescription.value.trim();

    if (!name) {
        status.textContent = "Please enter an experience name.";
        return;
    }

    createBtn.disabled = true;
    createBtn.textContent = "Processing...";
    status.textContent = "Preparing your experience...";

    try {
        const response = await fetch("/api/roblox/create", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                description
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Creation failed.");
        }

        status.textContent = "Experience created!";

    } catch (error) {
        status.textContent = error.message;
    } finally {
        createBtn.disabled = false;
        createBtn.textContent = "Create Experience";
    }
});

