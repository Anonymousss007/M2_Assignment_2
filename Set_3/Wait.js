const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function countdown() {
  const st = [3, 2, 1, "Go"];

  for (const s of st) {
    console.log(s);
    if (s !== "Go") {
      await wait(1000); // Wait 1 second before the next print
    }
  }
}

countdown();