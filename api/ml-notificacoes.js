
const {kv}=require("./_ml");
module.exports=async(req,res)=>{
 if(req.method==="GET")return res.status(200).json({ok:true,servico:"ml-notificacoes",mensagem:"Endpoint de notificacoes do Mercado Livre ativo."});
 let aviso=req.body||{};if(typeof aviso==="string"){try{aviso=JSON.parse(aviso);}catch(e){aviso={};}}
 try{await kv(["SET","ml:aviso:"+Date.now(),JSON.stringify({recebidoEm:new Date().toISOString(),topico:aviso.topic||null,recurso:aviso.resource||null,usuario:aviso.user_id||null})]);}catch(e){}
 return res.status(200).json({ok:true});
};
