import { Generated, Insertable, Selectable, Updateable } from 'kysely';

export interface TodosTable {
  id: Generated<number>;
  title: string;
  completed: boolean;
  created_at: Generated<Date>;
  updated_at: Generated<Date>;
}

export interface DB {
  todos: TodosTable;
}

export type Todo = Selectable<TodosTable>;
export type NewTodo = Insertable<TodosTable>;
export type TodoUpdate = Updateable<TodosTable>;