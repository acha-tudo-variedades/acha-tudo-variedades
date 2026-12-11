
const {accessToken,mlGet}=require("./_ml");
module.exports=async(req,res)=>{
 res.setHeader("Cache-Control","no-store");
 let auth;try{auth=await accessToken();}catch(e){return res.status(200).json({conectado:false,motivo:"token_invalido",detalhe:e.message});}
 if(auth.erro)return res.status(200).json({conectado:false,motivo:auth.erro});
 try{
  const me=await mlGet("/users/me",auth.token),sid=me.id;
  const [pedidos,anuncios,perguntas]=await Promise.all([
   mlGet("/orders/search?seller="+sid+"&sort=date_desc&limit=50",auth.token).catch(()=>({results:[]})),
   mlGet("/users/"+sid+"/items/search?limit=1",auth.token).catch(()=>({paging:{total:0}})),
   mlGet("/questions/search?seller_id="+sid+"&status=UNANSWERED&limit=1",auth.token).catch(()=>({total:0}))]);
  const lista=(pedidos.results||[]).map(o=>({id:o.id,data:o.date_created,status:o.status,valor:o.total_amount||0,produto:(o.order_items&&o.order_items[0]&&o.order_items[0].item&&o.order_items[0].item.title)||"",unidades:(o.order_items||[]).reduce((s,i)=>s+(i.quantity||0),0)}));
  const validos=lista.filter(p=>p.status!=="cancelled");
  const fat=validos.reduce((s,p)=>s+p.valor,0),un=validos.reduce((s,p)=>s+p.unidades,0);
  return res.status(200).json({conectado:true,atualizadoEm:new Date().toISOString(),conta:me.nickname,vendas:{totalPedidos:validos.length,faturamento:Math.round(fat*100)/100,unidades:un,ticketMedio:validos.length?Math.round((fat/validos.length)*100)/100:0,pedidos:lista.slice(0,20)},anuncios:{total:(anuncios.paging&&anuncios.paging.total)||0},perguntas:{pendentes:perguntas.total||0},financeiro:{faturamentoUltimosPedidos:Math.round(fat*100)/100}});
 }catch(e){return res.status(200).json({conectado:false,motivo:"erro_api_ml",detalhe:e.message});}
};
