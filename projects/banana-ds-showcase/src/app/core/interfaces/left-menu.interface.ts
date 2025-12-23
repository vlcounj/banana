export interface LeftMenuItem {
  label: string;
  routerLink: string;
}

export interface LeftMenuConfig {
  isFirstItemHome: boolean;
  items: LeftMenuItem[];
}
