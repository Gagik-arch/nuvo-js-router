import { Element, Fragment } from '@nuvo-js/core';
import { Route, Router } from './router';
import Contact from './pages/contact';
import Home from './pages/home';
import About from './pages/about';
import Feedback from './pages/feedback';
import './style.css'
import Dashboard from './pages/dashboard';

function App() {

    return (
        new Router(
            new Route('/dashboard', Dashboard, [
                    new Route('/contact', Contact),
                    new Route('/feedback', Feedback),
                    new Route('/contact', Contact),
            ]),

            new Route('/', Home),

            new Route('/about', About),
        ).dom
    )
}

export default App

