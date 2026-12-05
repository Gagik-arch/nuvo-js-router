import { Element } from '@nuvo-js/core';

class RouterOutlet { 
    public readonly element: Element<HTMLDivElement>;
    
    constructor() { 
        this.element = new Element<HTMLDivElement>('div')
    }
}


export default RouterOutlet