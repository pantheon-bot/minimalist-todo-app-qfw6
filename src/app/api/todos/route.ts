import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { NewTodo } from '@/lib/db/schema';

// GET /api/todos - List all todos
export async function GET() {
  try {
    const todos = await db
      .selectFrom('todos')
      .selectAll()
      .orderBy('created_at', 'desc')
      .execute();

    // Convert completed field from 0/1 to boolean
    const todosWithBoolean = todos.map(todo => ({
      ...todo,
      completed: Boolean(todo.completed)
    }));

    return NextResponse.json(todosWithBoolean);
  } catch (error) {
    console.error('Error fetching todos:', error);
    return NextResponse.json(
      { error: 'Failed to fetch todos' },
      { status: 500 }
    );
  }
}

// POST /api/todos - Create a new todo
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title } = body;

    if (!title || typeof title !== 'string' || title.trim() === '') {
      return NextResponse.json(
        { error: 'Title is required' },
        { status: 400 }
      );
    }

    const newTodo: NewTodo = {
      title: title.trim(),
      completed: false,
    };

    const result = await db
      .insertInto('todos')
      .values(newTodo)
      .executeTakeFirst();

    // Fetch the newly created todo
    const todo = await db
      .selectFrom('todos')
      .selectAll()
      .where('id', '=', Number(result.insertId))
      .executeTakeFirst();

    if (todo) {
      // Convert completed field from 0/1 to boolean
      return NextResponse.json({ ...todo, completed: Boolean(todo.completed) }, { status: 201 });
    }

    return NextResponse.json({ error: 'Failed to retrieve created todo' }, { status: 500 });
  } catch (error) {
    console.error('Error creating todo:', error);
    return NextResponse.json(
      { error: 'Failed to create todo' },
      { status: 500 }
    );
  }
}
