import './styles.css';
import drawAllProjects from './js/drawAllProjects';
import drawAllToDo from './js/drawAllToDo.js';
import newProjDialog from './js/newProjDialog.js';
import { loadProjectsFromStorage, loadToDosFromStorage } from './js/storageSaveLoad.js';


sessionStorage.setItem("lastClickedProj", "0");

newProjDialog();

loadProjectsFromStorage();
drawAllProjects();

loadToDosFromStorage();
drawAllToDo(0);