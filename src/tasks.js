export function deleteTask(tasks, id) {
  return tasks.filter((t) => t.id !== id);
}
