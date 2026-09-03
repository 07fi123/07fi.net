import { h } from "preact";
import style from "./style.module.scss";

const About = () => (
  <div class={style.page}>
    <h1>About</h1>
    <p>
      I'm Austin Geisert. I build excellent software for organizations and
      individuals.
    </p>
    <p>
      At <a href="https://zutepredictive.com">Zute Predictive</a> I work in
      engineering. Public branding lists me on that side of the house
      (austin@zutepredictive.com); Ben Matthews is co-founder.
    </p>
    <p>
      I'm also at Natura Resources. No title or dates here until I write those
      myself.
    </p>
    <p>
      This site is 07fi.net. Code is on{" "}
      <a href="https://github.com/07fi123">GitHub</a>.
    </p>
    <p>
      Want to talk? Email{" "}
      <a href="mailto:contact@07fi.net">contact@07fi.net</a> or{" "}
      <a href="https://book.morgen.so/07fi12392/open-hours">book open hours</a>.
    </p>
    <p class={style.draft}>
      Draft copy — I'll edit this.
    </p>
  </div>
);

export default About;
