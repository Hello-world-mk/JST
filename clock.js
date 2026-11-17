const clock = document.getElementById("clock");

const formatter = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function updateClock() {
  const now = new Date();
  const time = formatter.format(now);

  clock.dateTime = now.toISOString();
  clock.textContent = time;
}

updateClock();
setInterval(updateClock, 1000);