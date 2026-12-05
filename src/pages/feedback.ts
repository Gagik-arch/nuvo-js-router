import { Element } from '@nuvo-js/core';

function Feedback() {

    return (
        new Element<HTMLDivElement>('div', {
            children:['home']
        }).dom
    )
}

export default Feedback