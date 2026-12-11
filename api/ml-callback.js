
const {trocarToken,salvarTokens,origin}=require("./_ml");
function pagina(res,o,t,x){res.status(200).setHeader("Content-Type","text/html; charset=utf-8");res.end("<!doctype html><html lang='pt-BR'><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>"+t+"</title><body style='font-family:sans-serif;padding:24px;max-width:520px;margin:auto'><h1>"+t+"</h1><p>"+x+"</p><p><a href='"+o+"'>Voltar para o aplicativo Acha Tudo Variedades</a></p></body></html>");}
module.exports=async(req,res)=>{
 const o=origin(req),q=req.query||{};
 if(q.error)return pagina(res,o,"Autorizacao cancelada","O Mercado Livre retornou: "+q.error+". Tente de novo pelo botao Conectar.");
 if(!q.code)return pagina(res,o,"Faltou o codigo","Tente de novo pelo botao Conectar no aplicativo.");
 const cookies={};(req.headers.cookie||"").split(";").forEach(c=>{const i=c.indexOf("=");if(i>0)cookies[c.slice(0,i).trim()]=c.slice(i+1).trim();});
 if(!cookies.ml_state||cookies.ml_state!==q.state)return pagina(res,o,"Sessao expirada","Volte ao aplicativo e toque em Conectar Mercado Livre de novo.");
 try{
  const t=await trocarToken({grant_type:"authorization_code",code:q.code,redirect_uri:o+"/api/ml-callback",code_verifier:cookies.ml_verifier||""});
  const ok=await salvarTokens(t);
  if(!ok)return pagina(res,o,"Quase la","Autorizacao recebida, mas o armazenamento (Upstash/KV) nao respondeu. Avise o suporte do aplicativo.");
  return pagina(res,o,"Mercado Livre conectado!","Sua loja VINICIUSOSMAZIVIERO foi autorizada. Volte ao aplicativo e toque em Atualizar.");
 }catch(e){return pagina(res,o,"Nao foi possivel conectar","Erro ("+e.message+"). Confira o Redirect URI "+o+"/api/ml-callback no Mercado Livre e tente de novo.");}
};
