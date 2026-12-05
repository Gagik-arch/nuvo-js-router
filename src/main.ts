import { createRoot } from '@nuvo-js/core';
import App from './App';


// 2. Handle Back/Forward browser buttons
// window.addEventListener("popstate", (e) => {
//     //   renderPage(window.location.pathname);
//     console.log(e)
// });

const root = document.getElementById('app')

createRoot(root!, App())