import TodoList from '@/components/todo-list';

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background font-sans px-6 py-16">
      <main className="w-full max-w-2xl">
        <div className="mb-16 text-center">
          <h1 className="text-4xl font-light tracking-tight text-foreground mb-2">
            Todo
          </h1>
          <p className="text-muted-foreground text-sm">
            Simple task management
          </p>
        </div>
        <TodoList />
      </main>
    </div>
  );
}
