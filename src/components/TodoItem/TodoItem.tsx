import { Check, Trash2, Square } from 'lucide-react';
import { Todo } from '@/types';
import { clsx } from 'clsx';
import styles from './TodoItem.module.css';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <div className={clsx(styles.item, todo.completed && styles.completed)}>
      <button 
        onClick={() => onToggle(todo.id, !todo.completed)}
        className={styles.checkBtn}
      >
        {todo.completed ? (
          <div className={styles.checkedIcon}><Check size={14} /></div>
        ) : (
          <Square className={styles.squareIcon} size={20} />
        )}
      </button>
      
      <span className={styles.title}>{todo.title}</span>

      <button 
        onClick={() => onDelete(todo.id)}
        className={styles.deleteBtn}
        aria-label="Delete todo"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}