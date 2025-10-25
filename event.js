let getValue = document.getElementById('value');
let showOption = document.getElementById('optionList');
let button = document.getElementById('btn');

let lists=[];

window.onload = ()=>{
    lists = JSON.parse(localStorage.getItem('lists')) || []
    lists.forEach(i => todolist(i));
}

button.addEventListener('click', ()=>{
    lists.push(getValue.value)
    localStorage.setItem('lists',JSON.stringify(lists));
    todolist(getValue.value)
    getValue.value=''
})

function todolist(todolist){
    let para = document.createElement('p');
    para.innerText = todolist;
    showOption.appendChild(para);

    para.addEventListener('click' , ()=> {
        para.style.textDecoration= 'line-through';
        remove(todolist);
    })

    para.addEventListener('dblclick' , ()=> {
        showOption.removeChild(para);
        remove(todolist);
    })
}

function remove(todolist){
    let index=lists.indexOf(todolist);
    if(index > -1){
        lists.splice(index,1);
    }
    localStorage.setItem('lists',JSON.stringify(lists));
}
