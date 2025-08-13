
//console.log(process.argv);
let tasks = [];
//function readTasks(task){
    //console.log('Read tasklist ' + tasks.length);
//}
let nextId = 1;
let action = process.argv[2];
if (action === 'update'){
    console.log('This is UPDATED');
}
else {
    console.log('This not updated');
}

if (action === 'create'){
    createTasks()
}
else {
    console.log('This is not created');
}

if (action === 'read'){
    readTasks()
}
else {
    console.log('This is not read');
}

if (action === 'delete'){
    console.log('This is deleted');
}
else {
    console.log('This is not deleted');
}

function createTasks(taskname){
    const newtask={
        id : nextId, 
        taskname : taskname,
    }
    tasks.push(newtask)
    console.log(tasks)
}

