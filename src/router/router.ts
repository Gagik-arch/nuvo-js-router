import Route from './route';
import { Fragment } from '@nuvo-js/core';

class Router {
    dom: ReturnType<typeof Fragment>
    routes: Route[] = []

    public constructor(...args: Route[]) {
        this.routes = args;

        this.dom = Fragment([
            args[0].page()
        ])
        this.setupPaths()

        navigation.addEventListener("navigate", e => {
            const url = new URL(e.destination.url);
            // console.log(url);
        });
    }

    private setupPaths() {
        console.log(this.routes)
        
        const setup = (routes: Route[]) => {
            for (const route of routes) {
                
            }
        }

        setup(this.routes)
    }
}

export default Router