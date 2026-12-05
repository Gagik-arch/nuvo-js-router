import { Element } from '@nuvo-js/core';
import type { LinkProps } from './types';

class Link extends Element<HTMLAnchorElement> { 
    constructor({
        href, 
        events,
        ...props
    }: LinkProps) { 
        super('a', {
            href,
            events: {
                onclick: (e) => {
                    e.preventDefault();
                    window.history.pushState({}, "", href);
                },
                ...events
            },
            ...props
        })
    }
}

export default Link