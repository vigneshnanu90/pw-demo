import { expect, Locator, Page } from '@playwright/test';

export class TodoPage {
  readonly page: Page;
  readonly newTodoInput: Locator;
  readonly todoItems: Locator;
  readonly todoCount: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newTodoInput = page.getByPlaceholder('What needs to be done?');
    this.todoItems = page.locator('.todo-list li');
    this.todoCount = page.locator('.todo-count');
  }

  async goto(): Promise<void> {
    await this.page.goto('./');
    await expect(this.newTodoInput).toBeVisible();
  }

  async addTodo(title: string): Promise<void> {
    await this.newTodoInput.fill(title);
    await this.newTodoInput.press('Enter');
  }

  todoItem(title: string): Locator {
    return this.todoItems.filter({ hasText: title });
  }

  async completeTodo(title: string): Promise<void> {
    await this.todoItem(title).locator('.toggle').check();
  }

  async deleteTodo(title: string): Promise<void> {
    const item = this.todoItem(title);
    await item.hover();
    await item.locator('.destroy').click();
  }

  async filterBy(filter: 'All' | 'Active' | 'Completed'): Promise<void> {
    await this.page.getByRole('link', { name: filter, exact: true }).click();
  }

  async expectTodoVisible(title: string): Promise<void> {
    await expect(this.todoItem(title)).toBeVisible();
  }

  async expectTodoHidden(title: string): Promise<void> {
    await expect(this.todoItem(title)).toBeHidden();
  }

  async expectTodoCount(count: number): Promise<void> {
    await expect(this.todoCount).toContainText(`${count} item${count === 1 ? '' : 's'} left`);
  }

  async expectNoTodos(): Promise<void> {
    await expect(this.todoItems).toHaveCount(0);
  }
}
