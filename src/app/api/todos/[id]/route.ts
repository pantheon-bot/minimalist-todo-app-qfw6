import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';

// PATCH /api/todos/:id - Update a todo (toggle completion or update title)
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const todoId = parseInt(id, 10);

    if (isNaN(todoId)) {
      return NextResponse.json(
        { error: 'Invalid todo ID' },
        { status: 400 }
      );
    }

    const body = await request.json();
    const updates: { completed?: boolean; title?: string } = {};

    if ('completed' in body && typeof body.completed === 'boolean') {
      updates.completed = body.completed;
    }

    if ('title' in body && typeof body.title === 'string' && body.title.trim() !== '') {
      updates.title = body.title.trim();
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { error: 'No valid updates provided' },
        { status: 400 }
      );
    }

    const result = await db
      .updateTable('todos')
      .set(updates)
      .where('id', '=', todoId)
      .executeTakeFirst();

    if (Number(result.numUpdatedRows) === 0) {
      return NextResponse.json(
        { error: 'Todo not found' },
        { status: 404 }
      );
    }

    // Fetch the updated todo
    const updatedTodo = await db
      .selectFrom('todos')
      .selectAll()
      .where('id', '=', todoId)
      .executeTakeFirst();

    if (updatedTodo) {
      // Convert completed field from 0/1 to boolean
      return NextResponse.json({ ...updatedTodo, completed: Boolean(updatedTodo.completed) });
    }

    return NextResponse.json({ error: 'Failed to retrieve updated todo' }, { status: 500 });
  } catch (error) {
    console.error('Error updating todo:', error);
    return NextResponse.json(
      { error: 'Failed to update todo' },
      { status: 500 }
    );
  }
}

// DELETE /api/todos/:id - Delete a todo
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const todoId = parseInt(id, 10);

    if (isNaN(todoId)) {
      return NextResponse.json(
        { error: 'Invalid todo ID' },
        { status: 400 }
      );
    }

    const result = await db
      .deleteFrom('todos')
      .where('id', '=', todoId)
      .executeTakeFirst();

    if (Number(result.numDeletedRows) === 0) {
      return NextResponse.json(
        { error: 'Todo not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting todo:', error);
    return NextResponse.json(
      { error: 'Failed to delete todo' },
      { status: 500 }
    );
  }
}
