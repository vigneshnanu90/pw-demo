import { test } from '@playwright/test';
import { TodoPage } from './pages/todo-page';
import { todos } from './test-data/todos';

test.describe('TodoMVC', () => {
  let todoPage: TodoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.goto();
  });

  test('adds todos and updates the remaining count', async () => {
    await todoPage.addTodo(todos.first);
    await todoPage.addTodo(todos.second);

    await todoPage.expectTodoVisible(todos.first);
    await todoPage.expectTodoVisible(todos.second);
    await todoPage.expectTodoCount(2);
  });

  test('completes a todo and shows it in the Completed filter', async () => {
    await todoPage.addTodo(todos.completed);
    await todoPage.completeTodo(todos.completed);

    await todoPage.expectTodoCount(0);
    await todoPage.filterBy('Completed');
    await todoPage.expectTodoVisible(todos.completed);

    await todoPage.filterBy('Active');
    await todoPage.expectTodoHidden(todos.completed);
  });

  test('shows only active todos in the Active filter', async () => {
    await todoPage.addTodo(todos.first);
    await todoPage.addTodo(todos.completed);
    await todoPage.completeTodo(todos.completed);

    await todoPage.filterBy('Active');

    await todoPage.expectTodoVisible(todos.first);
    await todoPage.expectTodoHidden(todos.completed);
  });

  test('deletes a todo', async () => {
    await todoPage.addTodo(todos.first);
    await todoPage.expectTodoVisible(todos.first);

    await todoPage.deleteTodo(todos.first);

    await todoPage.expectTodoHidden(todos.first);
    await todoPage.expectNoTodos();
  });
});
