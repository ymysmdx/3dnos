const UPSTREAM='https://three-days-no-sleep-backend.onlydonething.workers.dev/api/admin';
export default {
  async fetch(request, env){
    const url=new URL(request.url);
    if(url.pathname==='/api/admin'){
      if(request.method==='OPTIONS')return new Response(null,{status:204,headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type'}});
      if(request.method!=='POST')return new Response(JSON.stringify({ok:false,error:'此接口只支持 POST 请求'}),{status:405,headers:{'Content-Type':'application/json; charset=utf-8'}});
      const body=await request.text();
      const up=await fetch(UPSTREAM,{method:'POST',headers:{'Content-Type':request.headers.get('Content-Type')||'application/json'},body});
      return new Response(await up.arrayBuffer(),{status:up.status,headers:{'Content-Type':up.headers.get('Content-Type')||'application/json; charset=utf-8','Cache-Control':'no-store'}});
    }
    return env.ASSETS.fetch(request);
  }
};
