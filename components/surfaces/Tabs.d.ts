import * as React from 'react';
export interface TabItem { id: string; label: string; content?: React.ReactNode; }
export interface TabsProps {
  items: TabItem[];
  value?: string;
  onChange?: (id: string) => void;
  style?: React.CSSProperties;
}
/** Underline tab bar; active tab gets an ink label and red underline. */
export function Tabs(props: TabsProps): JSX.Element;
