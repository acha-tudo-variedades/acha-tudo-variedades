
const http=require("http"),fs=require("fs"),path=require("path"),url=require("url");
const routes={
 "/api/ml-auth":require("./api/ml-auth"),
 "/api/ml-callback":require("./api/ml-callback"),
 "/api/ml-dados":require("./api/ml-dados"),
 "/api/ml-notificacoes":require("./api/ml-notificacoes"),
 "/api/oportunidades":require("./api/oportunidades"),
};
const types={".html":"text/html; charset=utf-8",".css":"text/css",".js":"text/javascript",".jpg":"image/jpeg",".png":"image/png"};
const server=http.createServer((req,res)=>{
 const u=url.parse(req.url,true);req.query=u.query;
 res.status=(c)=>{res.statusCode=c;return res;};
 res.json=(o)=>{res.setHeader("Content-Type","application/json");res.end(JSON.stringify(o));return res;};
 if(routes[u.pathname]){
   let body="";req.on("data",d=>body+=d);req.on("end",()=>{try{req.body=body?JSON.parse(body):{};}catch(e){req.body={};}
     Promise.resolve(routes[u.pathname](req,res)).catch(e=>{res.statusCode=500;res.end(JSON.stringify({erro:e.message}));});});
   return;
 }
 let file=u.pathname==="/"?"index.html":u.pathname.slice(1);
 if(file.includes("..")){res.statusCode=403;return res.end("negado");}
 const fp=path.join(__dirname,file);
 fs.readFile(fp,(e,data)=>{if(e){res.statusCode=404;return res.end("nao encontrado");}
   res.setHeader("Content-Type",types[path.extname(fp)]||"application/octet-stream");res.end(data);});
});
server.listen(process.env.PORT||3000,()=>console.log("Acha Tudo Variedades no ar"));
