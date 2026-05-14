import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useTodos } from '@/hooks/useTodos';
import { TodoFilter } from '@/types';
import TodoInput from '@/components/TodoInput/TodoInput';
import TodoItem from '@/components/TodoItem/TodoItem';
import styles from './HomePage.module.css';
import { clsx } from 'clsx';
import { ListTodo, Loader2 } from 'lucide-react';

export default function HomePage() {
  const [user, setUser] = useState<any>(null);
  const { todos, loading, addTodo, toggleTodo, deleteTodo, refresh } = useTodos();
  const [filter, setFilter] = useState<TodoFilter>('all');

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session) refresh();
    });

    return () => subscription.unsubscribe();
  }, [refresh]);

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  if (!user) {
    return (
      <div className={styles.guestContainer}>
        <div className={styles.hero}>
          <ListTodo size={48} color="var(--primary)" />
          <h1>Organize your day</h1>
          <p>Sign in to sync your tasks and stay productive.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <TodoInput onAdd={addTodo} />

      <div className={styles.controls}>
        <div className={styles.filters}>
          {(['all', 'active', 'completed'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={clsx(styles.filterBtn, filter === f && styles.activeFilter)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <span className={styles.count}>
          {filteredTodos.length} {filteredTodos.length === 1 ? 'task' : 'tasks'}
        </span>
      </div>

      {loading ? (
        <div className={styles.loading}>
          <Loader2 className={styles.spinner} />
        </div>
      ) : (
        <div className={styles.list}>
          {filteredTodos.length === 0 ? (
            <p className={styles.empty}>No tasks found.</p>
          ) : (
            filteredTodos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}