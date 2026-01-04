
function shuffle(array) {
 for (let i = array.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [array[i], array[j]] = [array[j], array[i]];
 }
 return array;
}

let questions=[], index=0;
let correct=0, wrong=0, answered=0;
const batches=[[1,40],[41,80],[81,120],[121,160],[161,200],[201,240],[241,280],[281,291]];
let batchIndex=0;

fetch('questions.json').then(r=>r.json()).then(q=>{
 questions=q;
 index=batches[batchIndex][0]-1;
 show();
});

function show(){
 let q=questions[index];
 document.getElementById('counter').innerText=`Вопрос ${q.id} (партия ${batchIndex+1})`;
 document.getElementById('question').innerText=q.question;
 let o=document.getElementById('options');o.innerHTML='';
 let opts=q.options.map((t,i)=>({text:t,idx:i}));
 shuffle(opts);
 opts.forEach((obj)=>{
  let b=document.createElement('button');
  b.innerText=obj.text;
  b.onclick=()=>select(obj.idx);
  o.appendChild(b);
 });
}

function select(i){
 let q=questions[index];
 let btns=document.querySelectorAll('#options button');
 btns.forEach((b,idx)=>{
  if(idx===q.correct) b.classList.add('correct');
  if(idx===i && i!==q.correct) b.classList.add('wrong');
 });
 answered++;
 if(i===q.correct) correct++; else wrong++;
 setTimeout(()=>{
   index++;
   if(index<=batches[batchIndex][1]-1) show();
   else showResult();
 },600);
}

function showResult(){
 const total=batches[batchIndex][1]-batches[batchIndex][0]+1;
 document.getElementById('question').innerText="Партия завершена";
 document.getElementById('options').innerHTML="";
 document.getElementById('result').innerText=
 `Результат партии:
 Правильных: ${correct}
 Неправильных: ${wrong}
 Неотвеченных: ${total-answered}`;
}

function nextBatch(){
 if(batchIndex<batches.length-1){
  batchIndex++;
  restart();
 } else {
  document.getElementById('result').innerText="Это была последняя партия.";
 }
}

function finish(){
 showResult();
}

function restart(){
 correct=wrong=answered=0;
 index=batches[batchIndex][0]-1;
 document.getElementById('result').innerText="";
 show();
}


function startFromFirst(){
 batchIndex = 0;
 restart();
}
