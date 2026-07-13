const { spawn } = require('child_process');
const path = require('path');

const tasks = [
    { name: 'Task-1', dir: 'Task-1-Basic-Server', port: 3001 },
    { name: 'Task-2', dir: 'Task-2-Form-Validation', port: 3002 },
    { name: 'Task-3', dir: 'Task-3-Advanced-CSS', port: 3003 },
    { name: 'Task-4', dir: 'Task-4-Complex-DOM', port: 3004 },
    { name: 'Task-5', dir: 'Task-5-API-Integration', port: 3005 }
];

console.log('Starting all Task servers...');

tasks.forEach(task => {
    const p = spawn('node', ['server.js'], { 
        cwd: path.join(__dirname, task.dir), 
        stdio: 'inherit' 
    });
    
    p.on('error', (err) => {
        console.error(`Failed to start ${task.name}:`, err);
    });
});

console.log('\n========================================================');
console.log('All servers initiated! Open index.html in your browser.');
console.log('Dashboard links will automatically point to the correct ports.');
console.log('========================================================\n');
