
const {crypto,b64url,origin}=require("./_ml");
module.exports=(req,res)=>{
 if(!process.env.ML_CLIENT_ID)return res.status(200).json({conectado:false,motivo:"Falta configurar ML_CLIENT_ID e ML_CLIENT_SECRET na Vercel."});
 const verifier=b64url(crypto.randomBytes(48));
 const challenge=b64url(crypto.createHash("sha256").update(verifier).digest());
 const state=b64url(crypto.randomBytes(16));
 const url="https://auth.mercadolivre.com.br/authorization?response_type=code&client_id="+encodeURIComponent((process.env.ML_CLIENT_ID||"").trim())+"&redirect_uri="+encodeURIComponent(origin(req)+"/api/ml-callback")+"&state="+state+"&code_challenge="+challenge+"&code_challenge_method=S256";
 const o="; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600";
 res.setHeader("Set-Cookie",["ml_verifier="+verifier+o,"ml_state="+state+o]);
 res.writeHead(302,{Location:url,"Cache-Control":"no-store"});res.end();
};
