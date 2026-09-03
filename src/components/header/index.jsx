import { h } from 'preact';
import { Link } from 'preact-router/match';
import style from './style.module.scss';

const Header = () => (
	<header class={style.header}>
		<h1><Link class={style.headerHomeLink} href="/">07fi.net</Link></h1>
		<nav>
			<Link activeClassName={style.active} href="/">Hello</Link>
			<Link activeClassName={style.active} href="/about">About</Link>
			<Link activeClassName={style.active} href="/projects">Projects</Link>
			<Link activeClassName={style.active} href="/blog">Blog</Link>
			<Link activeClassName={style.active} href="/contact">Contact</Link>
			<a href="https://github.com/07fi123">GitHub</a>
		</nav>
	</header>
);

export default Header;
