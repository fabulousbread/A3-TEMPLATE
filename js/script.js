console.log("lets see if this remains in your code")
const filter = document.getElementById("speakerFilter");
const events = document.querySelectorAll(".event");

filter.addEventListener("change", function () {
  const value = this.value;

  events.forEach(event => {
    if (value === "all" || event.id === value) {
      event.style.display = "block";
    } else {
      event.style.display = "none";
    }
  });
});