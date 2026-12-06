import f from"fs";
let{MAKEFUN_INPUT_DIR:Q,MAKEFUN_OUTPUT_DIR:W}=process.env,n=f.readdirSync(Q)[0],D=0,R=JSON.parse(f.readFileSync(Q+"/"+n)).games.flatMap(g=>{let v=g.daily_visits.slice(-g.days_since_release),a=v[0],b=v[v.length-1];D+=b-.9*a;let p=g.visits+v.slice(-3).reduce((x,y)=>x+y,0)*10*b/a;return!v.some((x,i)=>i&&x>3*v[i-1])&&g.avg_session_min>=8&&g.favorites*33>g.visits&&g.visits<25e3&&p>77e3?[[p,g.id]]:[]});
f.writeFileSync(W+"/"+n.slice(0,-2)+"out",JSON.stringify(D<0?[]:R.sort((x,y)=>y[0]-x[0]).slice(0,10).map(x=>x[1])));
