// Demonstração apenas: NÃO é login seguro. Login real exige backend + banco (ver GUIA-HOSPEDAGEM.md).
document.getElementById('login').classList.add('hidden');document.getElementById('app').classList.remove('hidden');
document.getElementById('loginForm').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('login').classList.add('hidden');
  document.getElementById('app').classList.remove('hidden');
});
document.getElementById('logout').addEventListener('click', () => location.reload());
const titles={inicio:'Início',vendas:'Vendas e lucro',anuncios:'Anúncios',atendimento:'Atendimento',relatorios:'Relatórios',oportunidades:'Oportunidades',integracao:'Integração ML/Shopee',equipe:'Equipe',ideias:'Melhorias',lucro:'Lucro',nota:'Nota',alertas:'Alertas',divulgar:'Divulgar',resumo:'Resumo',tarefas:'Tarefas',etiqueta:'Etiqueta',estoque:'Meu Estoque',dashboard:'Dashboard',abc:'Curva ABC',ads:'Ads',analitico:'Analítico',gerenciamento:'Gerenciamento',configuracoes:'Configurações',fulfillment:'Gestão de Fulfillment',sugestoes:'Sugestões de melhorias',master:'Usuário Master',beta:'Beta',agencias:'Agências',universidade:'Universidade'};
document.querySelectorAll('#nav button').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('#nav button').forEach(x=>x.classList.remove('active')); b.classList.add('active');
  document.querySelectorAll('[data-panel]').forEach(p=>p.classList.toggle('hidden',p.dataset.panel!==b.dataset.tab));
  document.getElementById('title').textContent=titles[b.dataset.tab];
  if(b.dataset.tab==='oportunidades') carregarOportunidades();
}));
let oportunidadesCarregadas=false;
async function carregarOportunidades(){
  if(oportunidadesCarregadas) return;
  const painel=document.querySelector('[data-panel="oportunidades"]');
  try{
    const r=await fetch('/api/oportunidades?t='+Date.now());
    if(!r.ok) return;
    const dados=await r.json();
    if(!dados.itens||!dados.itens.length) return;
    oportunidadesCarregadas=true;
    const data=new Date(dados.atualizadoEm).toLocaleString('pt-BR');
    let html='<h3>Oportunidades</h3><p>Atualizado automaticamente pelo aplicativo em '+data+'. Estimativa não é garantia de venda.</p>';
    const cats=[...new Set(dados.itens.map(i=>i.categoria||'Produtos para adicionar e vender'))];
    cats.forEach(c=>{html+='<h4>'+c+'</h4><ul>'+dados.itens.filter(i=>(i.categoria||'Produtos para adicionar e vender')===c).map(i=>'<li><strong></strong> — <span></span></li>').join('')+'</ul>';});
    painel.innerHTML=html;
    painel.querySelectorAll('li').forEach((li,idx)=>{
      li.querySelector('strong').textContent=dados.itens[idx].nome;
      li.querySelector('span').textContent=dados.itens[idx].detalhe;
    });
  }catch(e){}
}

// Ferramentas automáticas do próprio aplicativo
function dinheiro(v){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});}
document.addEventListener('click',e=>{
  if(e.target.id==='calcLucro'){
    const custo=parseFloat(document.getElementById('custo').value)||0;
    const preco=parseFloat(document.getElementById('preco').value)||0;
    const taxa=parseFloat(document.getElementById('taxa').value)||0;
    const frete=parseFloat(document.getElementById('frete').value)||0;
    const lucro=preco-custo-(preco*taxa/100)-frete;
    const ideal=custo>0?((custo+frete+10)/(1-taxa/100)):0;
    document.getElementById('resultadoLucro').textContent='Lucro estimado: '+dinheiro(lucro)+(lucro>10?' — acima de R$ 10, bom para publicar.':' — abaixo de R$ 10, aumente o preço.')+' Preço mínimo sugerido: '+dinheiro(Math.ceil(ideal-0.1)+0.9)+'.';
  }
  if(e.target.id==='calcNota'){
    let nota=0;
    if(document.getElementById('tituloBom').checked)nota+=25;
    if(document.getElementById('fotosBoas').checked)nota+=25;
    if(document.getElementById('descricaoBoa').checked)nota+=25;
    if(document.getElementById('precoBom').checked)nota+=25;
    document.getElementById('resultadoNota').textContent='Nota do anúncio: '+nota+' de 100.'+(nota===100?' Pronto para vender.':' Melhore os itens desmarcados.');
  }
  if(e.target.id==='gerarDivulgacao'){
    const produto=document.getElementById('produtoDivulgar').value.trim()||'Produto em oferta';
    const preco=document.getElementById('precoDivulgar').value.trim();
    const texto='🔥 '+produto+(preco?' por apenas R$ '+preco:'')+'! Aproveite na Acha Tudo Variedades. Compre agora: https://collshp.com/achatudovariedades Grupo de ofertas: https://chat.whatsapp.com/CXvVCCPF0zEF2v7Ytq21VH?s=cl&p=a&iam=2 #Shopee #AchadinhosShopee #OfertasShopee #ComprarAgora';
    document.getElementById('textoDivulgacao').value=texto;
  }
  if(e.target.id==='copiarDivulgacao'){
    const t=document.getElementById('textoDivulgacao');
    t.select(); document.execCommand('copy');
    e.target.textContent='Copiado!';
  }
});

document.addEventListener('click',e=>{
  if(e.target.id==='calcFinanceiro'){
    const receitas=parseFloat(document.getElementById('receitas').value)||0;
    const custos=parseFloat(document.getElementById('custos').value)||0;
    document.getElementById('resultadoFinanceiro').textContent='Resultado do mês: '+dinheiro(receitas-custos)+' (receitas '+dinheiro(receitas)+' menos custos '+dinheiro(custos)+').';
  }
  if(e.target.id==='addTarefa'){
    const tarefa=document.getElementById('novaTarefa').value.trim();
    if(!tarefa)return;
    const lista=document.getElementById('listaTarefas');
    const li=document.createElement('li'); li.textContent=tarefa; lista.appendChild(li);
    const salvas=JSON.parse(localStorage.getItem('tarefasEquipe')||'[]'); salvas.push(tarefa);
    localStorage.setItem('tarefasEquipe',JSON.stringify(salvas));
    document.getElementById('novaTarefa').value='';
  }
  if(e.target.id==='resumoDia'){
    document.getElementById('resultadoResumo').textContent='Resumo de hoje ('+new Date().toLocaleDateString('pt-BR')+'): vendas e lucro reais entram automaticamente quando Mercado Livre e Shopee forem aprovados. Pendências: conferir Oportunidades e Melhorias.';
  }
});
document.addEventListener('DOMContentLoaded',()=>{
  const lista=document.getElementById('listaTarefas');
  if(lista){JSON.parse(localStorage.getItem('tarefasEquipe')||'[]').forEach(t=>{const li=document.createElement('li');li.textContent=t;lista.appendChild(li);});}
});

document.addEventListener('click',e=>{if(e.target.id==='atualizarApp'){oportunidadesCarregadas=false;carregarOportunidades();e.target.textContent='↻ Atualizado!';setTimeout(()=>e.target.textContent='↻ Atualizar',2000);}});

setInterval(()=>{oportunidadesCarregadas=false;carregarOportunidades();},600000);

// Integração Mercado Livre: dados reais quando conectado
async function carregarML(){
  try{
    const r=await fetch('/api/ml-dados?t='+Date.now());
    const d=await r.json();
    const st=document.getElementById('statusML');
    if(d.conectado){
      document.getElementById('badgeDados').textContent='Mercado Livre conectado — dados reais';
      if(st)st.innerHTML='Mercado Livre: <strong>conectado</strong> ('+d.conta+'). Atualizado em '+new Date(d.atualizadoEm).toLocaleString('pt-BR')+'. Anúncios: '+d.anuncios.total+'. Perguntas pendentes: '+d.perguntas.pendentes+'.';
      const cards=document.querySelectorAll('[data-panel="inicio"] .card strong');
      if(cards[0])cards[0].textContent=dinheiro(d.vendas.faturamento);
      if(cards[2])cards[2].textContent=d.vendas.totalPedidos;
      const rotulos=document.querySelectorAll('[data-panel="inicio"] .card span');
      if(rotulos[0])rotulos[0].textContent='Faturamento Mercado Livre (real)';
      if(rotulos[2])rotulos[2].textContent='Vendas Mercado Livre (real)';
      const vendas=document.querySelector('[data-panel="vendas"]');
      if(vendas)vendas.innerHTML='<h3>Vendas e lucro — Mercado Livre (real)</h3><ul>'+d.vendas.pedidos.map(p=>'<li>'+new Date(p.data).toLocaleDateString('pt-BR')+' — '+p.produto.replace(/</g,'&lt;')+' — '+dinheiro(p.valor)+' — '+p.status+'</li>').join('')+'</ul><p>Shopee segue demonstração até a aprovação.</p>';
    }else if(st){
      st.innerHTML='Mercado Livre: aplicação <strong>aprovada e em Produção</strong>. '+(d.motivo==='aguardando_autorizacao'?'Falta só tocar em Conectar e autorizar sua loja.':'Falta concluir a configuração segura no Netlify e autorizar sua loja pelo botão abaixo.');
    }
  }catch(e){}
}
carregarML();
document.addEventListener('click',e=>{if(e.target.id==='atualizarApp')carregarML();});
