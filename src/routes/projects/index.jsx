import { h } from "preact";
import style from "./style.module.scss";

const Projects = () => (
  <div class={style.page}>
    <h1>Projects</h1>
    <p>
      A few things I can point at in public. No invented metrics, clients, or
      dates.
    </p>

    <section class={style.project}>
      <h2>Zute Predictive</h2>
      <p>
        Custom AI integrations. I'm on the engineering side; Ben Matthews is
        co-founder.
      </p>
      <p>
        <a href="https://zutepredictive.com">zutepredictive.com</a>
      </p>
    </section>

    <section class={style.project}>
      <h2>07fi.net</h2>
      <p>This site. Preact + Vite, hosted on Cloudflare Pages.</p>
      <p>
        <a href="https://github.com/07fi123/07fi.net">github.com/07fi123/07fi.net</a>
      </p>
    </section>

    <section class={style.project}>
      <h2>Who's Beacons</h2>
      <p>
        Android app that displays local radio beacons — cell towers, Wi-Fi access
        points, Bluetooth.
      </p>
      <p>
        <a href="https://github.com/07fi123/Whos-Beacons">github.com/07fi123/Whos-Beacons</a>
      </p>
    </section>

    <section class={style.project}>
      <h2>corncrush</h2>
      <p>A joke site.</p>
      <p>
        <a href="https://corncrush.us/">corncrush.us</a>
        {" · "}
        <a href="https://github.com/07fi123/corncrush">source</a>
      </p>
    </section>

    <section class={style.project}>
      <h2>domain-token-demo</h2>
      <p>Basic DNS resolution over the Ethereum blockchain.</p>
      <p>
        <a href="https://github.com/07fi123/domain-token-demo">github.com/07fi123/domain-token-demo</a>
      </p>
    </section>

    <p>
      More on <a href="https://github.com/07fi123">github.com/07fi123</a>,
      including Android / Jetpack Compose training apps. I'll add a real resume
      and a fuller list when those files exist.
    </p>
    <p class={style.draft}>
      Draft copy — I'll edit this.
    </p>
  </div>
);

export default Projects;
