document.querySelectorAll(".player-card").forEach((card) => {
  const score = card.querySelector(".player-score");
  const name = card.querySelector(".player-name");

  card.querySelectorAll(".score-button").forEach((button) => {
    button.addEventListener("click", () => {
      const currentScore = Number.parseInt(score.value, 10) || 0;
      const change = Number(button.dataset.change);
      score.value = String(Math.max(0, currentScore + change));
      score.dispatchEvent(new Event("input", { bubbles: true }));
    });
  });

  name.addEventListener("input", () => {
    const playerNumber = name.id.split("-")[1];
    const playerName = name.value.trim() || `Person ${playerNumber}`;
    card.querySelectorAll(".score-button").forEach((button) => {
      const label = button.dataset.change === "1"
        ? `Punkt zu ${playerName} hinzufügen`
        : `Punkt von ${playerName} abziehen`;
      button.setAttribute(
        "aria-label",
        label
      );
    });
    score.setAttribute("aria-label", `Punktzahl für ${playerName}`);
  });

  score.addEventListener("change", () => {
    if (score.value === "") {
      score.value = "0";
    } else {
      score.value = String(Math.max(0, Number.parseInt(score.value, 10) || 0));
    }
  });
});
