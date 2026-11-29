import { mount } from "svelte";

import "./app.css";
import "./di/container";

import App from "./App.svelte";

const app = mount(App, {
  target: document.body,
});

export default app;
