document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("madlibForm");
  const storyOutput = document.getElementById("storyOutput");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // page reload stopped

    // Get values from inputs
    const alienName = document.getElementById("alienName").value.trim();
    const planetName = document.getElementById("planetName").value.trim();
    const mission = document.getElementById("mission").value.trim();
    const bodyPart = document.getElementById("bodyPart").value.trim();
    const humanName = document.getElementById("humanName").value.trim();
    const weirdItem = document.getElementById("weirdItem").value.trim();
    const object = document.getElementById("object").value.trim();
    const alienWord = document.getElementById("alienWord").value.trim();
    const animal = document.getElementById("animal").value.trim();
    const compliment = document.getElementById("compliment").value.trim();
    const mood = document.getElementById("mood").value;

    // Build the story
    let story = `Once upon a time, there lived an alien named ${alienName} from a far-off planet called ${planetName} deep in the stars, who came to Lethbridge Polytechnic to ${mission}. `;
    story += `Disguised as a human roaming the halls, they tried their best to blend in, but their ${bodyPart} wouldn’t stop glowing whenever they got nervous. `;
    story += `Things got even stranger when a student named ${humanName} noticed them carrying a ${weirdItem}, which the alien claimed was a “normal human ${object}.” `;
    story += `The alien laughed nervously, saying “haha,” hoping no one would question them further. `;
    story += `But during their first class, they accidentally introduced themselves using their true cosmic name, ${alienWord}, causing the entire room to freeze like someone had dropped a ${animal} on the floor. `;
    story += `By the end of the day, they made a friend who said they were the most ${compliment} new student they’d ever met — and for the first time, the alien felt like maybe they truly belonged on Earth. `;

    // Mood
    let moodSentence = "";

    switch (mood) {
      case "chaotic":
        moodSentence = "It was the most chaotic first day in the school’s history.";
        break;
      case "wholesome":
        moodSentence = "Strangely, it turned into a wholesome day after all.";
        break;
      case "awkward":
        moodSentence = "It was intensely awkward, but unforgettable.";
        break;
      case "epic":
        moodSentence = "Legend says this day became an epic story whispered through the halls.";
        break;
    }

    story += "\n\n" + moodSentence;

    // Output story
    storyOutput.textContent = story;
    storyOutput.scrollIntoView({ behavior: "smooth" });
  });
});