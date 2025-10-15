const { createClient } = require('@supabase/supabase-js')

// Supabase credentials
const supabaseUrl = 'https://jhzlhurvixuksevatmbw.supabase.co'
const supabaseKey  = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpoemxodXJ2aXh1a3NldmF0bWJ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAzNzYxMjMsImV4cCI6MjA3NTk1MjEyM30.9rbT9A5PxwuUs9tmfHWhkQj8PETrAGntIAJ7XkDvf6o'

const supabase = createClient(supabaseUrl, supabaseKey)

// Add a new task
async function addTask(taskText) {
  const { data, error } = await supabase
    .from('todo_website')
    .insert([{ task: taskText, is_complete: false }])

  if (error) console.error('Error adding task:', error)
  else console.log('Task added:', data)
}

// List all tasks
async function listTasks() {
  const { data, error } = await supabase
    .from('todo_website')
    .select('*')

  if (error) console.error('Error fetching tasks:', error)
  else console.log('Tasks:', data)
}

// Mark a task complete by id
async function completeTask(id) {
  const { data, error } = await supabase
    .from('todo_website')
    .update({ is_complete: true })
    .eq('id', id)

  if (error) console.error('Error completing task:', error)
  else console.log('Task completed:', data)
}

// Delete a task by id
async function deleteTask(id) {
  const { data, error } = await supabase
    .from('todo_website')
    .delete()
    .eq('id', id)

  if (error) console.error('Error deleting task:', error)
  else console.log('Task deleted:', data)
}

// Example usage
(async () => {
  await addTask('Buy groceries')
  await addTask('Walk the dog')
  await listTasks()
  await completeTask(1)
  await listTasks()
  await deleteTask(2)
  await listTasks()
})();
