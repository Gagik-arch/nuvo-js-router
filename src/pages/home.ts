import { Element } from '@nuvo-js/core';

function Home() {
    return (
        new Element<HTMLDivElement>('div', {
            children: [
                'Home',

                new Element<HTMLDivElement>('div', {
                    children: [  ]
                }).dom
            ]
        })
    ).dom
}

export default Home