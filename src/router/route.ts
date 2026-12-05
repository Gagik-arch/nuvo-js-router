import type { Component } from './types';


class Route {
    public path: string;
    public page: Component;
    public subRoutes: Route[];

    constructor(
        path: string,
        page: Component,
        subRoutes: Route[] = [],
    ) {
        this.path = path;

        this.page = page 

        this.subRoutes = subRoutes
    }
}

export default Route
