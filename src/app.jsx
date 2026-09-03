import { h } from 'preact';
import { Router } from 'preact-router';
import AsyncRoute from 'preact-async-route';

import Header from './components/header';
import Home from './routes/home';

const App = () => (
	<>
		<Header />
		<Router>
			<Home path="/" />
			<AsyncRoute
				path="/about"
				getComponent={() => import('./routes/about').then(module => module.default)}
			/>
			<AsyncRoute
				path="/projects"
				getComponent={() => import('./routes/projects').then(module => module.default)}
			/>
			<AsyncRoute
				path="/contact"
				getComponent={() => import('./routes/contact').then(module => module.default)}
			/>
			<AsyncRoute
				path="/blog"
			    getComponent={() => import('./routes/blog').then(module => module.Blog)}
			/>
			<AsyncRoute
				path="/blog/:slug"
			    getComponent={() => import('./routes/blog').then(module => module.BlogPost)}
			/>
		</Router>
	</>
)

export default App;
