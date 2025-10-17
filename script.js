import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

// Supabase credentials
const supabaseUrl = 'https://jhzlhurvixuksevatmbw.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpoemxodXJ2aXh1a3NldmF0bWJ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAzNzYxMjMsImV4cCI6MjA3NTk1MjEyM30.9rbT9A5PxwuUs9tmfHWhkQj8PETrAGntIAJ7XkDvf6o'; // 
const supabase = createClient(supabaseUrl, supabaseKey);

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Add task
addBtn.addEventListener('click', async () => {
  const task = taskInput.value.trim();
  if (!task) return;

  const { data, error } = await supabase
    .from('todo_website')
    .insert([{ task, is_complete: false }])
    .select();

  if (error) return alert('Error adding task: ' + error.message);

  taskInput.value = '';
  renderTasks();
});

// Render all tasks
async function renderTasks() {
  const { data, error } = await supabase
    .from('todo_website')
    .select('*')
    .order('id', { ascending: true });

  if (error) return console.error(error);

  taskList.innerHTML = '';
  data.forEach(task => {
    const li = document.createElement('li');
    li.textContent = task.task;
    if (task.is_complete) li.classList.add('completed');

    // Complete button
    const completeBtn = document.createElement('button');
    completeBtn.textContent = '✔';
    completeBtn.onclick = async () => {
      await supabase
        .from('todo_website')
        .update({ is_complete: true })
        .eq('id', task.id);
      renderTasks();
    }

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '🗑';
    deleteBtn.onclick = async () => {
      await supabase
        .from('todo_website')
        .delete()
        .eq('id', task.id);
      renderTasks();
    }

    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

// Initial load
renderTasks();
