const { createClient } = require('@supabase/supabase-js');

// Supabase credentials
const supabaseUrl = 'https://jhzlhurvixuksevatmbw.supabase.co';
const supabaseKey  = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpoemxodXJ2aXh1a3NldmF0bWJ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAzNzYxMjMsImV4cCI6MjA3NTk1MjEyM30.9rbT9A5PxwuUs9tmfHWhkQj8PETrAGntIAJ7XkDvf6o';

const supabase = createClient(supabaseUrl, supabaseKey);

// 🧩 Function to add a task
async function addTask(task) {
  const { data, error } = await supabase
    .from('todo_website')
    .insert([{ task, is_complete: false }])
    .select();

  if (error) {
    console.error('❌ Error adding task:', error.message);
    return null;
  }
  console.log('✅ Task added:', data);
  return data;
}

async function getTasks() {
  const { data, error } = await supabase
    .from('todo_website')
    .select('*')
    .order('id', { ascending: true });

  if (error) {
    console.error('❌ Error fetching tasks:', error.message);
    return [];
  }

  console.log('📋 Tasks:', data);
  return data;
}

async function completeTask(id) {
  const { data, error } = await supabase
    .from('todo_website')
    .update({ is_complete: true })
    .eq('id', id)
    .select();

  if (error) {
    console.error('❌ Error completing task:', error.message);
    return null;
  }
  console.log('✅ Task completed:', data);
  return data;
}

async function deleteTask(id) {
  const { data, error } = await supabase
    .from('todo_website')
    .delete()
    .eq('id', id)
    .select();

  if (error) {
    console.error('❌ Error deleting task:', error.message);
    return null;
  }
  console.log('🗑️ Task deleted:', data);
  return data;
}

async function main() {
  console.log('\n--- Running To-Do operations ---\n');

  await addTask('Buy groceries');
  await addTask('Walk the dog');
  await getTasks();

  await completeTask(3);
  await deleteTask(4);
  await getTasks();
}

main();

