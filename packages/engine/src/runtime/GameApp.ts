import { Application } from "pixi.js";

export interface GameAppOptions {
  width?: number;
  height?: number;
  background?: number;
  parent?: HTMLElement | string;
}

export class GameApp {
  private app: Application;

  constructor(options: GameAppOptions = {}) {
    const parentEl =
      typeof options.parent === "string"
        ? (document.querySelector(options.parent) as HTMLElement | null)
        : options.parent ?? document.body;

    this.app = new Application();
    void this.app.init({
      width: options.width ?? 800,
      height: options.height ?? 600,
      backgroundColor: options.background ?? 0x111111
    }).then(() => {
      parentEl?.appendChild(this.app.canvas);
    });
  }

  get pixi() {
    return this.app;
  }
}



