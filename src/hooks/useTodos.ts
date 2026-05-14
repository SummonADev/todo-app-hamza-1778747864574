import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Todo } from '@/types';
import { toast } from 'sonner';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchTodos() {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setTodos([]);
        return;
      }

      const { data, error } = await supabase
        .from('todos')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTodos(data || []);
    } catch (error: any) {
      console.error('Error fetching todos:', error);
    } finally {
      setLoading(false);
    }
  }

  async function addTodo(title: string) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const { data, error } = await supabase
        .from('todos')
        .insert([{ title, user_id: user.id, completed: false }])
        .select()
        .single();

      if (error) throw error;
      setTodos([data, ...todos]);
      toast.success('Todo added');
    } catch (error: any) {
      toast.error('Failed to add todo');
    }
  }

  async function toggleTodo(id: string, completed: boolean) {
    try {
      const { error } = await supabase
        .from('todos')
        .update({ completed })
        .eq('id', id);

      if (error) throw error;
      setTodos(todos.map(t => t.id === id ? { ...t, completed } : t));
    } catch (error: any) {
      toast.error('Failed to update todo');
    }
  }

  async function deleteTodo(id: string) {
    try {
      const { error } = await supabase
        .from('todos')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setTodos(todos.filter(t => t.id !== id));
      toast.success('Todo deleted');
    } catch (error: any) {
      toast.error('Failed to delete todo');
    }
  }

  useEffect(() => {
    fetchTodos();
  }, []);

  return { todos, loading, addTodo, toggleTodo, deleteTodo, refresh: fetchTodos };
}