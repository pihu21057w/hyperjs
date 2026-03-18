// src/app/index.js
import './style.css';
import { render } from './hyper/render.js';
import { App } from './App.js';

const root = document.getElementById('app');
render(() => App({}), root);
