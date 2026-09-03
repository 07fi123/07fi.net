import { h } from "preact";
import style from "./style.module.scss";
import mugwebP from "../../assets/mug.webp";
import mugwJPG from "../../assets/mug.jpeg";

const Home = () => (
  <div class={style.home + " " + style.me}>
    <h1>Hello, My name is Austin.</h1>
    <picture>
      <source srcset={mugwebP} type="image/webp" />
      <source srcset={mugwJPG} type="image/jpeg" />
      <img src={mugwJPG} alt="Austin Geisert" />
    </picture>
    <p>
      I build excellent software for organizations and individuals.
      <br /> What could I build <span class={style.forYou}>for you?</span>
    </p>
    <p>
      Engineering at Zute Predictive. Also at Natura Resources.
    </p>
    <p>
      <a class={style.book} href="/contact">
        Get in touch
      </a>
    </p>
  </div>
);

export default Home;
