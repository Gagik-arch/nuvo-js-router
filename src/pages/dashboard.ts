import { Element } from '@nuvo-js/core';
import Link from '../components/Link';

function Dashboard() {
    
    return (
        new Element<HTMLDivElement>('div', {
            children: [
                new Element<HTMLDivElement>('div', {
                    className: 'home_navbar',
                    children: [
                        'Navbar',
                        new Element<HTMLDivElement>('div', {
                            className: "row",
                            children: [
                                new Link({ href: '/contact', children: ['Contact'] }).dom,
                                
                                new Link({ href: '/feedback', children: ['Feedback'] }).dom,

                                new Link({ href: '/about', children: ['About'] }).dom,
                            ]
                        }).dom
                    ]
                }).dom,

                new Element<HTMLDivElement>('div', {
                    children: [
                    //    outlet()
                    ]
                }).dom
            ]
        })
    ).dom
}

export default Dashboard