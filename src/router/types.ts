export type OutletType = HTMLElement & {
    __path: string
}

export type Component = (outlet: void | (() => OutletType)) => HTMLElement;
