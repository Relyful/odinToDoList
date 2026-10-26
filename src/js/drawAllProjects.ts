import allProjects from './projectContainer.js';
import drawAllToDo from './drawAllToDo.js';
import projectsContainer from './projectContainer.js';

interface Project {
    name: string;
    index: number;
}

export default function drawAllProjects(array: Project[] = projectsContainer.projectsArray): void {
    const main: HTMLElement | null = document.querySelector('main');
    const nav: HTMLElement | null = document.querySelector('nav > .navContainer');

    if (main && nav) {
        nav.replaceChildren();
        array.forEach((element: Project) => {
            let navRow: HTMLDivElement = document.createElement('div');
            navRow.classList.add('navRow');

            const projectButt: HTMLButtonElement = document.createElement('button');
            projectButt.classList.add('projectButton');
            projectButt.innerText = element.name;
            projectButt.dataset.indexNumber = element.index.toString();
            projectButt.addEventListener('click', (oriE) => {
                drawAllToDo(array.findIndex((e) => e.index === element.index));
                if (sessionStorage.lastClickedProj) {
                    nav.children[sessionStorage.lastClickedProj].classList.remove("activeButt");
                }
                sessionStorage.setItem("lastClickedProj", array.findIndex((e) => e.index === element.index).toString());
                const clickedElement = oriE.target as HTMLElement;
                const parentNode = clickedElement.parentNode as HTMLElement;
                if (clickedElement.parentNode) {
                    parentNode.classList.add("activeButt");
                }
                
            })
            navRow.appendChild(projectButt);



            const deleteProjectButt: HTMLButtonElement = document.createElement('button');
            deleteProjectButt.innerText = '❌';
            deleteProjectButt.classList.add('deleteProjectButton');
            deleteProjectButt.addEventListener('click', () => {
                //find object where index is same as elements index and delete it
                allProjects.deleteProject(array.findIndex((e) => e.index === element.index));
                main.replaceChildren();
                drawAllProjects(allProjects.projectsArray);
            })
            navRow.appendChild(deleteProjectButt);
            nav.appendChild(navRow);
            if (sessionStorage.lastClickedProj) {
                nav.children[sessionStorage.lastClickedProj].classList.add("activeButt");
            }
        });
    }
}