import { Element } from '@nuvo-js/core';

function About() { 
    return (
      new Element<HTMLDivElement>('div', {
            children:['About']
        }).dom
    )
}

export default About