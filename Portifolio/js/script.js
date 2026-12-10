function calcularMedia(a,b,c){return (a+b+c)/3}
function classificar(m){if(m>=7)return 'Aprovado';if(m>=5)return 'Recuperação';return 'Reprovado'}
function avaliar(nome,v1,v2,v3){
  const vals=[v1,v2,v3];
  if(!nome.trim()||vals.some(v=>String(v).trim()==='')) return {msg:'Preencha todos os campos.',cls:'erro'};
  const n=vals.map(Number);
  if(n.some(x=>Number.isNaN(x)||x<0||x>10)) return {msg:'Use notas entre 0 e 10.',cls:'erro'};
  const m=calcularMedia(n[0],n[1],n[2]), s=classificar(m);
  return {msg:nome.trim()+': média '+m.toFixed(1)+'. Situação: '+s+'.',cls:s};
}
const $=id=>document.getElementById(id);
$('f').addEventListener('submit',e=>{
  e.preventDefault();
  const r=avaliar($('nome').value,$('n1').value,$('n2').value,$('n3').value);
  $('out').textContent=r.msg; $('out').className=r.cls;
});
const casos=[
  ['Campos vazios','',['','','',''],'Preencha todos os campos.'],
  ['Nota inválida (fora de 0 a 10)','',['Ana','1','11','10'],'Use notas entre 0 e 10.'],
  ['Média exatamente 5','',['Ana','5','5','5'],'Ana: média 5.0. Situação: Recuperação.'],
  ['Média exatamente 7','',['Ana','7','7','7'],'Ana: média 7.0. Situação: Aprovado.'],
  ['Média baixa','',['Ana','2','3','4'],'Ana: média 3.0. Situação: Reprovado.']
];
const tb=$('tb');
casos.forEach((c,i)=>{
  const tr=document.createElement('tr');
  const ent=c[2].every(x=>x==='')?'(tudo vazio)':c[2].join(', ');
  [c[0],ent,c[3]].forEach(t=>{const td=document.createElement('td');td.textContent=t;tr.appendChild(td)});
  const td=document.createElement('td');td.id='r'+i;td.textContent='Aguardando';tr.appendChild(td);
  tb.appendChild(tr);
});
$('run').addEventListener('click',()=>{
  let ok=0;
  casos.forEach((c,i)=>{
    const r=avaliar(...c[2]), pass=r.msg===c[3], td=$('r'+i);
    td.textContent='';
    const p=document.createElement('span');
    p.className='pill '+(pass?'ok':'bad');
    p.textContent=pass?'Passou':'Falhou';
    td.appendChild(p);
    if(pass)ok++;
  });
  $('sum').textContent=ok+' de '+casos.length+' testes retornaram o resultado esperado.';
});
