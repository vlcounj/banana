export interface MenuButtonItem {
  label: string;
  icon?: string;
  disabled?: boolean;
  children?: MenuButtonItem[];
  role?: 'menuitem' | 'menuitemradio' | 'menuitemcheckbox';
  onClick?: () => void;
}
