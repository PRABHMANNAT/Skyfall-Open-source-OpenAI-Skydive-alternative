// Follow the computer's language, time zone and hour cycle. Refresh on wake
// as well as on each minute boundary, without polling a hidden window.
class SkyClock extends HTMLElement {
  connectedCallback() {
    this.day = document.createElement("bdi");
    this.time = document.createElement("time");
    this.replaceChildren(this.day, this.time);
    document.addEventListener("visibilitychange", this.update);
    this.update();
  }

  disconnectedCallback() {
    clearTimeout(this.timer);
    document.removeEventListener("visibilitychange", this.update);
  }

  update = () => {
    clearTimeout(this.timer);
    const now = new Date();
    this.day.textContent = now.toLocaleDateString(undefined, {
      weekday: "short",
    });
    this.time.textContent = now.toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "2-digit",
    });
    this.time.dateTime = now.toISOString();
    this.title = now.toLocaleDateString(undefined, { dateStyle: "full" });
    if (!document.hidden)
      this.timer = setTimeout(this.update, 60000 - (now.getTime() % 60000));
  };
}
customElements.define("sky-clock", SkyClock);
