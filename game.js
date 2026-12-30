const girls = {
  ren:{name:'Ren Akari', hair:'#4b2f32', uniform:'#cbb09f', accent:'#c98a9a', role:'A colega reservada'},
  mei:{name:'Mei Kisaragi', hair:'#2d2933', uniform:'#f0ece0', accent:'#8aa9bd', role:'A capitã do clube'},
  hana:{name:'Hana Mori', hair:'#c59d63', uniform:'#b9a1b5', accent:'#dba5a9', role:'A artista solar'}
};

const scenes = [
 {scene:'Tarde de Primavera', speaker:'ren', text:'Ei… você chegou bem na hora. Estava olhando as cerejeiras e lembrei de você.', chars:['ren'], next:'a2'},
 {scene:'Tarde de Primavera', speaker:'mei', text:'Akari! Você não pode monopolizar a Ren logo no primeiro dia.', chars:['ren','mei'], next:'a3'},
 {scene:'Corredor Dourado', speaker:'hana', text:'Cheguei! Trouxe meu bloco de desenho. Hoje quero pintar cada sorriso desta escola.', chars:['ren','mei','hana'], next:'a4'},
 {scene:'Corredor Dourado', speaker:'ren', text:'Eu… não esperava conhecer vocês assim. Mas também não quero voltar atrás.', chars:['ren','mei','hana'], choices:[
   {text:'Confiar em Ren', sub:'Escolher uma história tranquila', aff:'ren', next:'renEnd'},
   {text:'Aceitar o desafio de Mei', sub:'Escolher uma paixão intensa', aff:'mei', next:'meiEnd'},
   {text:'Abraçar a criatividade de Hana', sub:'Escolher uma jornada luminosa', aff:'hana', next:'hanaEnd'},
   {text:'Me unir a todas', sub:'Construir um futuro para três', aff:'all', next:'haremEnd'}
 ]}
];

let state={index:0,aff:{ren:1,mei:1,hana:1},history:[],muted:false};
const el={};
for(const id of ['menu','start','continue','characters','nameplate','dialogueText','next','choices','meters','sceneLabel','ending','endingTitle','endingText','endingKicker','restart','back','sound']) el[id]=document.getElementById(id);

function avatar(girlId){const g=girls[girlId];return `<div class="character" data-char="${girlId}" style="--hair:${g.hair};--uniform:${g.uniform};--accent:${g.accent}"><div class="avatar"><div class="hair-back"></div><div class="neck"></div><div class="body"></div><div class="arm left"></div><div class="arm right"></div><div class="skirt"></div><div class="face"></div><div class="bang"></div><div class="eye left"></div><div class="eye right"></div><div class="blush left"></div><div class="blush right"></div><div class="mouth"></div><div class="collar"></div><div class="accessory"></div></div></div>`}
function renderCharacters(ids){el.characters.innerHTML=ids.map(avatar).join('');el.characters.querySelectorAll('.character').forEach(c=>c.classList.toggle('single',ids.length===1))}
function updateMeters(){el.meters.innerHTML=Object.entries(girls).map(([id,g])=>`<div class="meter"><span>${g.name.split(' ')[0].toUpper?g.name.split(' ')[0]:g.name.split(' ')[0]}</span><div class="dots">${[1,2,3,4,5].map(n=>`<i class="dot ${n<=state.aff[id]?'on':''}"></i>`).join('')}</div></div>`).join('')}
function render(){const s=scenes[state.index];el.sceneLabel.textContent=s.scene;el.nameplate.textContent=girls[s.speaker].name;el.dialogueText.textContent=s.text;renderCharacters(s.chars);el.choices.innerHTML='';el.next.style.display=s.choices?'none':'grid';updateMeters()}
function showChoices(s){el.choices.innerHTML=s.choices.map((c,i)=>`<button class="choice" data-i="${i}">${c.text}<small>${c.sub}</small></button>`).join('')}
function nextScene(){const s=scenes[state.index];if(s.choices){showChoices(s);return}if(s.next&&s.next[0]==='a'){state.history.push(state.index);state.index=['a2','a3','a4'].indexOf(s.next)+1;render()} }

function end(type){const endings={
 ren:['FINAL • REN','Sob as cerejeiras','Ren aperta sua mão ao cair da tarde. Sem pressa, sem grandes promessas: vocês começam uma história feita de confiança, passos pequenos e sorrisos que já parecem um lar.'],
 mei:['FINAL • MEI','A próxima vitória é sua','Mei oferece seu cachecol e convida você para treinar ao lado dela. Entre desafios e olhares, seu coração aprende que a paixão também pode ser um pacto de coragem.'],
 hana:['FINAL • HANA','Retratos de nós','Hana termina o desenho com um traço suave. Vocês ficam juntas diante do pôr do sol, sabendo que o amor pode ser uma tela feita de detalhes, cores e novas possibilidades.'],
 harem:['FINAL SECRETO','Um coração, três direções','Vocês conversam honestamente até o último sino tocar. Nenhuma rota é abandonada: Ren, Mei e Hana escolhem construir algo novo, leve e consensual, dia após dia.']};
 const e=endings[type];el.endingKicker.textContent=e[0];el.endingTitle.textContent=e[1];el.endingText.textContent=e[2];el.ending.classList.remove('hidden')}

el.start.onclick=()=>{el.menu.style.opacity='0';setTimeout(()=>el.menu.classList.add('hidden'),450);state={index:0,aff:{ren:1,mei:1,hana:1},history:[],muted:false};render()};
el.continue.onclick=()=>{el.menu.style.opacity='0';setTimeout(()=>el.menu.classList.add('hidden'),450);render()};
el.next.onclick=()=>nextScene();
el.choices.addEventListener('click',e=>{const b=e.target.closest('.choice');if(!b)return;const c=scenes[state.index].choices[Number(b.dataset.i)];if(c.aff==='all'){state.aff={ren:5,mei:5,hana:5};updateMeters();end('harem')}else{state.aff[c.aff]=Math.min(5,state.aff[c.aff]+2);updateMeters();end(c.aff)}});
el.restart.onclick=()=>{el.ending.classList.add('hidden');el.menu.classList.remove('hidden');el.menu.style.opacity='1'};
el.back.onclick=()=>{if(el.ending&&!el.ending.classList.contains('hidden')){el.ending.classList.add('hidden');return}if(state.history.length){state.index=state.history.pop();render()}else{el.menu.classList.remove('hidden');el.menu.style.opacity='1'}};
el.sound.onclick=()=>{state.muted=!state.muted;el.sound.textContent=state.muted?'×':'♪'};

renderCharacters(['ren','mei','hana']);updateMeters();
