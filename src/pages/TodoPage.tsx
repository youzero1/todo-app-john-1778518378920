import styles from './TodoPage.module.css';
import { useTodos } from '@/hooks/useTodos';
import TodoInput from '@/components/TodoInput';
import TodoList from '@/components/TodoList';
import TodoFooter from '@/components/TodoFooter';
import { CheckSquare } from 'lucide-react';

export default function TodoPage() {
  const {
    todos,
    filteredTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    toggleAll,
    activeCount,
    completedCount,
  } = useTodos();

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <header className={styles.header}>
          <CheckSquare size={32} className={styles.headerIcon} />
          <h1 className={styles.title}>My Todos</h1>
        </header>

        <TodoInput onAdd={addTodo} />

        {todos.length > 0 && (
          <div className={styles.toggleAllRow}>
            <button
              className={styles.toggleAllBtn}
              onClick={toggleAll}
              title="Toggle all"
            >
              {activeCount === 0 ? 'Uncheck all' : 'Check all'}
            </button>
          </div>
        )}

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />

        {todos.length > 0 && (
          <TodoFooter
            filter={filter}
            setFilter={setFilter}
            activeCount={activeCount}
            completedCount={completedCount}
            onClearCompleted={clearCompleted}
          />
        )}
      </div>
    </div>
  );
}
