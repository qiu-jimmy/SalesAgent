declare const wx: any;
declare function Page(options: any): void;
declare function App<T = any>(options: T): void;
declare function Component(options: any): void;
declare function getCurrentPages(): any[];
declare function getApp<T = IAppOption>(): T;
declare function setTimeout(handler: (...args: any[]) => void, timeout?: number): number;
declare const console: { log: (...args: any[]) => void; warn: (...args: any[]) => void; error: (...args: any[]) => void };

interface IAppOption {
  globalData: {
    safeAreaTop: number;
    statusBarHeight: number;
    menuButtonTop: number;
    menuButtonHeight: number;
    navBarHeight: number;
    safeAreaBottom: number;
    windowHeight: number;
    screenHeight: number;
  };
  onLaunch?: () => void;
}
