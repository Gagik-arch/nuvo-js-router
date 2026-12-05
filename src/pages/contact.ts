import { Element } from '@nuvo-js/core';


function Contact() { 
    return (
      new Element<HTMLDivElement>('div', {
            children:['Contact']
        }).dom
    )
}

export default Contact