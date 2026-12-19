import { createContext, useContext } from "react";

export const Todocontext = createContext(null);
export const TodoProvider = Todocontext.Provider;

export function useTodo() {
  const value = useContext(Todocontext);
  if (!value) throw new Error("useTodo requires a TodoProvider");
  return value;
}
