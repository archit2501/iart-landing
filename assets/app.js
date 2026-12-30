(()=>{var OS=Object.defineProperty;var FS=(r,e,t)=>e in r?OS(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var Oe=(r,e,t)=>FS(r,typeof e!="symbol"?e+"":e,t);function kr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function e0(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var pn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},ul={duration:.5,overwrite:!1,delay:0},Cd,Ci,Ht,Bn=1e8,Nt=1/Bn,yd=Math.PI*2,US=yd/4,BS=0,t0=Math.sqrt,kS=Math.cos,zS=Math.sin,mi=function(e){return typeof e=="string"},ei=function(e){return typeof e=="function"},Vr=function(e){return typeof e=="number"},fh=function(e){return typeof e>"u"},vr=function(e){return typeof e=="object"},dn=function(e){return e!==!1},Rd=function(){return typeof window<"u"},th=function(e){return ei(e)||mi(e)},i0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Ui=Array.isArray,VS=/random\([^)]+\)/g,GS=/,\s*/g,Yg=/(?:-?\.?\d|\.)+/gi,Pd=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,so=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,dd=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Id=/[+-]=-?[.\d]+/,HS=/[^,'"\[\]\s]+/gi,WS=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,qt,_r,Sd,Ld,Mn={},sh={},n0,r0=function(e){return(sh=Yo(e,Mn))&&Bi},dh=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},fl=function(e,t){return!t&&console.warn(e)},s0=function(e,t){return e&&(Mn[e]=t)&&sh&&(sh[e]=t)||Mn},dl=function(){return 0},XS={suppressEvents:!0,isStart:!0,kill:!1},ih={suppressEvents:!0,kill:!1},YS={suppressEvents:!0},Dd={},vs=[],Md={},o0,un={},pd={},qg=30,nh=[],Nd="",Od=function(e){var t=e[0],i,n;if(vr(t)||ei(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(n=nh.length;n--&&!nh[n].targetTest(t););i=nh[n]}for(n=e.length;n--;)e[n]&&(e[n]._gsap||(e[n]._gsap=new kd(e[n],i)))||e.splice(n,1);return e},ys=function(e){return e._gsap||Od(kn(e))[0]._gsap},Fd=function(e,t,i){return(i=e[t])&&ei(i)?e[t]():fh(i)&&e.getAttribute&&e.getAttribute(t)||i},Ki=function(e,t){return(e=e.split(",")).forEach(t)||e},ti=function(e){return Math.round(e*1e5)/1e5||0},Yt=function(e){return Math.round(e*1e7)/1e7||0},oo=function(e,t){var i=t.charAt(0),n=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+n:i==="-"?e-n:i==="*"?e*n:e/n},qS=function(e,t){for(var i=t.length,n=0;e.indexOf(t[n])<0&&++n<i;);return n<i},oh=function(){var e=vs.length,t=vs.slice(0),i,n;for(Md={},vs.length=0,i=0;i<e;i++)n=t[i],n&&n._lazy&&(n.render(n._lazy[0],n._lazy[1],!0)._lazy=0)},Ud=function(e){return!!(e._initted||e._startAt||e.add)},a0=function(e,t,i,n){vs.length&&!Ci&&oh(),e.render(t,i,n||!!(Ci&&t<0&&Ud(e))),vs.length&&!Ci&&oh()},l0=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(HS).length<2?t:mi(e)?e.trim():e},c0=function(e){return e},bn=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},ZS=function(e){return function(t,i){for(var n in i)n in t||n==="duration"&&e||n==="ease"||(t[n]=i[n])}},Yo=function(e,t){for(var i in t)e[i]=t[i];return e},Zg=function r(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=vr(t[i])?r(e[i]||(e[i]={}),t[i]):t[i]);return e},ah=function(e,t){var i={},n;for(n in e)n in t||(i[n]=e[n]);return i},ll=function(e){var t=e.parent||qt,i=e.keyframes?ZS(Ui(e.keyframes)):bn;if(dn(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},$S=function(e,t){for(var i=e.length,n=i===t.length;n&&i--&&e[i]===t[i];);return i<0},h0=function(e,t,i,n,s){i===void 0&&(i="_first"),n===void 0&&(n="_last");var o=e[n],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[n]=t,t._prev=o,t.parent=t._dp=e,t},ph=function(e,t,i,n){i===void 0&&(i="_first"),n===void 0&&(n="_last");var s=t._prev,o=t._next;s?s._next=o:e[i]===t&&(e[i]=o),o?o._prev=s:e[n]===t&&(e[n]=s),t._next=t._prev=t.parent=null},Ss=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},io=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},JS=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},bd=function(e,t,i,n){return e._startAt&&(Ci?e._startAt.revert(ih):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,n))},KS=function r(e){return!e||e._ts&&r(e.parent)},$g=function(e){return e._repeat?qo(e._tTime,e=e.duration()+e._rDelay)*e:0},qo=function(e,t){var i=Math.floor(e=Yt(e/t));return e&&i===e?i-1:i},lh=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},mh=function(e){return e._end=Yt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Nt)||0))},gh=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Yt(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),mh(e),i._dirty||io(i,e)),e},u0=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=lh(e.rawTime(),t),(!t._dur||_l(0,t.totalDuration(),i)-t._tTime>Nt)&&t.render(i,!0)),io(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-Nt}},xr=function(e,t,i,n){return t.parent&&Ss(t),t._start=Yt((Vr(i)?i:!i&&ch(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==qt?Un(e,i,t):e._time)+t._delay),t._end=Yt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),h0(e,t,"_first","_last",e._sort?"_start":0),ch(t)||(e._recent=t),n||u0(e,t),e._ts<0&&gh(e,e._tTime),e},f0=function(e,t){return(Mn.ScrollTrigger||dh("scrollTrigger",t))&&Mn.ScrollTrigger.create(t,e)},d0=function(e,t,i,n,s){if(Gd(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!Ci&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&o0!==fn.frame)return vs.push(e),e._lazy=[s,n],1},QS=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},ch=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},jS=function(e,t,i,n){var s=e.ratio,o=t<0||!t&&(!e._start&&QS(e)&&!(!e._initted&&ch(e))||(e._ts<0||e._dp._ts<0)&&!ch(e))?0:1,a=e._rDelay,l=0,c,u,f;if(a&&e._repeat&&(l=_l(0,e._tDur,t),u=qo(l,a),e._yoyo&&u&1&&(o=1-o),u!==qo(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||Ci||n||e._zTime===Nt||!t&&e._zTime){if(!e._initted&&d0(e,t,n,i,l))return;for(f=e._zTime,e._zTime=t||(i?Nt:0),i||(i=t&&!f),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&bd(e,t,i,!0),e._onUpdate&&!i&&Sn(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&Sn(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Ss(e,1),!i&&!Ci&&(Sn(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},eM=function(e,t,i){var n;if(i>t)for(n=e._first;n&&n._start<=i;){if(n.data==="isPause"&&n._start>t)return n;n=n._next}else for(n=e._last;n&&n._start>=i;){if(n.data==="isPause"&&n._start<t)return n;n=n._prev}},Zo=function(e,t,i,n){var s=e._repeat,o=Yt(t)||0,a=e._tTime/e._tDur;return a&&!n&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Yt(o*(s+1)+e._rDelay*s):o,a>0&&!n&&gh(e,e._tTime=e._tDur*a),e.parent&&mh(e),i||io(e.parent,e),e},Jg=function(e){return e instanceof Fi?io(e):Zo(e,e._dur)},tM={_start:0,endTime:dl,totalDuration:dl},Un=function r(e,t,i){var n=e.labels,s=e._recent||tM,o=e.duration()>=Bn?s.endTime(!1):e._dur,a,l,c;return mi(t)&&(isNaN(t)||t in n)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:i).totalDuration()/100:1)):a<0?(t in n||(n[t]=o),n[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&i&&(l=l/100*(Ui(i)?i[0]:i).totalDuration()),a>1?r(e,t.substr(0,a-1),i)+l:o+l)):t==null?o:+t},cl=function(e,t,i){var n=Vr(t[1]),s=(n?2:1)+(e<2?0:1),o=t[s],a,l;if(n&&(o.duration=t[1]),o.parent=i,e){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=dn(l.vars.inherit)&&l.parent;o.immediateRender=dn(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new ni(t[0],o,t[s+1])},Ms=function(e,t){return e||e===0?t(e):t},_l=function(e,t,i){return i<e?e:i>t?t:i},Ri=function(e,t){return!mi(e)||!(t=WS.exec(e))?"":t[1]},iM=function(e,t,i){return Ms(i,function(n){return _l(e,t,n)})},wd=[].slice,p0=function(e,t){return e&&vr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&vr(e[0]))&&!e.nodeType&&e!==_r},nM=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(n){var s;return mi(n)&&!t||p0(n,1)?(s=i).push.apply(s,kn(n)):i.push(n)})||i},kn=function(e,t,i){return Ht&&!t&&Ht.selector?Ht.selector(e):mi(e)&&!i&&(Sd||!$o())?wd.call((t||Ld).querySelectorAll(e),0):Ui(e)?nM(e,i):p0(e)?wd.call(e,0):e?[e]:[]},Td=function(e){return e=kn(e)[0]||fl("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return kn(t,i.querySelectorAll?i:i===e?fl("Invalid scope")||Ld.createElement("div"):e)}},m0=function(e){return e.sort(function(){return .5-Math.random()})},g0=function(e){if(ei(e))return e;var t=vr(e)?e:{each:e},i=no(t.ease),n=t.from||0,s=parseFloat(t.base)||0,o={},a=n>0&&n<1,l=isNaN(n)||a,c=t.axis,u=n,f=n;return mi(n)?u=f={center:.5,edges:.5,end:1}[n]||0:!a&&l&&(u=n[0],f=n[1]),function(d,h,m){var g=(m||t).length,p=o[g],_,v,T,y,S,M,x,b,R;if(!p){if(R=t.grid==="auto"?0:(t.grid||[1,Bn])[1],!R){for(x=-Bn;x<(x=m[R++].getBoundingClientRect().left)&&R<g;);R<g&&R--}for(p=o[g]=[],_=l?Math.min(R,g)*u-.5:n%R,v=R===Bn?0:l?g*f/R-.5:n/R|0,x=0,b=Bn,M=0;M<g;M++)T=M%R-_,y=v-(M/R|0),p[M]=S=c?Math.abs(c==="y"?y:T):t0(T*T+y*y),S>x&&(x=S),S<b&&(b=S);n==="random"&&m0(p),p.max=x-b,p.min=b,p.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(R>g?g-1:c?c==="y"?g/R:R:Math.max(R,g/R))||0)*(n==="edges"?-1:1),p.b=g<0?s-g:s,p.u=Ri(t.amount||t.each)||0,i=i&&g<0?gM(i):i}return g=(p[d]-p.min)/p.max||0,Yt(p.b+(i?i(g):g)*p.v)+p.u}},Ed=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var n=Yt(Math.round(parseFloat(i)/e)*e*t);return(n-n%1)/t+(Vr(i)?0:Ri(i))}},_0=function(e,t){var i=Ui(e),n,s;return!i&&vr(e)&&(n=i=e.radius||Bn,e.values?(e=kn(e.values),(s=!Vr(e[0]))&&(n*=n)):e=Ed(e.increment)),Ms(t,i?ei(e)?function(o){return s=e(o),Math.abs(s-o)<=n?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Bn,u=0,f=e.length,d,h;f--;)s?(d=e[f].x-a,h=e[f].y-l,d=d*d+h*h):d=Math.abs(e[f]-a),d<c&&(c=d,u=f);return u=!n||c<=n?e[u]:o,s||u===o||Vr(o)?u:u+Ri(o)}:Ed(e))},x0=function(e,t,i,n){return Ms(Ui(e)?!t:i===!0?!!(i=0):!n,function(){return Ui(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(n=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*n)/n})},rM=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(n){return t.reduce(function(s,o){return o(s)},n)}},sM=function(e,t){return function(i){return e(parseFloat(i))+(t||Ri(i))}},oM=function(e,t,i){return y0(e,t,0,1,i)},v0=function(e,t,i){return Ms(i,function(n){return e[~~t(n)]})},aM=function r(e,t,i){var n=t-e;return Ui(e)?v0(e,r(0,e.length),t):Ms(i,function(s){return(n+(s-e)%n)%n+e})},lM=function r(e,t,i){var n=t-e,s=n*2;return Ui(e)?v0(e,r(0,e.length-1),t):Ms(i,function(o){return o=(s+(o-e)%s)%s||0,e+(o>n?s-o:o)})},Jo=function(e){return e.replace(VS,function(t){var i=t.indexOf("[")+1,n=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(GS);return x0(i?n:+n[0],i?0:+n[1],+n[2]||1e-5)})},y0=function(e,t,i,n,s){var o=t-e,a=n-i;return Ms(s,function(l){return i+((l-e)/o*a||0)})},cM=function r(e,t,i,n){var s=isNaN(e+t)?0:function(h){return(1-h)*e+h*t};if(!s){var o=mi(e),a={},l,c,u,f,d;if(i===!0&&(n=1)&&(i=null),o)e={p:e},t={p:t};else if(Ui(e)&&!Ui(t)){for(u=[],f=e.length,d=f-2,c=1;c<f;c++)u.push(r(e[c-1],e[c]));f--,s=function(m){m*=f;var g=Math.min(d,~~m);return u[g](m-g)},i=t}else n||(e=Yo(Ui(e)?[]:{},e));if(!u){for(l in t)zd.call(a,e,l,"get",t[l]);s=function(m){return Xd(m,a)||(o?e.p:e)}}}return Ms(i,s)},Kg=function(e,t,i){var n=e.labels,s=Bn,o,a,l;for(o in n)a=n[o]-t,a<0==!!i&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},Sn=function(e,t,i){var n=e.vars,s=n[t],o=Ht,a=e._ctx,l,c,u;if(s)return l=n[t+"Params"],c=n.callbackScope||e,i&&vs.length&&oh(),a&&(Ht=a),u=l?s.apply(c,l):s.call(c),Ht=o,u},ol=function(e){return Ss(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Ci),e.progress()<1&&Sn(e,"onInterrupt"),e},Xo,S0=[],M0=function(e){if(e)if(e=!e.name&&e.default||e,Rd()||e.headless){var t=e.name,i=ei(e),n=t&&!i&&e.init?function(){this._props=[]}:e,s={init:dl,render:Xd,add:zd,kill:EM,modifier:TM,rawVars:0},o={targetTest:0,get:0,getSetter:_h,aliases:{},register:0};if($o(),e!==n){if(un[t])return;bn(n,bn(ah(e,s),o)),Yo(n.prototype,Yo(s,ah(e,o))),un[n.prop=t]=n,e.targetTest&&(nh.push(n),Dd[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}s0(t,n),e.register&&e.register(Bi,n,Qi)}else S0.push(e)},Bt=255,al={aqua:[0,Bt,Bt],lime:[0,Bt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Bt],navy:[0,0,128],white:[Bt,Bt,Bt],olive:[128,128,0],yellow:[Bt,Bt,0],orange:[Bt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Bt,0,0],pink:[Bt,192,203],cyan:[0,Bt,Bt],transparent:[Bt,Bt,Bt,0]},md=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*Bt+.5|0},b0=function(e,t,i){var n=e?Vr(e)?[e>>16,e>>8&Bt,e&Bt]:0:al.black,s,o,a,l,c,u,f,d,h,m;if(!n){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),al[e])n=al[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return n=parseInt(e.substr(1,6),16),[n>>16,n>>8&Bt,n&Bt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),n=[e>>16,e>>8&Bt,e&Bt]}else if(e.substr(0,3)==="hsl"){if(n=m=e.match(Yg),!t)l=+n[0]%360/360,c=+n[1]/100,u=+n[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,n.length>3&&(n[3]*=1),n[0]=md(l+1/3,s,o),n[1]=md(l,s,o),n[2]=md(l-1/3,s,o);else if(~e.indexOf("="))return n=e.match(Pd),i&&n.length<4&&(n[3]=1),n}else n=e.match(Yg)||al.transparent;n=n.map(Number)}return t&&!m&&(s=n[0]/Bt,o=n[1]/Bt,a=n[2]/Bt,f=Math.max(s,o,a),d=Math.min(s,o,a),u=(f+d)/2,f===d?l=c=0:(h=f-d,c=u>.5?h/(2-f-d):h/(f+d),l=f===s?(o-a)/h+(o<a?6:0):f===o?(a-s)/h+2:(s-o)/h+4,l*=60),n[0]=~~(l+.5),n[1]=~~(c*100+.5),n[2]=~~(u*100+.5)),i&&n.length<4&&(n[3]=1),n},w0=function(e){var t=[],i=[],n=-1;return e.split(zr).forEach(function(s){var o=s.match(so)||[];t.push.apply(t,o),i.push(n+=o.length+1)}),t.c=i,t},Qg=function(e,t,i){var n="",s=(e+n).match(zr),o=t?"hsla(":"rgba(",a=0,l,c,u,f;if(!s)return e;if(s=s.map(function(d){return(d=b0(d,t,1))&&o+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),i&&(u=w0(e),l=i.c,l.join(n)!==u.c.join(n)))for(c=e.replace(zr,"1").split(so),f=c.length-1;a<f;a++)n+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:i).shift());if(!c)for(c=e.split(zr),f=c.length-1;a<f;a++)n+=c[a]+s[a];return n+c[f]},zr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in al)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),hM=/hsl[a]?\(/,Bd=function(e){var t=e.join(" "),i;if(zr.lastIndex=0,zr.test(t))return i=hM.test(t),e[1]=Qg(e[1],i),e[0]=Qg(e[0],i,w0(e[1])),!0},pl,fn=(function(){var r=Date.now,e=500,t=33,i=r(),n=i,s=1e3/240,o=s,a=[],l,c,u,f,d,h,m=function g(p){var _=r()-n,v=p===!0,T,y,S,M;if((_>e||_<0)&&(i+=_-t),n+=_,S=n-i,T=S-o,(T>0||v)&&(M=++f.frame,d=S-f.time*1e3,f.time=S=S/1e3,o+=T+(T>=s?0:s-T),y=1),v||(l=c(g)),y)for(h=0;h<a.length;h++)a[h](S,d,M,p)};return f={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){n0&&(!Sd&&Rd()&&(_r=Sd=window,Ld=_r.document||{},Mn.gsap=Bi,(_r.gsapVersions||(_r.gsapVersions=[])).push(Bi.version),r0(sh||_r.GreenSockGlobals||!_r.gsap&&_r||{}),S0.forEach(M0)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(p){return setTimeout(p,o-f.time*1e3+1|0)},pl=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),pl=0,c=dl},lagSmoothing:function(p,_){e=p||1/0,t=Math.min(_||33,e)},fps:function(p){s=1e3/(p||240),o=f.time*1e3+s},add:function(p,_,v){var T=_?function(y,S,M,x){p(y,S,M,x),f.remove(T)}:p;return f.remove(p),a[v?"unshift":"push"](T),$o(),T},remove:function(p,_){~(_=a.indexOf(p))&&a.splice(_,1)&&h>=_&&h--},_listeners:a},f})(),$o=function(){return!pl&&fn.wake()},Mt={},uM=/^[\d.\-M][\d.\-,\s]/,fM=/["']/g,dM=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),n=i[0],s=1,o=i.length,a,l,c;s<o;s++)l=i[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[n]=isNaN(c)?c.replace(fM,"").trim():+c,n=l.substr(a+1).trim();return t},pM=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),n=e.indexOf("(",t);return e.substring(t,~n&&n<i?e.indexOf(")",i+1):i)},mM=function(e){var t=(e+"").split("("),i=Mt[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[dM(t[1])]:pM(e).split(",").map(l0)):Mt._CE&&uM.test(e)?Mt._CE("",e):i},gM=function(e){return function(t){return 1-e(1-t)}},no=function(e,t){return e&&(ei(e)?e:Mt[e]||mM(e))||t},ao=function(e,t,i,n){i===void 0&&(i=function(l){return 1-t(1-l)}),n===void 0&&(n=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:n},o;return Ki(e,function(a){Mt[a]=Mn[a]=s,Mt[o=a.toLowerCase()]=i;for(var l in s)Mt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Mt[a+"."+l]=s[l]}),s},T0=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},gd=function r(e,t,i){var n=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),o=s/yd*(Math.asin(1/n)||0),a=function(u){return u===1?1:n*Math.pow(2,-10*u)*zS((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:T0(a);return s=yd/s,l.config=function(c,u){return r(e,c,u)},l},_d=function r(e,t){t===void 0&&(t=1.70158);var i=function(o){return o?--o*o*((t+1)*o+t)+1:0},n=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:T0(i);return n.config=function(s){return r(e,s)},n};Ki("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;ao(r+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});Mt.Linear.easeNone=Mt.none=Mt.Linear.easeIn;ao("Elastic",gd("in"),gd("out"),gd());(function(r,e){var t=1/e,i=2*t,n=2.5*t,s=function(a){return a<t?r*a*a:a<i?r*Math.pow(a-1.5/e,2)+.75:a<n?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};ao("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);ao("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});ao("Circ",function(r){return-(t0(1-r*r)-1)});ao("Sine",function(r){return r===1?1:-kS(r*US)+1});ao("Back",_d("in"),_d("out"),_d());Mt.SteppedEase=Mt.steps=Mn.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,n=e+(t?0:1),s=t?1:0,o=1-Nt;return function(a){return((n*_l(0,o,a)|0)+s)*i}}};ul.ease=Mt["quad.out"];Ki("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Nd+=r+","+r+"Params,"});var kd=function(e,t){this.id=BS++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Fd,this.set=t?t.getSetter:_h},ml=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Zo(this,+t.duration,1,1),this.data=t.data,Ht&&(this._ctx=Ht,Ht.data.push(this)),pl||fn.wake()}var e=r.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,Zo(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,n){if($o(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(gh(this,i),!s._dp||s.parent||u0(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&xr(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!n||this._initted&&Math.abs(this._zTime)===Nt||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),a0(this,i,n)),this},e.time=function(i,n){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+$g(this))%(this._dur+this._rDelay)||(i?this._dur:0),n):this._time},e.totalProgress=function(i,n){return arguments.length?this.totalTime(this.totalDuration()*i,n):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,n){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+$g(this),n):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,n){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,n):this._repeat?qo(this._tTime,s)+1:1},e.timeScale=function(i,n){if(!arguments.length)return this._rts===-Nt?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?lh(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Nt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(_l(-Math.abs(this._delay),a,s),n!==!1),mh(this),JS(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{$o(),this._ts=this._rts;var n=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Nt,o;if(s)for(this._tTime-=Nt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=n+Nt){s=!1;break}o=o._next}this.totalTime(n,s)}return this},e.startTime=function(i){if(arguments.length){this._start=Yt(i);var n=this.parent||this._dp;return n&&(n._sort||!this.parent)&&xr(n,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(dn(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var n=this.parent||this._dp;return n?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?lh(n.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=YS);var n=Ci;return Ci=i,Ud(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),Ci=n,this},e.globalTime=function(i){for(var n=this,s=arguments.length?i:n.rawTime();n;)s=n._start+s/(Math.abs(n._ts)||1),n=n._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Jg(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var n=this._time;return this._rDelay=i,Jg(this),n?this.time(n):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,n){return this.totalTime(Un(this,i),dn(n))},e.restart=function(i,n){return this.play().totalTime(i?-this._delay:0,dn(n)),this._dur||(this._zTime=-Nt),this},e.play=function(i,n){return i!=null&&this.seek(i,n),this.reversed(!1).paused(!1)},e.reverse=function(i,n){return i!=null&&this.seek(i||this.totalDuration(),n),this.reversed(!0).paused(!1)},e.pause=function(i,n){return i!=null&&this.seek(i,n),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Nt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Nt,this},e.isActive=function(){var i=this.parent||this._dp,n=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=n&&s<this.endTime(!0)-Nt)},e.eventCallback=function(i,n,s){var o=this.vars;return arguments.length>1?(n?(o[i]=n,s&&(o[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=n)):delete o[i],this):o[i]},e.then=function(i){var n=this,s=n._prom;return new Promise(function(o){var a=ei(i)?i:c0,l=function(){var u=n.then;n.then=null,s&&s(),ei(a)&&(a=a(n))&&(a.then||a===n)&&(n.then=u),o(a),n.then=u};n._initted&&n.totalProgress()===1&&n._ts>=0||!n._tTime&&n._ts<0?l():n._prom=l})},e.kill=function(){ol(this)},r})();bn(ml.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Nt,_prom:0,_ps:!1,_rts:1});var Fi=(function(r){e0(e,r);function e(i,n){var s;return i===void 0&&(i={}),s=r.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=dn(i.sortChildren),qt&&xr(i.parent||qt,kr(s),n),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&f0(kr(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(n,s,o){return cl(0,arguments,this),this},t.from=function(n,s,o){return cl(1,arguments,this),this},t.fromTo=function(n,s,o,a){return cl(2,arguments,this),this},t.set=function(n,s,o){return s.duration=0,s.parent=this,ll(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new ni(n,s,Un(this,o),1),this},t.call=function(n,s,o){return xr(this,ni.delayedCall(0,n,s),o)},t.staggerTo=function(n,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new ni(n,o,Un(this,l)),this},t.staggerFrom=function(n,s,o,a,l,c,u){return o.runBackwards=1,ll(o).immediateRender=dn(o.immediateRender),this.staggerTo(n,s,o,a,l,c,u)},t.staggerFromTo=function(n,s,o,a,l,c,u,f){return a.startAt=o,ll(a).immediateRender=dn(a.immediateRender),this.staggerTo(n,s,a,l,c,u,f)},t.render=function(n,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=n<=0?0:Yt(n),f=this._zTime<0!=n<0&&(this._initted||!c),d,h,m,g,p,_,v,T,y,S,M,x;if(this!==qt&&u>l&&n>=0&&(u=l),u!==this._tTime||o||f){if(a!==this._time&&c&&(u+=this._time-a,n+=this._time-a),d=u,y=this._start,T=this._ts,_=!T,f&&(c||(a=this._zTime),(n||!s)&&(this._zTime=n)),this._repeat){if(M=this._yoyo,p=c+this._rDelay,this._repeat<-1&&n<0)return this.totalTime(p*100+n,s,o);if(d=Yt(u%p),u===l?(g=this._repeat,d=c):(S=Yt(u/p),g=~~S,g&&g===S&&(d=c,g--),d>c&&(d=c)),S=qo(this._tTime,p),!a&&this._tTime&&S!==g&&this._tTime-S*p-this._dur<=0&&(S=g),M&&g&1&&(d=c-d,x=1),g!==S&&!this._lock){var b=M&&S&1,R=b===(M&&g&1);if(g<S&&(b=!b),a=b?0:u%c?c:u,this._lock=1,this.render(a||(x?0:Yt(g*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&Sn(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,S=g),a&&a!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,R&&(this._lock=2,a=b?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=eM(this,Yt(a),Yt(d)),v&&(u-=d-(d=v._start))),this._tTime=u,this._time=d,this._act=!!T,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=n,a=0),!a&&u&&c&&!s&&!S&&(Sn(this,"onStart"),this._tTime!==u))return this;if(d>=a&&n>=0)for(h=this._first;h;){if(m=h._next,(h._act||d>=h._start)&&h._ts&&v!==h){if(h.parent!==this)return this.render(n,s,o);if(h.render(h._ts>0?(d-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(d-h._start)*h._ts,s,o),d!==this._time||!this._ts&&!_){v=0,m&&(u+=this._zTime=-Nt);break}}h=m}else{h=this._last;for(var A=n<0?n:d;h;){if(m=h._prev,(h._act||A<=h._end)&&h._ts&&v!==h){if(h.parent!==this)return this.render(n,s,o);if(h.render(h._ts>0?(A-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(A-h._start)*h._ts,s,o||Ci&&Ud(h)),d!==this._time||!this._ts&&!_){v=0,m&&(u+=this._zTime=A?-Nt:Nt);break}}h=m}}if(v&&!s&&(this.pause(),v.render(d>=a?0:-Nt)._zTime=d>=a?1:-1,this._ts))return this._start=y,mh(this),this.render(n,s,o);this._onUpdate&&!s&&Sn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(y===this._start||Math.abs(T)!==Math.abs(this._ts))&&(this._lock||((n||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Ss(this,1),!s&&!(n<0&&!a)&&(u||a||!l)&&(Sn(this,u===l&&n>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(n,s){var o=this;if(Vr(s)||(s=Un(this,s,n)),!(n instanceof ml)){if(Ui(n))return n.forEach(function(a){return o.add(a,s)}),this;if(mi(n))return this.addLabel(n,s);if(ei(n))n=ni.delayedCall(0,n);else return this}return this!==n?xr(this,n,s):this},t.getChildren=function(n,s,o,a){n===void 0&&(n=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Bn);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof ni?s&&l.push(c):(o&&l.push(c),n&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(n){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===n)return s[o]},t.remove=function(n){return mi(n)?this.removeLabel(n):ei(n)?this.killTweensOf(n):(n.parent===this&&ph(this,n),n===this._recent&&(this._recent=this._last),io(this))},t.totalTime=function(n,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Yt(fn.time-(this._ts>0?n/this._ts:(this.totalDuration()-n)/-this._ts))),r.prototype.totalTime.call(this,n,s),this._forcing=0,this):this._tTime},t.addLabel=function(n,s){return this.labels[n]=Un(this,s),this},t.removeLabel=function(n){return delete this.labels[n],this},t.addPause=function(n,s,o){var a=ni.delayedCall(0,s||dl,o);return a.data="isPause",this._hasPause=1,xr(this,a,Un(this,n))},t.removePause=function(n){var s=this._first;for(n=Un(this,n);s;)s._start===n&&s.data==="isPause"&&Ss(s),s=s._next},t.killTweensOf=function(n,s,o){for(var a=this.getTweensOf(n,o),l=a.length;l--;)xs!==a[l]&&a[l].kill(n,s);return this},t.getTweensOf=function(n,s){for(var o=[],a=kn(n),l=this._first,c=Vr(s),u;l;)l instanceof ni?qS(l._targets,a)&&(c?(!xs||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(n,s){s=s||{};var o=this,a=Un(o,n),l=s,c=l.startAt,u=l.onStart,f=l.onStartParams,d=l.immediateRender,h,m=ni.to(o,bn({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Nt,onStart:function(){if(o.pause(),!h){var p=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());m._dur!==p&&Zo(m,p,0,1).render(m._time,!0,!0),h=1}u&&u.apply(m,f||[])}},s));return d?m.render(0):m},t.tweenFromTo=function(n,s,o){return this.tweenTo(s,bn({startAt:{time:Un(this,n)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(n){return n===void 0&&(n=this._time),Kg(this,Un(this,n))},t.previousLabel=function(n){return n===void 0&&(n=this._time),Kg(this,Un(this,n),1)},t.currentLabel=function(n){return arguments.length?this.seek(n,!0):this.previousLabel(this._time+Nt)},t.shiftChildren=function(n,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(n=Yt(n);a;)a._start>=o&&(a._start+=n,a._end+=n),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=n);return io(this)},t.invalidate=function(n){var s=this._first;for(this._lock=0;s;)s.invalidate(n),s=s._next;return r.prototype.invalidate.call(this,n)},t.clear=function(n){n===void 0&&(n=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),n&&(this.labels={}),io(this)},t.totalDuration=function(n){var s=0,o=this,a=o._last,l=Bn,c,u,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-n:n));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,xr(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=Yt(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Zo(o,o===qt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(n){if(qt._ts&&(a0(qt,lh(n,qt)),o0=fn.frame),fn.frame>=qg){qg+=pn.autoSleep||120;var s=qt._first;if((!s||!s._ts)&&pn.autoSleep&&fn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||fn.sleep()}}},e})(ml);bn(Fi.prototype,{_lock:0,_hasPause:0,_forcing:0});var _M=function(e,t,i,n,s,o,a){var l=new Qi(this._pt,e,t,0,1,Wd,null,s),c=0,u=0,f,d,h,m,g,p,_,v;for(l.b=i,l.e=n,i+="",n+="",(_=~n.indexOf("random("))&&(n=Jo(n)),o&&(v=[i,n],o(v,e,t),i=v[0],n=v[1]),d=i.match(dd)||[];f=dd.exec(n);)m=f[0],g=n.substring(c,f.index),h?h=(h+1)%5:g.substr(-5)==="rgba("&&(h=1),m!==d[u++]&&(p=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:p,c:m.charAt(1)==="="?oo(p,m)-p:parseFloat(m)-p,m:h&&h<4?Math.round:0},c=dd.lastIndex);return l.c=c<n.length?n.substring(c,n.length):"",l.fp=a,(Id.test(n)||_)&&(l.e=0),this._pt=l,l},zd=function(e,t,i,n,s,o,a,l,c,u){ei(n)&&(n=n(s||0,e,o));var f=e[t],d=i!=="get"?i:ei(f)?c?e[t.indexOf("set")||!ei(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():f,h=ei(f)?c?MM:A0:Hd,m;if(mi(n)&&(~n.indexOf("random(")&&(n=Jo(n)),n.charAt(1)==="="&&(m=oo(d,n)+(Ri(d)||0),(m||m===0)&&(n=m))),!u||d!==n||Ad)return!isNaN(d*n)&&n!==""?(m=new Qi(this._pt,e,t,+d||0,n-(d||0),typeof f=="boolean"?wM:C0,0,h),c&&(m.fp=c),a&&m.modifier(a,this,e),this._pt=m):(!f&&!(t in e)&&dh(t,n),_M.call(this,e,t,d,n,h,l||pn.stringFilter,c))},xM=function(e,t,i,n,s){if(ei(e)&&(e=hl(e,s,t,i,n)),!vr(e)||e.style&&e.nodeType||Ui(e)||i0(e))return mi(e)?hl(e,s,t,i,n):e;var o={},a;for(a in e)o[a]=hl(e[a],s,t,i,n);return o},Vd=function(e,t,i,n,s,o){var a,l,c,u;if(un[e]&&(a=new un[e]).init(s,a.rawVars?t[e]:xM(t[e],n,s,o,i),i,n,o)!==!1&&(i._pt=l=new Qi(i._pt,s,e,0,1,a.render,a,0,a.priority),i!==Xo))for(c=i._ptLookup[i._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},xs,Ad,Gd=function r(e,t,i){var n=e.vars,s=n.ease,o=n.startAt,a=n.immediateRender,l=n.lazy,c=n.onUpdate,u=n.runBackwards,f=n.yoyoEase,d=n.keyframes,h=n.autoRevert,m=e._dur,g=e._startAt,p=e._targets,_=e.parent,v=_&&_.data==="nested"?_.vars.targets:p,T=e._overwrite==="auto"&&!Cd,y=e.timeline,S=n.easeReverse||f,M,x,b,R,A,N,O,L,B,G,Y,U,j;if(y&&(!d||!s)&&(s="none"),e._ease=no(s,ul.ease),e._rEase=S&&(no(S)||e._ease),e._from=!y&&!!n.runBackwards,e._from&&(e.ratio=1),!y||d&&!n.stagger){if(L=p[0]?ys(p[0]).harness:0,U=L&&n[L.prop],M=ah(n,Dd),g&&(g._zTime<0&&g.progress(1),t<0&&u&&a&&!h?g.render(-1,!0):g.revert(u&&m?ih:XS),g._lazy=0),o){if(Ss(e._startAt=ni.set(p,bn({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!g&&dn(l),startAt:null,delay:0,onUpdate:c&&function(){return Sn(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Ci||!a&&!h)&&e._startAt.revert(ih),a&&m&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(u&&m&&!g){if(t&&(a=!1),b=bn({overwrite:!1,data:"isFromStart",lazy:a&&!g&&dn(l),immediateRender:a,stagger:0,parent:_},M),U&&(b[L.prop]=U),Ss(e._startAt=ni.set(p,b)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Ci?e._startAt.revert(ih):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,Nt,Nt);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&dn(l)||l&&!m,x=0;x<p.length;x++){if(A=p[x],O=A._gsap||Od(p)[x]._gsap,e._ptLookup[x]=G={},Md[O.id]&&vs.length&&oh(),Y=v===p?x:v.indexOf(A),L&&(B=new L).init(A,U||M,e,Y,v)!==!1&&(e._pt=R=new Qi(e._pt,A,B.name,0,1,B.render,B,0,B.priority),B._props.forEach(function(J){G[J]=R}),B.priority&&(N=1)),!L||U)for(b in M)un[b]&&(B=Vd(b,M,e,Y,A,v))?B.priority&&(N=1):G[b]=R=zd.call(e,A,b,"get",M[b],Y,v,0,n.stringFilter);e._op&&e._op[x]&&e.kill(A,e._op[x]),T&&e._pt&&(xs=e,qt.killTweensOf(A,G,e.globalTime(t)),j=!e.parent,xs=0),e._pt&&l&&(Md[O.id]=1)}N&&Yd(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!j,d&&t<=0&&y.render(Bn,!0,!0)},vM=function(e,t,i,n,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,f,d,h;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,h=e._targets.length;h--;){if(u=d[h][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Ad=1,e.vars[t]="+=0",Gd(e,a),Ad=0,l?fl(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(h=c.length;h--;)f=c[h],u=f._pt||f,u.s=(n||n===0)&&!s?n:u.s+(n||0)+o*u.c,u.c=i-u.s,f.e&&(f.e=ti(i)+Ri(f.e)),f.b&&(f.b=u.s+Ri(f.b))},yM=function(e,t){var i=e[0]?ys(e[0]).harness:0,n=i&&i.aliases,s,o,a,l;if(!n)return t;s=Yo({},t);for(o in n)if(o in s)for(l=n[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},SM=function(e,t,i,n){var s=t.ease||n||"power1.inOut",o,a;if(Ui(t))a=i[e]||(i[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},hl=function(e,t,i,n,s){return ei(e)?e.call(t,i,n,s):mi(e)&&~e.indexOf("random(")?Jo(e):e},hh=Nd+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",E0={};Ki(hh+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return E0[r]=1});hh=hh.split(",");var ni=(function(r){e0(e,r);function e(i,n,s,o){var a;typeof n=="number"&&(s.duration=n,n=s,s=null),a=r.call(this,o?n:ll(n))||this;var l=a.vars,c=l.duration,u=l.delay,f=l.immediateRender,d=l.stagger,h=l.overwrite,m=l.keyframes,g=l.defaults,p=l.scrollTrigger,_=n.parent||qt,v=(Ui(i)||i0(i)?Vr(i[0]):"length"in n)?[i]:kn(i),T,y,S,M,x,b,R,A;if(a._targets=v.length?Od(v):fl("GSAP target "+i+" not found. https://gsap.com",!pn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=h,m||d||th(c)||th(u)){n=a.vars;var N=n.easeReverse||n.yoyoEase;if(T=a.timeline=new Fi({data:"nested",defaults:g||{},targets:_&&_.data==="nested"?_.vars.targets:v}),T.kill(),T.parent=T._dp=kr(a),T._start=0,d||th(c)||th(u)){if(M=v.length,R=d&&g0(d),vr(d))for(x in d)~hh.indexOf(x)&&(A||(A={}),A[x]=d[x]);for(y=0;y<M;y++)S=ah(n,E0),S.stagger=0,N&&(S.easeReverse=N),A&&Yo(S,A),b=v[y],S.duration=+hl(c,kr(a),y,b,v),S.delay=(+hl(u,kr(a),y,b,v)||0)-a._delay,!d&&M===1&&S.delay&&(a._delay=u=S.delay,a._start+=u,S.delay=0),T.to(b,S,R?R(y,b,v):0),T._ease=Mt.none;T.duration()?c=u=0:a.timeline=0}else if(m){ll(bn(T.vars.defaults,{ease:"none"})),T._ease=no(m.ease||n.ease||"none");var O=0,L,B,G;if(Ui(m))m.forEach(function(Y){return T.to(v,Y,">")}),T.duration();else{S={};for(x in m)x==="ease"||x==="easeEach"||SM(x,m[x],S,m.easeEach);for(x in S)for(L=S[x].sort(function(Y,U){return Y.t-U.t}),O=0,y=0;y<L.length;y++)B=L[y],G={ease:B.e,duration:(B.t-(y?L[y-1].t:0))/100*c},G[x]=B.v,T.to(v,G,O),O+=G.duration;T.duration()<c&&T.to({},{duration:c-T.duration()})}}c||a.duration(c=T.duration())}else a.timeline=0;return h===!0&&!Cd&&(xs=kr(a),qt.killTweensOf(v),xs=0),xr(_,kr(a),s),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(f||!c&&!m&&a._start===Yt(_._time)&&dn(f)&&KS(kr(a))&&_.data!=="nested")&&(a._tTime=-Nt,a.render(Math.max(0,-u)||0)),p&&f0(kr(a),p),a}var t=e.prototype;return t.render=function(n,s,o){var a=this._time,l=this._tDur,c=this._dur,u=n<0,f=n>l-Nt&&!u?l:n<Nt?0:n,d,h,m,g,p,_,v,T;if(!c)jS(this,n,s,o);else if(f!==this._tTime||!n||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(d=f,T=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+n,s,o);if(d=Yt(f%g),f===l?(m=this._repeat,d=c):(p=Yt(f/g),m=~~p,m&&m===p?(d=c,m--):d>c&&(d=c)),_=this._yoyo&&m&1,_&&(d=c-d),p=qo(this._tTime,g),d===a&&!o&&this._initted&&m===p)return this._tTime=f,this;m!==p&&this.vars.repeatRefresh&&!_&&!this._lock&&d!==g&&this._initted&&(this._lock=o=1,this.render(Yt(g*m),!0).invalidate()._lock=0)}if(!this._initted){if(d0(this,u?n:d,o,s,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&m!==p))return this;if(c!==this._dur)return this.render(n,s,o)}if(this._rEase){var y=d<a;if(y!==this._inv){var S=y?a:c-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=S?(y?-1:1)/S:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(d/c);if(this._from&&(this.ratio=v=1-v),this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&f&&!s&&!p&&(Sn(this,"onStart"),this._tTime!==f))return this;for(h=this._pt;h;)h.r(v,h.d),h=h._next;T&&T.render(n<0?n:T._dur*T._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=n),this._onUpdate&&!s&&(u&&bd(this,n,s,o),Sn(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!s&&this.parent&&Sn(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&bd(this,n,!0,!0),(n||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&Ss(this,1),!s&&!(u&&!a)&&(f||a||_)&&(Sn(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(n){return(!n||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(n),r.prototype.invalidate.call(this,n)},t.resetTo=function(n,s,o,a,l){pl||fn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Gd(this,c),u=this._ease(c/this._dur),vM(this,n,s,o,a,u,c,l)?this.resetTo(n,s,o,a,1):(gh(this,0),this.parent||h0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(n,s){if(s===void 0&&(s="all"),!n&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?ol(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Ci),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(n,s,xs&&xs.vars.overwrite!==!0)._first||ol(this),this.parent&&o!==this.timeline.totalDuration()&&Zo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=n?kn(n):a,c=this._ptLookup,u=this._pt,f,d,h,m,g,p,_;if((!s||s==="all")&&$S(a,l))return s==="all"&&(this._pt=0),ol(this);for(f=this._op=this._op||[],s!=="all"&&(mi(s)&&(g={},Ki(s,function(v){return g[v]=1}),s=g),s=yM(a,s)),_=a.length;_--;)if(~l.indexOf(a[_])){d=c[_],s==="all"?(f[_]=s,m=d,h={}):(h=f[_]=f[_]||{},m=s);for(g in m)p=d&&d[g],p&&((!("kill"in p.d)||p.d.kill(g)===!0)&&ph(this,p,"_pt"),delete d[g]),h!=="all"&&(h[g]=1)}return this._initted&&!this._pt&&u&&ol(this),this},e.to=function(n,s){return new e(n,s,arguments[2])},e.from=function(n,s){return cl(1,arguments)},e.delayedCall=function(n,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:n,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(n,s,o){return cl(2,arguments)},e.set=function(n,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(n,s)},e.killTweensOf=function(n,s,o){return qt.killTweensOf(n,s,o)},e})(ml);bn(ni.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Ki("staggerTo,staggerFrom,staggerFromTo",function(r){ni[r]=function(){var e=new Fi,t=wd.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var Hd=function(e,t,i){return e[t]=i},A0=function(e,t,i){return e[t](i)},MM=function(e,t,i,n){return e[t](n.fp,i)},bM=function(e,t,i){return e.setAttribute(t,i)},_h=function(e,t){return ei(e[t])?A0:fh(e[t])&&e.setAttribute?bM:Hd},C0=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},wM=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Wd=function(e,t){var i=t._pt,n="";if(!e&&t.b)n=t.b;else if(e===1&&t.e)n=t.e;else{for(;i;)n=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+n,i=i._next;n+=t.c}t.set(t.t,t.p,n,t)},Xd=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},TM=function(e,t,i,n){for(var s=this._pt,o;s;)o=s._next,s.p===n&&s.modifier(e,t,i),s=o},EM=function(e){for(var t=this._pt,i,n;t;)n=t._next,t.p===e&&!t.op||t.op===e?ph(this,t,"_pt"):t.dep||(i=1),t=n;return!i},AM=function(e,t,i,n){n.mSet(e,t,n.m.call(n.tween,i,n.mt),n)},Yd=function(e){for(var t=e._pt,i,n,s,o;t;){for(i=t._next,n=s;n&&n.pr>t.pr;)n=n._next;(t._prev=n?n._prev:o)?t._prev._next=t:s=t,(t._next=n)?n._prev=t:o=t,t=i}e._pt=s},Qi=(function(){function r(t,i,n,s,o,a,l,c,u){this.t=i,this.s=s,this.c=o,this.p=n,this.r=a||C0,this.d=l||this,this.set=c||Hd,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(i,n,s){this.mSet=this.mSet||this.set,this.set=AM,this.m=i,this.mt=s,this.tween=n},r})();Ki(Nd+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Dd[r]=1});Mn.TweenMax=Mn.TweenLite=ni;Mn.TimelineLite=Mn.TimelineMax=Fi;qt=new Fi({sortChildren:!1,defaults:ul,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});pn.stringFilter=Bd;var ro=[],rh={},CM=[],jg=0,RM=0,xd=function(e){return(rh[e]||CM).map(function(t){return t()})},gl=function(){var e=Date.now(),t=[];e-jg>2&&(xd("matchMediaInit"),ro.forEach(function(i){var n=i.queries,s=i.conditions,o,a,l,c;for(a in n)o=_r.matchMedia(n[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(i.revert(),l&&t.push(i))}),xd("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(n){return i.add(null,n)})}),jg=e,xd("matchMedia"))},R0=(function(){function r(t,i){this.selector=i&&Td(i),this.data=[],this._r=[],this.isReverted=!1,this.id=RM++,t&&this.add(t)}var e=r.prototype;return e.add=function(i,n,s){ei(i)&&(s=n,n=i,i=ei);var o=this,a=function(){var c=Ht,u=o.selector,f;return c&&c!==o&&c.data.push(o),s&&(o.selector=Td(s)),Ht=o,f=n.apply(o,arguments),ei(f)&&o._r.push(f),Ht=c,o.selector=u,o.isReverted=!1,f};return o.last=a,i===ei?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},e.ignore=function(i){var n=Ht;Ht=null,i(this),Ht=n},e.getTweens=function(){var i=[];return this.data.forEach(function(n){return n instanceof r?i.push.apply(i,n.getTweens()):n instanceof ni&&!(n.parent&&n.parent.data==="nested")&&i.push(n)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,n){var s=this;if(i?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(i)}),l=s.data.length;l--;)c=s.data[l],c instanceof Fi?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof ni)&&c.revert&&c.revert(i);s._r.forEach(function(u){return u(i,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),n){for(var o=ro.length;o--;)ro[o].id===this.id&&ro.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(gl):a.removeEventListener("change",gl)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},r})(),PM=(function(){function r(t){this.contexts=[],this.scope=t,Ht&&Ht.data.push(this)}var e=r.prototype;return e.add=function(i,n,s){vr(i)||(i={matches:i});var o=new R0(0,s||this.scope),a=o.conditions={},l,c,u;Ht&&!o.selector&&(o.selector=Ht.selector),this.contexts.push(o),n=o.add("onMatch",n),o.queries=i;for(c in i)c==="all"?u=1:(l=_r.matchMedia(i[c]),l&&(ro.indexOf(o)<0&&ro.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(gl):l.addEventListener("change",gl),(o._mqs||(o._mqs=[])).push(l)));return u&&n(o,function(f){return o.add(null,f)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(n){return n.kill(i,!0)})},r})(),uh={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(n){return M0(n)})},timeline:function(e){return new Fi(e)},getTweensOf:function(e,t){return qt.getTweensOf(e,t)},getProperty:function(e,t,i,n){mi(e)&&(e=kn(e)[0]);var s=ys(e||{}).get,o=i?c0:l0;return i==="native"&&(i=""),e&&(t?o((un[t]&&un[t].get||s)(e,t,i,n)):function(a,l,c){return o((un[a]&&un[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,i){if(e=kn(e),e.length>1){var n=e.map(function(u){return Bi.quickSetter(u,t,i)}),s=n.length;return function(u){for(var f=s;f--;)n[f](u)}}e=e[0]||{};var o=un[t],a=ys(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var f=new o;Xo._pt=0,f.init(e,i?u+i:u,Xo,0,[e]),f.render(1,f),Xo._pt&&Xd(1,Xo)}:a.set(e,l);return o?c:function(u){return c(e,l,i?u+i:u,a,1)}},quickTo:function(e,t,i){var n,s=Bi.to(e,bn((n={},n[t]="+=0.1",n.paused=!0,n.stagger=0,n),i||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return qt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=no(e.ease,ul.ease)),Zg(ul,e||{})},config:function(e){return Zg(pn,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,n=e.plugins,s=e.defaults,o=e.extendTimeline;(n||"").split(",").forEach(function(a){return a&&!un[a]&&!Mn[a]&&fl(t+" effect requires "+a+" plugin.")}),pd[t]=function(a,l,c){return i(kn(a),bn(l||{},s),c)},o&&(Fi.prototype[t]=function(a,l,c){return this.add(pd[t](a,vr(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){Mt[e]=no(t)},parseEase:function(e,t){return arguments.length?no(e,t):Mt},getById:function(e){return qt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new Fi(e),n,s;for(i.smoothChildTiming=dn(e.smoothChildTiming),qt.remove(i),i._dp=0,i._time=i._tTime=qt._time,n=qt._first;n;)s=n._next,(t||!(!n._dur&&n instanceof ni&&n.vars.onComplete===n._targets[0]))&&xr(i,n,n._start-n._delay),n=s;return xr(qt,i,0),i},context:function(e,t){return e?new R0(e,t):Ht},matchMedia:function(e){return new PM(e)},matchMediaRefresh:function(){return ro.forEach(function(e){var t=e.conditions,i,n;for(n in t)t[n]&&(t[n]=!1,i=1);i&&e.revert()})||gl()},addEventListener:function(e,t){var i=rh[e]||(rh[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=rh[e],n=i&&i.indexOf(t);n>=0&&i.splice(n,1)},utils:{wrap:aM,wrapYoyo:lM,distribute:g0,random:x0,snap:_0,normalize:oM,getUnit:Ri,clamp:iM,splitColor:b0,toArray:kn,selector:Td,mapRange:y0,pipe:rM,unitize:sM,interpolate:cM,shuffle:m0},install:r0,effects:pd,ticker:fn,updateRoot:Fi.updateRoot,plugins:un,globalTimeline:qt,core:{PropTween:Qi,globals:s0,Tween:ni,Timeline:Fi,Animation:ml,getCache:ys,_removeLinkedListItem:ph,reverting:function(){return Ci},context:function(e){return e&&Ht&&(Ht.data.push(e),e._ctx=Ht),Ht},suppressOverwrites:function(e){return Cd=e}}};Ki("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return uh[r]=ni[r]});fn.add(Fi.updateRoot);Xo=uh.to({},{duration:0});var IM=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},LM=function(e,t){var i=e._targets,n,s,o;for(n in t)for(s=i.length;s--;)o=e._ptLookup[s][n],o&&(o=o.d)&&(o._pt&&(o=IM(o,n)),o&&o.modifier&&o.modifier(t[n],e,i[s],n))},vd=function(e,t){return{name:e,headless:1,rawVars:1,init:function(n,s,o){o._onInit=function(a){var l,c;if(mi(s)&&(l={},Ki(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}LM(a,s)}}}},Bi=uh.registerPlugin({name:"attr",init:function(e,t,i,n,s){var o,a,l;this.tween=i;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],n,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var i=t._pt;i;)Ci?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},vd("roundProps",Ed),vd("modifiers"),vd("snap",_0))||uh;ni.version=Fi.version=Bi.version="3.15.1";n0=1;Rd()&&$o();var DM=Mt.Power0,NM=Mt.Power1,OM=Mt.Power2,FM=Mt.Power3,UM=Mt.Power4,BM=Mt.Linear,kM=Mt.Quad,zM=Mt.Cubic,VM=Mt.Quart,GM=Mt.Quint,HM=Mt.Strong,WM=Mt.Elastic,XM=Mt.Back,YM=Mt.SteppedEase,qM=Mt.Bounce,ZM=Mt.Sine,$M=Mt.Expo,JM=Mt.Circ;var P0,bs,Qo,Qd,uo,KM,I0,jd,QM=function(){return typeof window<"u"},Hr={},ho=180/Math.PI,jo=Math.PI/180,Ko=Math.atan2,L0=1e8,ep=/([A-Z])/g,jM=/(left|right|width|margin|padding|x)/i,eb=/[\s,\(]\S/,yr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Zd=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},tb=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ib=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},nb=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},rb=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},z0=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},V0=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},sb=function(e,t,i){return e.style[t]=i},ob=function(e,t,i){return e.style.setProperty(t,i)},ab=function(e,t,i){return e._gsap[t]=i},lb=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},cb=function(e,t,i,n,s){var o=e._gsap;o.scaleX=o.scaleY=i,o.renderTransform(s,o)},hb=function(e,t,i,n,s){var o=e._gsap;o[t]=i,o.renderTransform(s,o)},Zt="transform",mn=Zt+"Origin",ub=function r(e,t){var i=this,n=this.target,s=n.style,o=n._gsap;if(e in Hr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=yr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return i.tfm[a]=Gr(n,a)}):this.tfm[e]=o.x?o[e]:Gr(n,e),e===mn&&(this.tfm.zOrigin=o.zOrigin);else return yr.transform.split(",").forEach(function(a){return r.call(i,a,t)});if(this.props.indexOf(Zt)>=0)return;o.svg&&(this.svgo=n.getAttribute("data-svg-origin"),this.props.push(mn,t,"")),e=Zt}(s||t)&&this.props.push(e,t,s[e])},G0=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},fb=function(){var e=this.props,t=this.target,i=t.style,n=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(ep,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)n[o]=this.tfm[o];n.svg&&(n.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=jd(),(!s||!s.isStart)&&!i[Zt]&&(G0(i),n.zOrigin&&i[mn]&&(i[mn]+=" "+n.zOrigin+"px",n.zOrigin=0,n.renderTransform()),n.uncache=1)}},H0=function(e,t){var i={target:e,props:[],revert:fb,save:ub};return e._gsap||Bi.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(n){return i.save(n)}),i},W0,$d=function(e,t){var i=bs.createElementNS?bs.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):bs.createElement(e);return i&&i.style?i:bs.createElement(e)},wn=function r(e,t,i){var n=getComputedStyle(e);return n[t]||n.getPropertyValue(t.replace(ep,"-$1").toLowerCase())||n.getPropertyValue(t)||!i&&r(e,ea(t)||t,1)||""},D0="O,Moz,ms,Ms,Webkit".split(","),ea=function(e,t,i){var n=t||uo,s=n.style,o=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(D0[o]+e in s););return o<0?null:(o===3?"ms":o>=0?D0[o]:"")+e},Jd=function(){QM()&&window.document&&(P0=window,bs=P0.document,Qo=bs.documentElement,uo=$d("div")||{style:{}},KM=$d("div"),Zt=ea(Zt),mn=Zt+"Origin",uo.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",W0=!!ea("perspective"),jd=Bi.core.reverting,Qd=1)},N0=function(e){var t=e.ownerSVGElement,i=$d("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=e.cloneNode(!0),s;n.style.display="block",i.appendChild(n),Qo.appendChild(i);try{s=n.getBBox()}catch{}return i.removeChild(n),Qo.removeChild(i),s},O0=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},X0=function(e){var t,i;try{t=e.getBBox()}catch{t=N0(e),i=1}return t&&(t.width||t.height)||i||(t=N0(e)),t&&!t.width&&!t.x&&!t.y?{x:+O0(e,["x","cx","x1"])||0,y:+O0(e,["y","cy","y1"])||0,width:0,height:0}:t},Y0=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&X0(e))},Ts=function(e,t){if(t){var i=e.style,n;t in Hr&&t!==mn&&(t=Zt),i.removeProperty?(n=t.substr(0,2),(n==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(n==="--"?t:t.replace(ep,"-$1").toLowerCase())):i.removeAttribute(t)}},ws=function(e,t,i,n,s,o){var a=new Qi(e._pt,t,i,0,1,o?V0:z0);return e._pt=a,a.b=n,a.e=s,e._props.push(i),a},F0={deg:1,rad:1,turn:1},db={grid:1,flex:1},Es=function r(e,t,i,n){var s=parseFloat(i)||0,o=(i+"").trim().substr((s+"").length)||"px",a=uo.style,l=jM.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=n==="px",h=n==="%",m,g,p,_;if(n===o||!s||F0[n]||F0[o])return s;if(o!=="px"&&!d&&(s=r(e,t,i,"px")),_=e.getCTM&&Y0(e),(h||o==="%")&&(Hr[t]||~t.indexOf("adius")))return m=_?e.getBBox()[l?"width":"height"]:e[u],ti(h?s/m*f:s/100*m);if(a[l?"width":"height"]=f+(d?o:n),g=n!=="rem"&&~t.indexOf("adius")||n==="em"&&e.appendChild&&!c?e:e.parentNode,_&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===bs||!g.appendChild)&&(g=bs.body),p=g._gsap,p&&h&&p.width&&l&&p.time===fn.time&&!p.uncache)return ti(s/p.width*f);if(h&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=f+n,m=e[u],v?e.style[t]=v:Ts(e,t)}else(h||o==="%")&&!db[wn(g,"display")]&&(a.position=wn(e,"position")),g===e&&(a.position="static"),g.appendChild(uo),m=uo[u],g.removeChild(uo),a.position="absolute";return l&&h&&(p=ys(g),p.time=fn.time,p.width=g[u]),ti(d?m*s/f:m&&s?f/m*s:0)},Gr=function(e,t,i,n){var s;return Qd||Jd(),t in yr&&t!=="transform"&&(t=yr[t],~t.indexOf(",")&&(t=t.split(",")[0])),Hr[t]&&t!=="transform"?(s=yl(e,n),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:vh(wn(e,mn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||n||~(s+"").indexOf("calc("))&&(s=xh[t]&&xh[t](e,t,i)||wn(e,t)||Fd(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?Es(e,t,s,i)+i:s},pb=function(e,t,i,n){if(!i||i==="none"){var s=ea(t,e,1),o=s&&wn(e,s,1);o&&o!==i?(t=s,i=o):t==="borderColor"&&(i=wn(e,"borderTopColor"))}var a=new Qi(this._pt,e.style,t,0,1,Wd),l=0,c=0,u,f,d,h,m,g,p,_,v,T,y,S;if(a.b=i,a.e=n,i+="",n+="",n.substring(0,6)==="var(--"&&(n=wn(e,n.substring(4,n.indexOf(")")))),n==="auto"&&(g=e.style[t],e.style[t]=n,n=wn(e,t)||n,g?e.style[t]=g:Ts(e,t)),u=[i,n],Bd(u),i=u[0],n=u[1],d=i.match(so)||[],S=n.match(so)||[],S.length){for(;f=so.exec(n);)p=f[0],v=n.substring(l,f.index),m?m=(m+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(m=1),p!==(g=d[c++]||"")&&(h=parseFloat(g)||0,y=g.substr((h+"").length),p.charAt(1)==="="&&(p=oo(h,p)+y),_=parseFloat(p),T=p.substr((_+"").length),l=so.lastIndex-T.length,T||(T=T||pn.units[t]||y,l===n.length&&(n+=T,a.e+=T)),y!==T&&(h=Es(e,t,g,T)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:h,c:_-h,m:m&&m<4||t==="zIndex"?Math.round:0});a.c=l<n.length?n.substring(l,n.length):""}else a.r=t==="display"&&n==="none"?V0:z0;return Id.test(n)&&(a.e=0),this._pt=a,a},U0={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},mb=function(e){var t=e.split(" "),i=t[0],n=t[1]||"50%";return(i==="top"||i==="bottom"||n==="left"||n==="right")&&(e=i,i=n,n=e),t[0]=U0[i]||i,t[1]=U0[n]||n,t.join(" ")},gb=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,n=i.style,s=t.u,o=i._gsap,a,l,c;if(s==="all"||s===!0)n.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Hr[a]&&(l=1,a=a==="transformOrigin"?mn:Zt),Ts(i,a);l&&(Ts(i,Zt),o&&(o.svg&&i.removeAttribute("transform"),n.scale=n.rotate=n.translate="none",yl(i,1),o.uncache=1,G0(n)))}},xh={clearProps:function(e,t,i,n,s){if(s.data!=="isFromStart"){var o=e._pt=new Qi(e._pt,t,i,0,0,gb);return o.u=n,o.pr=-10,o.tween=s,e._props.push(i),1}}},vl=[1,0,0,1,0,0],q0={},Z0=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},B0=function(e){var t=wn(e,Zt);return Z0(t)?vl:t.substr(7).match(Pd).map(ti)},tp=function(e,t){var i=e._gsap||ys(e),n=e.style,s=B0(e),o,a,l,c;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?vl:s):(s===vl&&!e.offsetParent&&e!==Qo&&!i.svg&&(l=n.display,n.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,Qo.appendChild(e)),s=B0(e),l?n.display=l:Ts(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):Qo.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Kd=function(e,t,i,n,s,o){var a=e._gsap,l=s||tp(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,f=a.xOffset||0,d=a.yOffset||0,h=l[0],m=l[1],g=l[2],p=l[3],_=l[4],v=l[5],T=t.split(" "),y=parseFloat(T[0])||0,S=parseFloat(T[1])||0,M,x,b,R;i?l!==vl&&(x=h*p-m*g)&&(b=y*(p/x)+S*(-g/x)+(g*v-p*_)/x,R=y*(-m/x)+S*(h/x)-(h*v-m*_)/x,y=b,S=R):(M=X0(e),y=M.x+(~T[0].indexOf("%")?y/100*M.width:y),S=M.y+(~(T[1]||T[0]).indexOf("%")?S/100*M.height:S)),n||n!==!1&&a.smooth?(_=y-c,v=S-u,a.xOffset=f+(_*h+v*g)-_,a.yOffset=d+(_*m+v*p)-v):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=S,a.smooth=!!n,a.origin=t,a.originIsAbsolute=!!i,e.style[mn]="0px 0px",o&&(ws(o,a,"xOrigin",c,y),ws(o,a,"yOrigin",u,S),ws(o,a,"xOffset",f,a.xOffset),ws(o,a,"yOffset",d,a.yOffset)),e.setAttribute("data-svg-origin",y+" "+S)},yl=function(e,t){var i=e._gsap||new kd(e);if("x"in i&&!t&&!i.uncache)return i;var n=e.style,s=i.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=wn(e,mn)||"0",u,f,d,h,m,g,p,_,v,T,y,S,M,x,b,R,A,N,O,L,B,G,Y,U,j,J,P,se,fe,Se,q,pe;return u=f=d=g=p=_=v=T=y=0,h=m=1,i.svg=!!(e.getCTM&&Y0(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(n[Zt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Zt]!=="none"?l[Zt]:"")),n.scale=n.rotate=n.translate="none"),x=tp(e,i.svg),i.svg&&(i.uncache?(j=e.getBBox(),c=i.xOrigin-j.x+"px "+(i.yOrigin-j.y)+"px",U=""):U=!t&&e.getAttribute("data-svg-origin"),Kd(e,U||c,!!U||i.originIsAbsolute,i.smooth!==!1,x)),S=i.xOrigin||0,M=i.yOrigin||0,x!==vl&&(N=x[0],O=x[1],L=x[2],B=x[3],u=G=x[4],f=Y=x[5],x.length===6?(h=Math.sqrt(N*N+O*O),m=Math.sqrt(B*B+L*L),g=N||O?Ko(O,N)*ho:0,v=L||B?Ko(L,B)*ho+g:0,v&&(m*=Math.abs(Math.cos(v*jo))),i.svg&&(u-=S-(S*N+M*L),f-=M-(S*O+M*B))):(pe=x[6],Se=x[7],P=x[8],se=x[9],fe=x[10],q=x[11],u=x[12],f=x[13],d=x[14],b=Ko(pe,fe),p=b*ho,b&&(R=Math.cos(-b),A=Math.sin(-b),U=G*R+P*A,j=Y*R+se*A,J=pe*R+fe*A,P=G*-A+P*R,se=Y*-A+se*R,fe=pe*-A+fe*R,q=Se*-A+q*R,G=U,Y=j,pe=J),b=Ko(-L,fe),_=b*ho,b&&(R=Math.cos(-b),A=Math.sin(-b),U=N*R-P*A,j=O*R-se*A,J=L*R-fe*A,q=B*A+q*R,N=U,O=j,L=J),b=Ko(O,N),g=b*ho,b&&(R=Math.cos(b),A=Math.sin(b),U=N*R+O*A,j=G*R+Y*A,O=O*R-N*A,Y=Y*R-G*A,N=U,G=j),p&&Math.abs(p)+Math.abs(g)>359.9&&(p=g=0,_=180-_),h=ti(Math.sqrt(N*N+O*O+L*L)),m=ti(Math.sqrt(Y*Y+pe*pe)),b=Ko(G,Y),v=Math.abs(b)>2e-4?b*ho:0,y=q?1/(q<0?-q:q):0),i.svg&&(U=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!Z0(wn(e,Zt)),U&&e.setAttribute("transform",U))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(h*=-1,v+=g<=0?180:-180,g+=g<=0?180:-180):(m*=-1,v+=v<=0?180:-180)),t=t||i.uncache,i.x=u-((i.xPercent=u&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+o,i.y=f-((i.yPercent=f&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+o,i.z=d+o,i.scaleX=ti(h),i.scaleY=ti(m),i.rotation=ti(g)+a,i.rotationX=ti(p)+a,i.rotationY=ti(_)+a,i.skewX=v+a,i.skewY=T+a,i.transformPerspective=y+o,(i.zOrigin=parseFloat(c.split(" ")[2])||!t&&i.zOrigin||0)&&(n[mn]=vh(c)),i.xOffset=i.yOffset=0,i.force3D=pn.force3D,i.renderTransform=i.svg?xb:W0?$0:_b,i.uncache=0,i},vh=function(e){return(e=e.split(" "))[0]+" "+e[1]},qd=function(e,t,i){var n=Ri(t);return ti(parseFloat(t)+parseFloat(Es(e,"x",i+"px",n)))+n},_b=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,$0(e,t)},lo="0deg",xl="0px",co=") ",$0=function(e,t){var i=t||this,n=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.z,c=i.rotation,u=i.rotationY,f=i.rotationX,d=i.skewX,h=i.skewY,m=i.scaleX,g=i.scaleY,p=i.transformPerspective,_=i.force3D,v=i.target,T=i.zOrigin,y="",S=_==="auto"&&e&&e!==1||_===!0;if(T&&(f!==lo||u!==lo)){var M=parseFloat(u)*jo,x=Math.sin(M),b=Math.cos(M),R;M=parseFloat(f)*jo,R=Math.cos(M),o=qd(v,o,x*R*-T),a=qd(v,a,-Math.sin(M)*-T),l=qd(v,l,b*R*-T+T)}p!==xl&&(y+="perspective("+p+co),(n||s)&&(y+="translate("+n+"%, "+s+"%) "),(S||o!==xl||a!==xl||l!==xl)&&(y+=l!==xl||S?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+co),c!==lo&&(y+="rotate("+c+co),u!==lo&&(y+="rotateY("+u+co),f!==lo&&(y+="rotateX("+f+co),(d!==lo||h!==lo)&&(y+="skew("+d+", "+h+co),(m!==1||g!==1)&&(y+="scale("+m+", "+g+co),v.style[Zt]=y||"translate(0, 0)"},xb=function(e,t){var i=t||this,n=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.rotation,c=i.skewX,u=i.skewY,f=i.scaleX,d=i.scaleY,h=i.target,m=i.xOrigin,g=i.yOrigin,p=i.xOffset,_=i.yOffset,v=i.forceCSS,T=parseFloat(o),y=parseFloat(a),S,M,x,b,R;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=jo,c*=jo,S=Math.cos(l)*f,M=Math.sin(l)*f,x=Math.sin(l-c)*-d,b=Math.cos(l-c)*d,c&&(u*=jo,R=Math.tan(c-u),R=Math.sqrt(1+R*R),x*=R,b*=R,u&&(R=Math.tan(u),R=Math.sqrt(1+R*R),S*=R,M*=R)),S=ti(S),M=ti(M),x=ti(x),b=ti(b)):(S=f,b=d,M=x=0),(T&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(T=Es(h,"x",o,"px"),y=Es(h,"y",a,"px")),(m||g||p||_)&&(T=ti(T+m-(m*S+g*x)+p),y=ti(y+g-(m*M+g*b)+_)),(n||s)&&(R=h.getBBox(),T=ti(T+n/100*R.width),y=ti(y+s/100*R.height)),R="matrix("+S+","+M+","+x+","+b+","+T+","+y+")",h.setAttribute("transform",R),v&&(h.style[Zt]=R)},vb=function(e,t,i,n,s){var o=360,a=mi(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?ho:1),c=l-n,u=n+c+"deg",f,d;return a&&(f=s.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*L0)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*L0)%o-~~(c/o)*o)),e._pt=d=new Qi(e._pt,t,i,n,c,tb),d.e=u,d.u="deg",e._props.push(i),d},k0=function(e,t){for(var i in t)e[i]=t[i];return e},yb=function(e,t,i){var n=k0({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,c,u,f,d,h,m;n.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),o[Zt]=t,a=yl(i,1),Ts(i,Zt),i.setAttribute("transform",c)):(c=getComputedStyle(i)[Zt],o[Zt]=t,a=yl(i,1),o[Zt]=c);for(l in Hr)c=n[l],u=a[l],c!==u&&s.indexOf(l)<0&&(h=Ri(c),m=Ri(u),f=h!==m?Es(i,l,c,m):parseFloat(c),d=parseFloat(u),e._pt=new Qi(e._pt,a,l,f,d-f,Zd),e._pt.u=m||0,e._props.push(l));k0(a,n)};Ki("padding,margin,Width,Radius",function(r,e){var t="Top",i="Right",n="Bottom",s="Left",o=(e<3?[t,i,n,s]:[t+s,t+i,n+i,n+s]).map(function(a){return e<2?r+a:"border"+a+r});xh[e>1?"border"+r:r]=function(a,l,c,u,f){var d,h;if(arguments.length<4)return d=o.map(function(m){return Gr(a,m,c)}),h=d.join(" "),h.split(d[0]).length===5?d[0]:h;d=(u+"").split(" "),h={},o.forEach(function(m,g){return h[m]=d[g]=d[g]||d[(g-1)/2|0]}),a.init(l,h,f)}});var ip={name:"css",register:Jd,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,n,s){var o=this._props,a=e.style,l=i.vars.startAt,c,u,f,d,h,m,g,p,_,v,T,y,S,M,x,b,R;Qd||Jd(),this.styles=this.styles||H0(e),b=this.styles.props,this.tween=i;for(g in t)if(g!=="autoRound"&&(u=t[g],!(un[g]&&Vd(g,t,i,n,e,s)))){if(h=typeof u,m=xh[g],h==="function"&&(u=u.call(i,n,e,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=Jo(u)),m)m(this,e,g,u,i)&&(x=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",zr.lastIndex=0,zr.test(c)||(p=Ri(c),_=Ri(u),_?p!==_&&(c=Es(e,g,c,_)+_):p&&(u+=p)),this.add(a,"setProperty",c,u,n,s,0,0,g),o.push(g),b.push(g,0,a[g]);else if(h!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(i,n,e,s):l[g],mi(c)&&~c.indexOf("random(")&&(c=Jo(c)),Ri(c+"")||c==="auto"||(c+=pn.units[g]||Ri(Gr(e,g))||""),(c+"").charAt(1)==="="&&(c=Gr(e,g))):c=Gr(e,g),d=parseFloat(c),v=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),f=parseFloat(u),g in yr&&(g==="autoAlpha"&&(d===1&&Gr(e,"visibility")==="hidden"&&f&&(d=0),b.push("visibility",0,a.visibility),ws(this,a,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),g!=="scale"&&g!=="transform"&&(g=yr[g],~g.indexOf(",")&&(g=g.split(",")[0]))),T=g in Hr,T){if(this.styles.save(g),R=u,h==="string"&&u.substring(0,6)==="var(--"){if(u=wn(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var A=e.style.perspective;e.style.perspective=u,u=wn(e,"perspective"),A?e.style.perspective=A:Ts(e,"perspective")}f=parseFloat(u)}if(y||(S=e._gsap,S.renderTransform&&!t.parseTransform||yl(e,t.parseTransform),M=t.smoothOrigin!==!1&&S.smooth,y=this._pt=new Qi(this._pt,a,Zt,0,1,S.renderTransform,S,0,-1),y.dep=1),g==="scale")this._pt=new Qi(this._pt,S,"scaleY",S.scaleY,(v?oo(S.scaleY,v+f):f)-S.scaleY||0,Zd),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){b.push(mn,0,a[mn]),u=mb(u),S.svg?Kd(e,u,0,M,0,this):(_=parseFloat(u.split(" ")[2])||0,_!==S.zOrigin&&ws(this,S,"zOrigin",S.zOrigin,_),ws(this,a,g,vh(c),vh(u)));continue}else if(g==="svgOrigin"){Kd(e,u,1,M,0,this);continue}else if(g in q0){vb(this,S,g,d,v?oo(d,v+u):u);continue}else if(g==="smoothOrigin"){ws(this,S,"smooth",S.smooth,u);continue}else if(g==="force3D"){S[g]=u;continue}else if(g==="transform"){yb(this,u,e);continue}}else g in a||(g=ea(g)||g);if(T||(f||f===0)&&(d||d===0)&&!eb.test(u)&&g in a)p=(c+"").substr((d+"").length),f||(f=0),_=Ri(u)||(g in pn.units?pn.units[g]:p),p!==_&&(d=Es(e,g,c,_)),this._pt=new Qi(this._pt,T?S:a,g,d,(v?oo(d,v+f):f)-d,!T&&(_==="px"||g==="zIndex")&&t.autoRound!==!1?rb:Zd),this._pt.u=_||0,T&&R!==u?(this._pt.b=c,this._pt.e=R,this._pt.r=nb):p!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=ib);else if(g in a)pb.call(this,e,g,c,v?v+u:u);else if(g in e)this.add(e,g,c||e[g],v?v+u:u,n,s);else if(g!=="parseTransform"){dh(g,u);continue}T||(g in a?b.push(g,0,a[g]):typeof e[g]=="function"?b.push(g,2,e[g]()):b.push(g,1,c||e[g])),o.push(g)}}x&&Yd(this)},render:function(e,t){if(t.tween._time||!jd())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:Gr,aliases:yr,getSetter:function(e,t,i){var n=yr[t];return n&&n.indexOf(",")<0&&(t=n),t in Hr&&t!==mn&&(e._gsap.x||Gr(e,"x"))?i&&I0===i?t==="scale"?lb:ab:(I0=i||{})&&(t==="scale"?cb:hb):e.style&&!fh(e.style[t])?sb:~t.indexOf("-")?ob:_h(e,t)},core:{_removeProperty:Ts,_getMatrix:tp}};Bi.utils.checkPrefix=ea;Bi.core.getStyleSaver=H0;(function(r,e,t,i){var n=Ki(r+","+e+","+t,function(s){Hr[s]=1});Ki(e,function(s){pn.units[s]="deg",q0[s]=1}),yr[n[13]]=r+","+e,Ki(i,function(s){var o=s.split(":");yr[o[1]]=n[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Ki("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){pn.units[r]="px"});Bi.registerPlugin(ip);var At=Bi.registerPlugin(ip)||Bi,sP=At.core.Tween;function J0(r,e){for(var t=0;t<e.length;t++){var i=e[t];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(r,i.key,i)}}function Sb(r,e,t){return e&&J0(r.prototype,e),t&&J0(r,t),r}var Pi,Mh,Mb,gn,As,Cs,ia,Q0,fo,na,j0,Wr,jn,e_,t_=function(){return Pi||typeof window<"u"&&(Pi=window.gsap)&&Pi.registerPlugin&&Pi},i_=1,ta=[],ct=[],er=[],Ml=Date.now,np=function(e,t){return t},bb=function(){var e=na.core,t=e.bridge||{},i=e._scrollers,n=e._proxies;i.push.apply(i,ct),n.push.apply(n,er),ct=i,er=n,np=function(o,a){return t[o](a)}},Yr=function(e,t){return~er.indexOf(e)&&er[er.indexOf(e)+1][t]},bl=function(e){return!!~j0.indexOf(e)},en=function(e,t,i,n,s){return e.addEventListener(t,i,{passive:n!==!1,capture:!!s})},ji=function(e,t,i,n){return e.removeEventListener(t,i,!!n)},yh="scrollLeft",Sh="scrollTop",rp=function(){return Wr&&Wr.isPressed||ct.cache++},bh=function(e,t){var i=function n(s){if(s||s===0){i_&&gn.history.scrollRestoration!=="manual"&&(gn.history.scrollRestoration="manual");var o=Wr&&Wr.isPressed;s=n.v=Math.round(s)||(Wr&&Wr.iOS?1:0),e(s),n.cacheID=ct.cache,o&&np("ss",s)}else(t||ct.cache!==n.cacheID||np("ref"))&&(n.cacheID=ct.cache,n.v=e());return n.v+n.offset};return i.offset=0,e&&i},ki={s:yh,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:bh(function(r){return arguments.length?gn.scrollTo(r,ai.sc()):gn.pageXOffset||As[yh]||Cs[yh]||ia[yh]||0})},ai={s:Sh,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:ki,sc:bh(function(r){return arguments.length?gn.scrollTo(ki.sc(),r):gn.pageYOffset||As[Sh]||Cs[Sh]||ia[Sh]||0})},tn=function(e,t){return(t&&t._ctx&&t._ctx.selector||Pi.utils.toArray)(e)[0]||(typeof e=="string"&&Pi.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},wb=function(e,t){for(var i=t.length;i--;)if(t[i]===e||t[i].contains(e))return!0;return!1},Xr=function(e,t){var i=t.s,n=t.sc;bl(e)&&(e=As.scrollingElement||Cs);var s=ct.indexOf(e),o=n===ai.sc?1:2;!~s&&(s=ct.push(e)-1),ct[s+o]||en(e,"scroll",rp);var a=ct[s+o],l=a||(ct[s+o]=bh(Yr(e,i),!0)||(bl(e)?n:bh(function(c){return arguments.length?e[i]=c:e[i]})));return l.target=e,a||(l.smooth=Pi.getProperty(e,"scrollBehavior")==="smooth"),l},wh=function(e,t,i){var n=e,s=e,o=Ml(),a=o,l=t||50,c=Math.max(500,l*3),u=function(m,g){var p=Ml();g||p-o>l?(s=n,n=m,a=o,o=p):i?n+=m:n=s+(m-s)/(p-a)*(o-a)},f=function(){s=n=i?0:n,a=o=0},d=function(m){var g=a,p=s,_=Ml();return(m||m===0)&&m!==n&&u(m),o===a||_-a>c?0:(n+(i?p:-p))/((i?_:o)-g)*1e3};return{update:u,reset:f,getVelocity:d}},Sl=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},K0=function(e){var t=Math.max.apply(Math,e),i=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(i)?t:i},n_=function(){na=Pi.core.globals().ScrollTrigger,na&&na.core&&bb()},r_=function(e){return Pi=e||t_(),!Mh&&Pi&&typeof document<"u"&&document.body&&(gn=window,As=document,Cs=As.documentElement,ia=As.body,j0=[gn,As,Cs,ia],Mb=Pi.utils.clamp,e_=Pi.core.context||function(){},fo="onpointerenter"in ia?"pointer":"mouse",Q0=ii.isTouch=gn.matchMedia&&gn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in gn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,jn=ii.eventTypes=("ontouchstart"in Cs?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Cs?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return i_=0},500),Mh=1),na||n_(),Mh};ki.op=ai;ct.cache=0;var ii=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(i){Mh||r_(Pi)||console.warn("Please gsap.registerPlugin(Observer)"),na||n_();var n=i.tolerance,s=i.dragMinimum,o=i.type,a=i.target,l=i.lineHeight,c=i.debounce,u=i.preventDefault,f=i.onStop,d=i.onStopDelay,h=i.ignore,m=i.wheelSpeed,g=i.event,p=i.onDragStart,_=i.onDragEnd,v=i.onDrag,T=i.onPress,y=i.onRelease,S=i.onRight,M=i.onLeft,x=i.onUp,b=i.onDown,R=i.onChangeX,A=i.onChangeY,N=i.onChange,O=i.onToggleX,L=i.onToggleY,B=i.onHover,G=i.onHoverEnd,Y=i.onMove,U=i.ignoreCheck,j=i.isNormalizer,J=i.onGestureStart,P=i.onGestureEnd,se=i.onWheel,fe=i.onEnable,Se=i.onDisable,q=i.onClick,pe=i.scrollSpeed,ve=i.capture,Me=i.allowClicks,he=i.lockAxis,Ue=i.onLockAxis;this.target=a=tn(a)||Cs,this.vars=i,h&&(h=Pi.utils.toArray(h)),n=n||1e-9,s=s||0,m=m||1,pe=pe||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(gn.getComputedStyle(ia).lineHeight)||22);var ot,Ee,We,Fe,Ae,Le,at,te=this,Ye=0,_t=0,Tt=i.passive||!u&&i.passive!==!1,ye=Xr(a,ki),Ge=Xr(a,ai),Qe=ye(),k=Ge(),Ze=~o.indexOf("touch")&&!~o.indexOf("pointer")&&jn[0]==="pointerdown",Xe=bl(a),Be=a.ownerDocument||As,me=[0,0,0],je=[0,0,0],Ce=0,Ne=function(){return Ce=Ml()},C=function(H,V){return(te.event=H)&&h&&wb(H.target,h)||V&&Ze&&H.pointerType!=="touch"||U&&U(H,V)},w=function(){te._vx.reset(),te._vy.reset(),Ee.pause(),f&&f(te)},Z=function(){var H=te.deltaX=K0(me),V=te.deltaY=K0(je),$=Math.abs(H)>=n,oe=Math.abs(V)>=n;N&&($||oe)&&N(te,H,V,me,je),$&&(S&&te.deltaX>0&&S(te),M&&te.deltaX<0&&M(te),R&&R(te),O&&te.deltaX<0!=Ye<0&&O(te),Ye=te.deltaX,me[0]=me[1]=me[2]=0),oe&&(b&&te.deltaY>0&&b(te),x&&te.deltaY<0&&x(te),A&&A(te),L&&te.deltaY<0!=_t<0&&L(te),_t=te.deltaY,je[0]=je[1]=je[2]=0),(Fe||We)&&(Y&&Y(te),We&&(p&&We===1&&p(te),v&&v(te),We=0),Fe=!1),Le&&!(Le=!1)&&Ue&&Ue(te),Ae&&(se(te),Ae=!1),ot=0},ue=function(H,V,$){me[$]+=H,je[$]+=V,te._vx.update(H),te._vy.update(V),c?ot||(ot=requestAnimationFrame(Z)):Z()},ce=function(H,V){he&&!at&&(te.axis=at=Math.abs(H)>Math.abs(V)?"x":"y",Le=!0),at!=="y"&&(me[2]+=H,te._vx.update(H,!0)),at!=="x"&&(je[2]+=V,te._vy.update(V,!0)),c?ot||(ot=requestAnimationFrame(Z)):Z()},_e=function(H){if(!C(H,1)){H=Sl(H,u);var V=H.clientX,$=H.clientY,oe=V-te.x,X=$-te.y,de=te.isDragging;te.x=V,te.y=$,(de||(oe||X)&&(Math.abs(te.startX-V)>=s||Math.abs(te.startY-$)>=s))&&(We||(We=de?2:1),de||(te.isDragging=!0),ce(oe,X))}},xe=te.onPress=function(D){C(D,1)||D&&D.button||(te.axis=at=null,Ee.pause(),te.isPressed=!0,D=Sl(D),Ye=_t=0,te.startX=te.x=D.clientX,te.startY=te.y=D.clientY,te._vx.reset(),te._vy.reset(),en(j?a:Be,jn[1],_e,Tt,!0),te.deltaX=te.deltaY=0,T&&T(te))},K=te.onRelease=function(D){if(!C(D,1)){ji(j?a:Be,jn[1],_e,!0);var H=!isNaN(te.y-te.startY),V=te.isDragging,$=V&&(Math.abs(te.x-te.startX)>3||Math.abs(te.y-te.startY)>3),oe=Sl(D);!$&&H&&(te._vx.reset(),te._vy.reset(),u&&Me&&Pi.delayedCall(.08,function(){if(Ml()-Ce>300&&!D.defaultPrevented){if(D.target.click)D.target.click();else if(Be.createEvent){var X=Be.createEvent("MouseEvents");X.initMouseEvent("click",!0,!0,gn,1,oe.screenX,oe.screenY,oe.clientX,oe.clientY,!1,!1,!1,!1,0,null),D.target.dispatchEvent(X)}}})),te.isDragging=te.isGesturing=te.isPressed=!1,f&&V&&!j&&Ee.restart(!0),We&&Z(),_&&V&&_(te),y&&y(te,$)}},le=function(H){return H.touches&&H.touches.length>1&&(te.isGesturing=!0)&&J(H,te.isDragging)},ge=function(){return(te.isGesturing=!1)||P(te)},be=function(H){if(!C(H)){var V=ye(),$=Ge();ue((V-Qe)*pe,($-k)*pe,1),Qe=V,k=$,f&&Ee.restart(!0)}},F=function(H){if(!C(H)){H=Sl(H,u),se&&(Ae=!0);var V=(H.deltaMode===1?l:H.deltaMode===2?gn.innerHeight:1)*m;ue(H.deltaX*V,H.deltaY*V,0),f&&!j&&Ee.restart(!0)}},ae=function(H){if(!C(H)){var V=H.clientX,$=H.clientY,oe=V-te.x,X=$-te.y;te.x=V,te.y=$,Fe=!0,f&&Ee.restart(!0),(oe||X)&&ce(oe,X)}},ee=function(H){te.event=H,B(te)},I=function(H){te.event=H,G(te)},W=function(H){return C(H)||Sl(H,u)&&q(te)};Ee=te._dc=Pi.delayedCall(d||.25,w).pause(),te.deltaX=te.deltaY=0,te._vx=wh(0,50,!0),te._vy=wh(0,50,!0),te.scrollX=ye,te.scrollY=Ge,te.isDragging=te.isGesturing=te.isPressed=!1,e_(this),te.enable=function(D){return te.isEnabled||(en(Xe?Be:a,"scroll",rp),o.indexOf("scroll")>=0&&en(Xe?Be:a,"scroll",be,Tt,ve),o.indexOf("wheel")>=0&&en(a,"wheel",F,Tt,ve),(o.indexOf("touch")>=0&&Q0||o.indexOf("pointer")>=0)&&(en(a,jn[0],xe,Tt,ve),en(Be,jn[2],K),en(Be,jn[3],K),Me&&en(a,"click",Ne,!0,!0),q&&en(a,"click",W),J&&en(Be,"gesturestart",le),P&&en(Be,"gestureend",ge),B&&en(a,fo+"enter",ee),G&&en(a,fo+"leave",I),Y&&en(a,fo+"move",ae)),te.isEnabled=!0,te.isDragging=te.isGesturing=te.isPressed=Fe=We=!1,te._vx.reset(),te._vy.reset(),Qe=ye(),k=Ge(),D&&D.type&&xe(D),fe&&fe(te)),te},te.disable=function(){te.isEnabled&&(ta.filter(function(D){return D!==te&&bl(D.target)}).length||ji(Xe?Be:a,"scroll",rp),te.isPressed&&(te._vx.reset(),te._vy.reset(),ji(j?a:Be,jn[1],_e,!0)),ji(Xe?Be:a,"scroll",be,ve),ji(a,"wheel",F,ve),ji(a,jn[0],xe,ve),ji(Be,jn[2],K),ji(Be,jn[3],K),ji(a,"click",Ne,!0),ji(a,"click",W),ji(Be,"gesturestart",le),ji(Be,"gestureend",ge),ji(a,fo+"enter",ee),ji(a,fo+"leave",I),ji(a,fo+"move",ae),te.isEnabled=te.isPressed=te.isDragging=!1,Se&&Se(te))},te.kill=te.revert=function(){te.disable();var D=ta.indexOf(te);D>=0&&ta.splice(D,1),Wr===te&&(Wr=0)},ta.push(te),j&&bl(a)&&(Wr=te),te.enable(g)},Sb(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();ii.version="3.15.1";ii.create=function(r){return new ii(r)};ii.register=r_;ii.getAll=function(){return ta.slice()};ii.getById=function(r){return ta.filter(function(e){return e.vars.id===r})[0]};t_()&&Pi.registerPlugin(ii);var ke,aa,dt,Dt,An,It,xp,zh,Fl,Pl,Tl,Th,zi,Hh,up,rn,s_,o_,la,M_,sp,b_,nn,fp,w_,T_,Rs,dp,vp,ca,yp,Ps,pp,op,Eh=1,Vi=Date.now,ap=Vi(),Gn=0,El=0,a_=function(e,t,i){var n=En(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return i["_"+t+"Clamp"]=n,n?e.substr(6,e.length-7):e},l_=function(e,t){return t&&(!En(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},Tb=function r(){return El&&requestAnimationFrame(r)},c_=function(){return Hh=1},h_=function(){return Hh=0},Sr=function(e){return e},Al=function(e){return Math.round(e*1e5)/1e5||0},E_=function(){return typeof window<"u"},A_=function(){return ke||E_()&&(ke=window.gsap)&&ke.registerPlugin&&ke},vo=function(e){return!!~xp.indexOf(e)},C_=function(e){return(e==="Height"?yp:dt["inner"+e])||An["client"+e]||It["client"+e]},R_=function(e){return Yr(e,"getBoundingClientRect")||(vo(e)?function(){return kh.width=dt.innerWidth,kh.height=yp,kh}:function(){return qr(e)})},Eb=function(e,t,i){var n=i.d,s=i.d2,o=i.a;return(o=Yr(e,"getBoundingClientRect"))?function(){return o()[n]}:function(){return(t?C_(s):e["client"+s])||0}},Ab=function(e,t){return!t||~er.indexOf(e)?R_(e):function(){return kh}},Mr=function(e,t){var i=t.s,n=t.d2,s=t.d,o=t.a;return Math.max(0,(i="scroll"+n)&&(o=Yr(e,i))?o()-R_(e)()[s]:vo(e)?(An[i]||It[i])-C_(n):e[i]-e["offset"+n])},Ah=function(e,t){for(var i=0;i<la.length;i+=3)(!t||~t.indexOf(la[i+1]))&&e(la[i],la[i+1],la[i+2])},En=function(e){return typeof e=="string"},Gi=function(e){return typeof e=="function"},Cl=function(e){return typeof e=="number"},po=function(e){return typeof e=="object"},wl=function(e,t,i){return e&&e.progress(t?0:1)&&i&&e.pause()},ra=function(e,t,i){if(e.enabled){var n=e._ctx?e._ctx.add(function(){return t(e,i)}):t(e,i);n&&n.totalTime&&(e.callbackAnimation=n)}},sa=Math.abs,P_="left",I_="top",Sp="right",Mp="bottom",go="width",_o="height",Il="Right",Ll="Left",Dl="Top",Nl="Bottom",li="padding",zn="margin",ua="Width",bp="Height",gi="px",Vn=function(e){return dt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Cb=function(e){var t=Vn(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},u_=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},qr=function(e,t){var i=t&&Vn(e)[up]!=="matrix(1, 0, 0, 1, 0, 0)"&&ke.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),n=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return i&&i.progress(0).kill(),n},Vh=function(e,t){var i=t.d2;return e["offset"+i]||e["client"+i]||0},L_=function(e){var t=[],i=e.labels,n=e.duration(),s;for(s in i)t.push(i[s]/n);return t},Rb=function(e){return function(t){return ke.utils.snap(L_(e),t)}},wp=function(e){var t=ke.utils.snap(e),i=Array.isArray(e)&&e.slice(0).sort(function(n,s){return n-s});return i?function(n,s,o){o===void 0&&(o=.001);var a;if(!s)return t(n);if(s>0){for(n-=o,a=0;a<i.length;a++)if(i[a]>=n)return i[a];return i[a-1]}else for(a=i.length,n+=o;a--;)if(i[a]<=n)return i[a];return i[0]}:function(n,s,o){o===void 0&&(o=.001);var a=t(n);return!s||Math.abs(a-n)<o||a-n<0==s<0?a:t(s<0?n-e:n+e)}},Pb=function(e){return function(t,i){return wp(L_(e))(t,i.direction)}},Ch=function(e,t,i,n){return i.split(",").forEach(function(s){return e(t,s,n)})},wi=function(e,t,i,n,s){return e.addEventListener(t,i,{passive:!n,capture:!!s})},bi=function(e,t,i,n){return e.removeEventListener(t,i,!!n)},Rh=function(e,t,i){i=i&&i.wheelHandler,i&&(e(t,"wheel",i),e(t,"touchmove",i))},f_={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Ph={toggleActions:"play",anticipatePin:0},Gh={top:0,left:0,center:.5,bottom:1,right:1},Oh=function(e,t){if(En(e)){var i=e.indexOf("="),n=~i?+(e.charAt(i-1)+1)*parseFloat(e.substr(i+1)):0;~i&&(e.indexOf("%")>i&&(n*=t/100),e=e.substr(0,i-1)),e=n+(e in Gh?Gh[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Ih=function(e,t,i,n,s,o,a,l){var c=s.startColor,u=s.endColor,f=s.fontSize,d=s.indent,h=s.fontWeight,m=Dt.createElement("div"),g=vo(i)||Yr(i,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,_=g?It:i.tagName==="IFRAME"?i.contentDocument.body:i,v=e.indexOf("start")!==-1,T=v?c:u,y="border-color:"+T+";font-size:"+f+";color:"+T+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((p||l)&&g?"fixed;":"absolute;"),(p||l||!g)&&(y+=(n===ai?Sp:Mp)+":"+(o+parseFloat(d))+"px;"),a&&(y+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),m._isStart=v,m.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),m.style.cssText=y,m.innerText=t||t===0?e+"-"+t:e,_.children[0]?_.insertBefore(m,_.children[0]):_.appendChild(m),m._offset=m["offset"+n.op.d2],Fh(m,0,n,v),m},Fh=function(e,t,i,n){var s={display:"block"},o=i[n?"os2":"p2"],a=i[n?"p2":"os2"];e._isFlipped=n,s[i.a+"Percent"]=n?-100:0,s[i.a]=n?"1px":0,s["border"+o+ua]=1,s["border"+a+ua]=0,s[i.p]=t+"px",ke.set(e,s)},ft=[],mp={},Ul,d_=function(){return Vi()-Gn>34&&(Ul||(Ul=requestAnimationFrame(Zr)))},oa=function(){(!nn||!nn.isPressed||nn.startX>It.clientWidth)&&(ct.cache++,nn?Ul||(Ul=requestAnimationFrame(Zr)):Zr(),Gn||So("scrollStart"),Gn=Vi())},lp=function(){T_=dt.innerWidth,w_=dt.innerHeight},Rl=function(e){ct.cache++,(e===!0||!zi&&!b_&&!Dt.fullscreenElement&&!Dt.webkitFullscreenElement&&(!fp||T_!==dt.innerWidth||Math.abs(dt.innerHeight-w_)>dt.innerHeight*.25))&&zh.restart(!0)},yo={},Ib=[],D_=function r(){return bi(rt,"scrollEnd",r)||mo(!0)},So=function(e){return yo[e]&&yo[e].map(function(t){return t()})||Ib},Tn=[],N_=function(e){for(var t=0;t<Tn.length;t+=5)(!e||Tn[t+4]&&Tn[t+4].query===e)&&(Tn[t].style.cssText=Tn[t+1],Tn[t].getBBox&&Tn[t].setAttribute("transform",Tn[t+2]||""),Tn[t+3].uncache=1)},O_=function(){ct.cache++,ct.forEach(function(e){return Gi(e)&&(e.rec=e())})},Tp=function(e,t){var i;for(rn=0;rn<ft.length;rn++)i=ft[rn],i&&(!t||i._ctx===t)&&(e?i.kill(1):i.revert(!0,!0));Ps=!0,t&&N_(t),t||So("revert")},F_=function(e,t){ct.cache++,(t||!sn)&&ct.forEach(function(i){return Gi(i)&&i.cacheID++&&(i.rec=0)}),En(e)&&(vp=e,dt.history.scrollRestoration!==e&&(dt.history.scrollRestoration=e))},sn,xo=0,p_,Lb=function(){if(p_!==xo){var e=p_=xo;requestAnimationFrame(function(){return e===xo&&mo(!0)})}},U_=function(){It.appendChild(ca),yp=!nn&&ca.offsetHeight||dt.innerHeight,It.removeChild(ca)},m_=function(e){return Fl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},mo=function(e,t){if(An=Dt.documentElement,It=Dt.body,xp=[dt,Dt,An,It],Gn&&!e&&!Ps){wi(rt,"scrollEnd",D_);return}U_(),sn=rt.isRefreshing=!0,Ps||O_();var i=So("refreshInit");M_&&rt.sort(),t||Tp(),ct.forEach(function(n){Gi(n)&&(n.smooth&&(n.target.style.scrollBehavior="auto"),n(0))}),ft.slice(0).forEach(function(n){return n.refresh()}),Ps=!1,ft.forEach(function(n){if(n._subPinOffset&&n.pin){var s=n.vars.horizontal?"offsetWidth":"offsetHeight",o=n.pin[s];n.revert(!0,1),n.adjustPinSpacing(n.pin[s]-o),n.refresh()}}),pp=1,m_(!0),ft.forEach(function(n){var s=Mr(n.scroller,n._dir),o=n.vars.end==="max"||n._endClamp&&n.end>s,a=n._startClamp&&n.start>=s;(o||a)&&n.setPositions(a?s-1:n.start,o?Math.max(a?s:n.start+1,s):n.end,!0)}),m_(!1),pp=0,i.forEach(function(n){return n&&n.render&&n.render(-1)}),ct.forEach(function(n){Gi(n)&&(n.smooth&&requestAnimationFrame(function(){return n.target.style.scrollBehavior="smooth"}),n.rec&&n(n.rec))}),F_(vp,1),zh.pause(),xo++,sn=2,Zr(2),ft.forEach(function(n){return Gi(n.vars.onRefresh)&&n.vars.onRefresh(n)}),sn=rt.isRefreshing=!1,So("refresh")},gp=0,Uh=1,Ol,Zr=function(e){if(e===2||!sn&&!Ps){rt.isUpdating=!0,Ol&&Ol.update(0);var t=ft.length,i=Vi(),n=i-ap>=50,s=t&&ft[0].scroll();if(Uh=gp>s?-1:1,sn||(gp=s),n&&(Gn&&!Hh&&i-Gn>200&&(Gn=0,So("scrollEnd")),Tl=ap,ap=i),Uh<0){for(rn=t;rn-- >0;)ft[rn]&&ft[rn].update(0,n);Uh=1}else for(rn=0;rn<t;rn++)ft[rn]&&ft[rn].update(0,n);rt.isUpdating=!1}Ul=0},_p=[P_,I_,Mp,Sp,zn+Nl,zn+Il,zn+Dl,zn+Ll,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Bh=_p.concat([go,_o,"boxSizing","max"+ua,"max"+bp,"position",zn,li,li+Dl,li+Il,li+Nl,li+Ll]),Db=function(e,t,i){ha(i);var n=e._gsap;if(n.spacerIsNative)ha(n.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},cp=function(e,t,i,n){if(!e._gsap.swappedIn){for(var s=_p.length,o=t.style,a=e.style,l;s--;)l=_p[s],o[l]=i[l];o.position=i.position==="absolute"?"absolute":"relative",i.display==="inline"&&(o.display="inline-block"),a[Mp]=a[Sp]="auto",o.flexBasis=i.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[go]=Vh(e,ki)+gi,o[_o]=Vh(e,ai)+gi,o[li]=a[zn]=a[I_]=a[P_]="0",ha(n),a[go]=a["max"+ua]=i[go],a[_o]=a["max"+bp]=i[_o],a[li]=i[li],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Nb=/([A-Z])/g,ha=function(e){if(e){var t=e.t.style,i=e.length,n=0,s,o;for((e.t._gsap||ke.core.getCache(e.t)).uncache=1;n<i;n+=2)o=e[n+1],s=e[n],o?t[s]=o:t[s]&&t.removeProperty(s.replace(Nb,"-$1").toLowerCase())}},Lh=function(e){for(var t=Bh.length,i=e.style,n=[],s=0;s<t;s++)n.push(Bh[s],i[Bh[s]]);return n.t=e,n},Ob=function(e,t,i){for(var n=[],s=e.length,o=i?8:0,a;o<s;o+=2)a=e[o],n.push(a,a in t?t[a]:e[o+1]);return n.t=e.t,n},kh={left:0,top:0},g_=function(e,t,i,n,s,o,a,l,c,u,f,d,h,m){Gi(e)&&(e=e(l)),En(e)&&e.substr(0,3)==="max"&&(e=d+(e.charAt(4)==="="?Oh("0"+e.substr(3),i):0));var g=h?h.time():0,p,_,v;if(h&&h.seek(0),isNaN(e)||(e=+e),Cl(e))h&&(e=ke.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,d,e)),a&&Fh(a,i,n,!0);else{Gi(t)&&(t=t(l));var T=(e||"0").split(" "),y,S,M,x;v=tn(t,l)||It,y=qr(v)||{},(!y||!y.left&&!y.top)&&Vn(v).display==="none"&&(x=v.style.display,v.style.display="block",y=qr(v),x?v.style.display=x:v.style.removeProperty("display")),S=Oh(T[0],y[n.d]),M=Oh(T[1]||"0",i),e=y[n.p]-c[n.p]-u+S+s-M,a&&Fh(a,M,n,i-M<20||a._isStart&&M>20),i-=i-M}if(m&&(l[m]=e||-.001,e<0&&(e=0)),o){var b=e+i,R=o._isStart;p="scroll"+n.d2,Fh(o,b,n,R&&b>20||!R&&(f?Math.max(It[p],An[p]):o.parentNode[p])<=b+1),f&&(c=qr(a),f&&(o.style[n.op.p]=c[n.op.p]-n.op.m-o._offset+gi))}return h&&v&&(p=qr(v),h.seek(d),_=qr(v),h._caScrollDist=p[n.p]-_[n.p],e=e/h._caScrollDist*d),h&&h.seek(g),h?e:Math.round(e)},Fb=/(webkit|moz|length|cssText|inset)/i,__=function(e,t,i,n){if(e.parentNode!==t){var s=e.style,o,a;if(t===It){e._stOrig=s.cssText,a=Vn(e);for(o in a)!+o&&!Fb.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=i,s.left=n}else s.cssText=e._stOrig;ke.core.getCache(e).uncache=1,t.appendChild(e)}},B_=function(e,t,i){var n=t,s=n;return function(o){var a=Math.round(e());return a!==n&&a!==s&&Math.abs(a-n)>3&&Math.abs(a-s)>3&&(o=a,i&&i()),s=n,n=Math.round(o),n}},Dh=function(e,t,i){var n={};n[t.p]="+="+i,ke.set(e,n)},x_=function(e,t){var i=Xr(e,t),n="_scroll"+t.p2,s=function o(a,l,c,u,f){var d=o.tween,h=l.onComplete,m={};c=c||i();var g=B_(i,c,function(){d.kill(),o.tween=0});return f=u&&f||0,u=u||a-c,d&&d.kill(),l[n]=a,l.inherit=!1,l.modifiers=m,m[n]=function(){return g(c+u*d.ratio+f*d.ratio*d.ratio)},l.onUpdate=function(){ct.cache++,o.tween&&Zr()},l.onComplete=function(){o.tween=0,h&&h.call(d)},d=o.tween=ke.to(e,l),d};return e[n]=i,i.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},wi(e,"wheel",i.wheelHandler),rt.isTouch&&wi(e,"touchmove",i.wheelHandler),s},rt=(function(){function r(t,i){aa||r.register(ke)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),dp(this),this.init(t,i)}var e=r.prototype;return e.init=function(i,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!El){this.update=this.refresh=this.kill=Sr;return}i=u_(En(i)||Cl(i)||i.nodeType?{trigger:i}:i,Ph);var s=i,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,f=s.scrub,d=s.trigger,h=s.pin,m=s.pinSpacing,g=s.invalidateOnRefresh,p=s.anticipatePin,_=s.onScrubComplete,v=s.onSnapComplete,T=s.once,y=s.snap,S=s.pinReparent,M=s.pinSpacer,x=s.containerAnimation,b=s.fastScrollEnd,R=s.preventOverlaps,A=i.horizontal||i.containerAnimation&&i.horizontal!==!1?ki:ai,N=!f&&f!==0,O=tn(i.scroller||dt),L=ke.core.getCache(O),B=vo(O),G=("pinType"in i?i.pinType:Yr(O,"pinType")||B&&"fixed")==="fixed",Y=[i.onEnter,i.onLeave,i.onEnterBack,i.onLeaveBack],U=N&&i.toggleActions.split(" "),j="markers"in i?i.markers:Ph.markers,J=B?0:parseFloat(Vn(O)["border"+A.p2+ua])||0,P=this,se=i.onRefreshInit&&function(){return i.onRefreshInit(P)},fe=Eb(O,B,A),Se=Ab(O,B),q=0,pe=0,ve=0,Me=Xr(O,A),he,Ue,ot,Ee,We,Fe,Ae,Le,at,te,Ye,_t,Tt,ye,Ge,Qe,k,Ze,Xe,Be,me,je,Ce,Ne,C,w,Z,ue,ce,_e,xe,K,le,ge,be,F,ae,ee,I;if(P._startClamp=P._endClamp=!1,P._dir=A,p*=45,P.scroller=O,P.scroll=x?x.time.bind(x):Me,Ee=Me(),Ps&&Me.rec==null&&(Me.rec=Ee),P.vars=i,n=n||i.animation,"refreshPriority"in i&&(M_=1,i.refreshPriority===-9999&&(Ol=P)),L.tweenScroll=L.tweenScroll||{top:x_(O,ai),left:x_(O,ki)},P.tweenTo=he=L.tweenScroll[A.p],P.scrubDuration=function($){le=Cl($)&&$,le?K?K.duration($):K=ke.to(n,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:le,paused:!0,onComplete:function(){return _&&_(P)}}):(K&&K.progress(1).kill(),K=0)},n&&(n.vars.lazy=!1,n._initted&&!P.isReverted||n.vars.immediateRender!==!1&&i.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),P.animation=n.pause(),n.scrollTrigger=P,P.scrubDuration(f),_e=0,l||(l=n.vars.id)),y&&((!po(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in It.style&&ke.set(B?[It,An]:O,{scrollBehavior:"auto"}),ct.forEach(function($){return Gi($)&&$.target===(B?Dt.scrollingElement||An:O)&&($.smooth=!1)}),ot=Gi(y.snapTo)?y.snapTo:y.snapTo==="labels"?Rb(n):y.snapTo==="labelsDirectional"?Pb(n):y.directional!==!1?function($,oe){return wp(y.snapTo)($,Vi()-pe<500?0:oe.direction)}:ke.utils.snap(y.snapTo),ge=y.duration||{min:.1,max:2},ge=po(ge)?Pl(ge.min,ge.max):Pl(ge,ge),be=ke.delayedCall(y.delay||le/2||.1,function(){var $=Me(),oe=Vi()-pe<500,X=he.tween;if((oe||Math.abs(P.getVelocity())<10)&&!X&&!Hh&&q!==$){var de=($-Fe)/ye,Ie=n&&!N?n.totalProgress():de,Re=oe?0:(Ie-xe)/(Vi()-Tl)*1e3||0,it=ke.utils.clamp(-de,1-de,sa(Re/2)*Re/.185),xt=de+(y.inertia===!1?0:it),wt,lt,ut=y,vt=ut.onStart,et=ut.onInterrupt,si=ut.onComplete;if(wt=ot(xt,P),Cl(wt)||(wt=xt),lt=Math.max(0,Math.round(Fe+wt*ye)),$<=Ae&&$>=Fe&&lt!==$){if(X&&!X._initted&&X.data<=sa(lt-$))return;y.inertia===!1&&(it=wt-de),he(lt,{duration:ge(sa(Math.max(sa(xt-Ie),sa(wt-Ie))*.185/Re/.05||0)),ease:y.ease||"power3",data:sa(lt-$),onInterrupt:function(){return be.restart(!0)&&et&&ra(P,et)},onComplete:function(){P.update(),q=Me(),n&&!N&&(K?K.resetTo("totalProgress",wt,n._tTime/n._tDur):n.progress(wt)),_e=xe=n&&!N?n.totalProgress():P.progress,v&&v(P),si&&ra(P,si)}},$,it*ye,lt-$-it*ye),vt&&ra(P,vt,he.tween)}}else P.isActive&&q!==$&&be.restart(!0)}).pause()),l&&(mp[l]=P),d=P.trigger=tn(d||h!==!0&&h),I=d&&d._gsap&&d._gsap.stRevert,I&&(I=I(P)),h=h===!0?d:tn(h),En(a)&&(a={targets:d,className:a}),h&&(m===!1||m===zn||(m=!m&&h.parentNode&&h.parentNode.style&&Vn(h.parentNode).display==="flex"?!1:li),P.pin=h,Ue=ke.core.getCache(h),Ue.spacer?Ge=Ue.pinState:(M&&(M=tn(M),M&&!M.nodeType&&(M=M.current||M.nativeElement),Ue.spacerIsNative=!!M,M&&(Ue.spacerState=Lh(M))),Ue.spacer=Ze=M||Dt.createElement("div"),Ze.classList.add("pin-spacer"),l&&Ze.classList.add("pin-spacer-"+l),Ue.pinState=Ge=Lh(h)),i.force3D!==!1&&ke.set(h,{force3D:!0}),P.spacer=Ze=Ue.spacer,ce=Vn(h),Ne=ce[m+A.os2],Be=ke.getProperty(h),me=ke.quickSetter(h,A.a,gi),cp(h,Ze,ce),k=Lh(h)),j){_t=po(j)?u_(j,f_):f_,te=Ih("scroller-start",l,O,A,_t,0),Ye=Ih("scroller-end",l,O,A,_t,0,te),Xe=te["offset"+A.op.d2];var W=tn(Yr(O,"content")||O);Le=this.markerStart=Ih("start",l,W,A,_t,Xe,0,x),at=this.markerEnd=Ih("end",l,W,A,_t,Xe,0,x),x&&(ee=ke.quickSetter([Le,at],A.a,gi)),!G&&!(er.length&&Yr(O,"fixedMarkers")===!0)&&(Cb(B?It:O),ke.set([te,Ye],{force3D:!0}),w=ke.quickSetter(te,A.a,gi),ue=ke.quickSetter(Ye,A.a,gi))}if(x){var D=x.vars.onUpdate,H=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){P.update(0,0,1),D&&D.apply(x,H||[])})}if(P.previous=function(){return ft[ft.indexOf(P)-1]},P.next=function(){return ft[ft.indexOf(P)+1]},P.revert=function($,oe){if(!oe)return P.kill(!0);var X=$!==!1||!P.enabled,de=zi;X!==P.isReverted&&(X&&(F=Math.max(Me(),P.scroll.rec||0),ve=P.progress,ae=n&&n.progress()),Le&&[Le,at,te,Ye].forEach(function(Ie){return Ie.style.display=X?"none":"block"}),X&&(zi=P,P.update(X)),h&&(!S||!P.isActive)&&(X?Db(h,Ze,Ge):cp(h,Ze,Vn(h),C)),X||P.update(X),zi=de,P.isReverted=X)},P.refresh=function($,oe,X,de){if(!((zi||!P.enabled)&&!oe)){if(h&&$&&Gn){wi(r,"scrollEnd",D_);return}!sn&&se&&se(P),zi=P,he.tween&&!X&&(he.tween.kill(),he.tween=0),K&&K.pause(),g&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(Q){return Q.vars.immediateRender&&Q.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var Ie=fe(),Re=Se(),it=x?x.duration():Mr(O,A),xt=ye<=.01||!ye,wt=0,lt=de||0,ut=po(X)?X.end:i.end,vt=i.endTrigger||d,et=po(X)?X.start:i.start||(i.start===0||!d?0:h?"0 0":"0 100%"),si=P.pinnedContainer=i.pinnedContainer&&tn(i.pinnedContainer,P),Ft=d&&Math.max(0,ft.indexOf(P))||0,Kt=Ft,oi,fi,yn,Wo,di,Qt,Fn,sl,jc,gs,E,z,re;for(j&&po(X)&&(z=ke.getProperty(te,A.p),re=ke.getProperty(Ye,A.p));Kt-- >0;)Qt=ft[Kt],Qt.end||Qt.refresh(0,1)||(zi=P),Fn=Qt.pin,Fn&&(Fn===d||Fn===h||Fn===si)&&!Qt.isReverted&&(gs||(gs=[]),gs.unshift(Qt),Qt.revert(!0,!0)),Qt!==ft[Kt]&&(Ft--,Kt--);for(Gi(et)&&(et=et(P)),et=a_(et,"start",P),Fe=g_(et,d,Ie,A,Me(),Le,te,P,Re,J,G,it,x,P._startClamp&&"_startClamp")||(h?-.001:0),Gi(ut)&&(ut=ut(P)),En(ut)&&!ut.indexOf("+=")&&(~ut.indexOf(" ")?ut=(En(et)?et.split(" ")[0]:"")+ut:(wt=Oh(ut.substr(2),Ie),ut=En(et)?et:(x?ke.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,Fe):Fe)+wt,vt=d)),ut=a_(ut,"end",P),Ae=Math.max(Fe,g_(ut||(vt?"100% 0":it),vt,Ie,A,Me()+wt,at,Ye,P,Re,J,G,it,x,P._endClamp&&"_endClamp"))||-.001,wt=0,Kt=Ft;Kt--;)Qt=ft[Kt]||{},Fn=Qt.pin,Fn&&Qt.start-Qt._pinPush<=Fe&&!x&&Qt.end>0&&(oi=Qt.end-(P._startClamp?Math.max(0,Qt.start):Qt.start),(Fn===d&&Qt.start-Qt._pinPush<Fe||Fn===si)&&isNaN(et)&&(wt+=oi*(1-Qt.progress)),Fn===h&&(lt+=oi));if(Fe+=wt,Ae+=wt,P._startClamp&&(P._startClamp+=wt),P._endClamp&&!sn&&(P._endClamp=Ae||-.001,Ae=Math.min(Ae,Mr(O,A))),ye=Ae-Fe||(Fe-=.01)&&.001,xt&&(ve=ke.utils.clamp(0,1,ke.utils.normalize(Fe,Ae,F))),P._pinPush=lt,Le&&wt&&(oi={},oi[A.a]="+="+wt,si&&(oi[A.p]="-="+Me()),ke.set([Le,at],oi)),h&&!(pp&&P.end>=Mr(O,A)))oi=Vn(h),Wo=A===ai,yn=Me(),je=parseFloat(Be(A.a))+lt,!it&&Ae>1&&(E=(B?Dt.scrollingElement||An:O).style,E={style:E,value:E["overflow"+A.a.toUpperCase()]},B&&Vn(It)["overflow"+A.a.toUpperCase()]!=="scroll"&&(E.style["overflow"+A.a.toUpperCase()]="scroll")),cp(h,Ze,oi),k=Lh(h),fi=qr(h,!0),sl=G&&Xr(O,Wo?ki:ai)(),m?(C=[m+A.os2,ye+lt+gi],C.t=Ze,Kt=m===li?Vh(h,A)+ye+lt:0,Kt&&(C.push(A.d,Kt+gi),Ze.style.flexBasis!=="auto"&&(Ze.style.flexBasis=Kt+gi)),ha(C),si&&ft.forEach(function(Q){Q.pin===si&&Q.vars.pinSpacing!==!1&&(Q._subPinOffset=!0)}),G&&Me(F)):(Kt=Vh(h,A),Kt&&Ze.style.flexBasis!=="auto"&&(Ze.style.flexBasis=Kt+gi)),G&&(di={top:fi.top+(Wo?yn-Fe:sl)+gi,left:fi.left+(Wo?sl:yn-Fe)+gi,boxSizing:"border-box",position:"fixed"},di[go]=di["max"+ua]=Math.ceil(fi.width)+gi,di[_o]=di["max"+bp]=Math.ceil(fi.height)+gi,di[zn]=di[zn+Dl]=di[zn+Il]=di[zn+Nl]=di[zn+Ll]="0",di[li]=oi[li],di[li+Dl]=oi[li+Dl],di[li+Il]=oi[li+Il],di[li+Nl]=oi[li+Nl],di[li+Ll]=oi[li+Ll],Qe=Ob(Ge,di,S),sn&&Me(0)),n?(jc=n._initted,sp(1),n.render(n.duration(),!0,!0),Ce=Be(A.a)-je+ye+lt,Z=Math.abs(ye-Ce)>1,G&&Z&&Qe.splice(Qe.length-2,2),n.render(0,!0,!0),jc||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),sp(0)):Ce=ye,E&&(E.value?E.style["overflow"+A.a.toUpperCase()]=E.value:E.style.removeProperty("overflow-"+A.a));else if(d&&Me()&&!x)for(fi=d.parentNode;fi&&fi!==It;)fi._pinOffset&&(Fe-=fi._pinOffset,Ae-=fi._pinOffset),fi=fi.parentNode;gs&&gs.forEach(function(Q){return Q.revert(!1,!0)}),P.start=Fe,P.end=Ae,Ee=We=sn?F:Me(),!x&&!sn&&!Ps&&(Ee<F&&Me(F),P.scroll.rec=0),P.revert(!1,!0),pe=Vi(),be&&(q=-1,be.restart(!0)),zi=0,n&&N&&(n._initted||ae)&&n.progress()!==ae&&n.progress(ae||0,!0).render(n.time(),!0,!0),(xt||ve!==P.progress||x||g||n&&!n._initted)&&(n&&!N&&(n._initted||ve||n.vars.immediateRender!==!1)&&n.totalProgress(x&&Fe<-.001&&!ve?ke.utils.normalize(Fe,Ae,0):ve,!0),P.progress=xt||(Ee-Fe)/ye===ve?0:ve),h&&m&&(Ze._pinOffset=Math.round(P.progress*Ce)),K&&K.invalidate(),isNaN(z)||(z-=ke.getProperty(te,A.p),re-=ke.getProperty(Ye,A.p),Dh(te,A,z),Dh(Le,A,z-(de||0)),Dh(Ye,A,re),Dh(at,A,re-(de||0))),xt&&!sn&&P.update(),u&&!sn&&!Tt&&(Tt=!0,u(P),Tt=!1)}},P.getVelocity=function(){return(Me()-We)/(Vi()-Tl)*1e3||0},P.endAnimation=function(){wl(P.callbackAnimation),n&&(K?K.progress(1):n.paused()?N||wl(n,P.direction<0,1):wl(n,n.reversed()))},P.labelToScroll=function($){return n&&n.labels&&(Fe||P.refresh()||Fe)+n.labels[$]/n.duration()*ye||0},P.getTrailing=function($){var oe=ft.indexOf(P),X=P.direction>0?ft.slice(0,oe).reverse():ft.slice(oe+1);return(En($)?X.filter(function(de){return de.vars.preventOverlaps===$}):X).filter(function(de){return P.direction>0?de.end<=Fe:de.start>=Ae})},P.update=function($,oe,X){if(!(x&&!X&&!$)){var de=sn===!0?F:P.scroll(),Ie=$?0:(de-Fe)/ye,Re=Ie<0?0:Ie>1?1:Ie||0,it=P.progress,xt,wt,lt,ut,vt,et,si,Ft;if(oe&&(We=Ee,Ee=x?Me():de,y&&(xe=_e,_e=n&&!N?n.totalProgress():Re)),p&&h&&!zi&&!Eh&&Gn&&(!Re&&Fe<de+(de-We)/(Vi()-Tl)*p?Re=1e-4:Re===1&&Ae>de+(de-We)/(Vi()-Tl)*p&&(Re=.9999)),Re!==it&&P.enabled){if(xt=P.isActive=!!Re&&Re<1,wt=!!it&&it<1,et=xt!==wt,vt=et||!!Re!=!!it,P.direction=Re>it?1:-1,P.progress=Re,vt&&!zi&&(lt=Re&&!it?0:Re===1?1:it===1?2:3,N&&(ut=!et&&U[lt+1]!=="none"&&U[lt+1]||U[lt],Ft=n&&(ut==="complete"||ut==="reset"||ut in n))),R&&(et||Ft)&&(Ft||f||!n)&&(Gi(R)?R(P):P.getTrailing(R).forEach(function(yn){return yn.endAnimation()})),N||(K&&!zi&&!Eh?(K._dp._time-K._start!==K._time&&K.render(K._dp._time-K._start),K.resetTo?K.resetTo("totalProgress",Re,n._tTime/n._tDur):(K.vars.totalProgress=Re,K.invalidate().restart())):n&&n.totalProgress(Re,!!(zi&&(pe||$)))),h){if($&&m&&(Ze.style[m+A.os2]=Ne),!G)me(Al(je+Ce*Re));else if(vt){if(si=!$&&Re>it&&Ae+1>de&&de+1>=Mr(O,A),S)if(!$&&(xt||si)){var Kt=qr(h,!0),oi=de-Fe;__(h,It,Kt.top+(A===ai?oi:0)+gi,Kt.left+(A===ai?0:oi)+gi)}else __(h,Ze);ha(xt||si?Qe:k),Z&&Re<1&&xt||me(je+(Re===1&&!si?Ce:0))}}y&&!he.tween&&!zi&&!Eh&&be.restart(!0),a&&(et||T&&Re&&(Re<1||!op))&&Fl(a.targets).forEach(function(yn){return yn.classList[xt||T?"add":"remove"](a.className)}),o&&!N&&!$&&o(P),vt&&!zi?(N&&(Ft&&(ut==="complete"?n.pause().totalProgress(1):ut==="reset"?n.restart(!0).pause():ut==="restart"?n.restart(!0):n[ut]()),o&&o(P)),(et||!op)&&(c&&et&&ra(P,c),Y[lt]&&ra(P,Y[lt]),T&&(Re===1?P.kill(!1,1):Y[lt]=0),et||(lt=Re===1?1:3,Y[lt]&&ra(P,Y[lt]))),b&&!xt&&Math.abs(P.getVelocity())>(Cl(b)?b:2500)&&(wl(P.callbackAnimation),K?K.progress(1):wl(n,ut==="reverse"?1:!Re,1))):N&&o&&!zi&&o(P)}if(ue){var fi=x?de/x.duration()*(x._caScrollDist||0):de;w(fi+(te._isFlipped?1:0)),ue(fi)}ee&&ee(-de/x.duration()*(x._caScrollDist||0))}},P.enable=function($,oe){P.enabled||(P.enabled=!0,wi(O,"resize",Rl),B||wi(O,"scroll",oa),se&&wi(r,"refreshInit",se),$!==!1&&(P.progress=ve=0,Ee=We=q=Me()),oe!==!1&&P.refresh())},P.getTween=function($){return $&&he?he.tween:K},P.setPositions=function($,oe,X,de){if(x){var Ie=x.scrollTrigger,Re=x.duration(),it=Ie.end-Ie.start;$=Ie.start+it*$/Re,oe=Ie.start+it*oe/Re}P.refresh(!1,!1,{start:l_($,X&&!!P._startClamp),end:l_(oe,X&&!!P._endClamp)},de),P.update()},P.adjustPinSpacing=function($){if(C&&$){var oe=C.indexOf(A.d)+1;C[oe]=parseFloat(C[oe])+$+gi,C[1]=parseFloat(C[1])+$+gi,ha(C)}},P.disable=function($,oe){if($!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,oe||K&&K.pause(),F=0,Ue&&(Ue.uncache=1),se&&bi(r,"refreshInit",se),be&&(be.pause(),he.tween&&he.tween.kill()&&(he.tween=0)),!B)){for(var X=ft.length;X--;)if(ft[X].scroller===O&&ft[X]!==P)return;bi(O,"resize",Rl),B||bi(O,"scroll",oa)}},P.kill=function($,oe){P.disable($,oe),K&&!oe&&K.kill(),l&&delete mp[l];var X=ft.indexOf(P);X>=0&&ft.splice(X,1),X===rn&&Uh>0&&rn--,X=0,ft.forEach(function(de){return de.scroller===P.scroller&&(X=1)}),X||sn||Ps||(P.scroll.rec=0),n&&(n.scrollTrigger=null,$&&n.revert({kill:!1}),oe||n.kill()),Le&&[Le,at,te,Ye].forEach(function(de){return de.parentNode&&de.parentNode.removeChild(de)}),Ol===P&&(Ol=0),h&&(Ue&&(Ue.uncache=1),X=0,ft.forEach(function(de){return de.pin===h&&X++}),X||(Ue.spacer=0)),i.onKill&&i.onKill(P)},ft.push(P),P.enable(!1,!1),I&&I(P),n&&n.add&&!ye){var V=P.update;P.update=function(){P.update=V,ct.cache++,Fe||Ae||P.refresh()},ke.delayedCall(.01,P.update),ye=.01,Fe=Ae=0}else P.refresh();h&&Lb()},r.register=function(i){return aa||(ke=i||A_(),E_()&&window.document&&r.enable(),aa=El),aa},r.defaults=function(i){if(i)for(var n in i)Ph[n]=i[n];return Ph},r.disable=function(i,n){El=0,ft.forEach(function(o){return o[n?"kill":"disable"](i)}),bi(dt,"wheel",oa),bi(Dt,"scroll",oa),clearInterval(Th),bi(Dt,"touchcancel",Sr),bi(It,"touchstart",Sr),Ch(bi,Dt,"pointerdown,touchstart,mousedown",c_),Ch(bi,Dt,"pointerup,touchend,mouseup",h_),zh.kill(),Ah(bi);for(var s=0;s<ct.length;s+=3)Rh(bi,ct[s],ct[s+1]),Rh(bi,ct[s],ct[s+2])},r.enable=function(){if(dt=window,Dt=document,An=Dt.documentElement,It=Dt.body,ke){if(Fl=ke.utils.toArray,Pl=ke.utils.clamp,dp=ke.core.context||Sr,sp=ke.core.suppressOverwrites||Sr,vp=dt.history.scrollRestoration||"auto",gp=dt.pageYOffset||0,ke.core.globals("ScrollTrigger",r),It){El=1,ca=document.createElement("div"),ca.style.height="100vh",ca.style.position="absolute",U_(),Tb(),ii.register(ke),r.isTouch=ii.isTouch,Rs=ii.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),fp=ii.isTouch===1,wi(dt,"wheel",oa),xp=[dt,Dt,An,It],ke.matchMedia?(r.matchMedia=function(u){var f=ke.matchMedia(),d;for(d in u)f.add(d,u[d]);return f},ke.addEventListener("matchMediaInit",function(){O_(),Tp()}),ke.addEventListener("matchMediaRevert",function(){return N_()}),ke.addEventListener("matchMedia",function(){mo(0,1),So("matchMedia")}),ke.matchMedia().add("(orientation: portrait)",function(){return lp(),lp})):console.warn("Requires GSAP 3.11.0 or later"),lp(),wi(Dt,"scroll",oa);var i=It.hasAttribute("style"),n=It.style,s=n.borderTopStyle,o=ke.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",a=qr(It),ai.m=Math.round(a.top+ai.sc())||0,ki.m=Math.round(a.left+ki.sc())||0,s?n.borderTopStyle=s:n.removeProperty("border-top-style"),i||(It.setAttribute("style",""),It.removeAttribute("style")),Th=setInterval(d_,250),ke.delayedCall(.5,function(){return Eh=0}),wi(Dt,"touchcancel",Sr),wi(It,"touchstart",Sr),Ch(wi,Dt,"pointerdown,touchstart,mousedown",c_),Ch(wi,Dt,"pointerup,touchend,mouseup",h_),up=ke.utils.checkPrefix("transform"),Bh.push(up),aa=Vi(),zh=ke.delayedCall(.2,mo).pause(),la=[Dt,"visibilitychange",function(){var u=dt.innerWidth,f=dt.innerHeight;Dt.hidden?(s_=u,o_=f):(s_!==u||o_!==f)&&Rl()},Dt,"DOMContentLoaded",mo,dt,"load",mo,dt,"resize",Rl],Ah(wi),ft.forEach(function(u){return u.enable(0,1)}),l=0;l<ct.length;l+=3)Rh(bi,ct[l],ct[l+1]),Rh(bi,ct[l],ct[l+2])}else if(Dt){var c=function u(){r.enable(),Dt.removeEventListener("DOMContentLoaded",u)};Dt.addEventListener("DOMContentLoaded",c)}}},r.config=function(i){"limitCallbacks"in i&&(op=!!i.limitCallbacks);var n=i.syncInterval;n&&clearInterval(Th)||(Th=n)&&setInterval(d_,n),"ignoreMobileResize"in i&&(fp=r.isTouch===1&&i.ignoreMobileResize),"autoRefreshEvents"in i&&(Ah(bi)||Ah(wi,i.autoRefreshEvents||"none"),b_=(i.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(i,n){var s=tn(i),o=ct.indexOf(s),a=vo(s);~o&&ct.splice(o,a?6:2),n&&(a?er.unshift(dt,n,It,n,An,n):er.unshift(s,n))},r.clearMatchMedia=function(i){ft.forEach(function(n){return n._ctx&&n._ctx.query===i&&n._ctx.kill(!0,!0)})},r.isInViewport=function(i,n,s){var o=(En(i)?tn(i):i).getBoundingClientRect(),a=o[s?go:_o]*n||0;return s?o.right-a>0&&o.left+a<dt.innerWidth:o.bottom-a>0&&o.top+a<dt.innerHeight},r.positionInViewport=function(i,n,s){En(i)&&(i=tn(i));var o=i.getBoundingClientRect(),a=o[s?go:_o],l=n==null?a/2:n in Gh?Gh[n]*a:~n.indexOf("%")?parseFloat(n)*a/100:parseFloat(n)||0;return s?(o.left+l)/dt.innerWidth:(o.top+l)/dt.innerHeight},r.killAll=function(i){if(ft.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),i!==!0){var n=yo.killAll||[];yo={},n.forEach(function(s){return s()})}},r})();rt.version="3.15.1";rt.saveStyles=function(r){return r?Fl(r).forEach(function(e){if(e&&e.style){var t=Tn.indexOf(e);t>=0&&Tn.splice(t,5),Tn.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),ke.core.getCache(e),dp())}}):Tn};rt.revert=function(r,e){return Tp(!r,e)};rt.create=function(r,e){return new rt(r,e)};rt.refresh=function(r){return r?Rl(!0):(aa||rt.register())&&mo(!0)};rt.update=function(r){return++ct.cache&&Zr(r===!0?2:0)};rt.clearScrollMemory=F_;rt.maxScroll=function(r,e){return Mr(r,e?ki:ai)};rt.getScrollFunc=function(r,e){return Xr(tn(r),e?ki:ai)};rt.getById=function(r){return mp[r]};rt.getAll=function(){return ft.filter(function(r){return r.vars.id!=="ScrollSmoother"})};rt.isScrolling=function(){return!!Gn};rt.snapDirectional=wp;rt.addEventListener=function(r,e){var t=yo[r]||(yo[r]=[]);~t.indexOf(e)||t.push(e)};rt.removeEventListener=function(r,e){var t=yo[r],i=t&&t.indexOf(e);i>=0&&t.splice(i,1)};rt.batch=function(r,e){var t=[],i={},n=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var f=[],d=[],h=ke.delayedCall(n,function(){u(f,d),f=[],d=[]}).pause();return function(m){f.length||h.restart(!0),f.push(m.trigger),d.push(m),s<=f.length&&h.progress(1)}},a;for(a in e)i[a]=a.substr(0,2)==="on"&&Gi(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return Gi(s)&&(s=s(),wi(rt,"refresh",function(){return s=e.batchMax()})),Fl(r).forEach(function(l){var c={};for(a in i)c[a]=i[a];c.trigger=l,t.push(rt.create(c))}),t};var v_=function(e,t,i,n){return t>n?e(n):t<0&&e(0),i>n?(n-t)/(i-t):i<0?t/(t-i):1},hp=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(ii.isTouch?" pinch-zoom":""):"none",e===An&&r(It,t)},Nh={auto:1,scroll:1},Ub=function(e){var t=e.event,i=e.target,n=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||ke.core.getCache(s),a=Vi(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==It&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Nh[(l=Vn(s)).overflowY]||Nh[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==i&&!vo(s)&&(Nh[(l=Vn(s)).overflowY]||Nh[l.overflowX]),o._isScrollT=a}(o._isScroll||n==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},k_=function(e,t,i,n){return ii.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:n=n&&Ub,onPress:n,onDrag:n,onScroll:n,onEnable:function(){return i&&wi(Dt,ii.eventTypes[0],S_,!1,!0)},onDisable:function(){return bi(Dt,ii.eventTypes[0],S_,!0)}})},Bb=/(input|label|select|textarea)/i,y_,S_=function(e){var t=Bb.test(e.target.tagName);(t||y_)&&(e._gsapAllow=!0,y_=t)},kb=function(e){po(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,i=t.normalizeScrollX,n=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=tn(e.target)||An,u=ke.core.globals().ScrollSmoother,f=u&&u.get(),d=Rs&&(e.content&&tn(e.content)||f&&e.content!==!1&&!f.smooth()&&f.content()),h=Xr(c,ai),m=Xr(c,ki),g=1,p=(ii.isTouch&&dt.visualViewport?dt.visualViewport.scale*dt.visualViewport.width:dt.outerWidth)/dt.innerWidth,_=0,v=Gi(n)?function(){return n(a)}:function(){return n||2.8},T,y,S=k_(c,e.type,!0,s),M=function(){return y=!1},x=Sr,b=Sr,R=function(){l=Mr(c,ai),b=Pl(Rs?1:0,l),i&&(x=Pl(0,Mr(c,ki))),T=xo},A=function(){d._gsap.y=Al(parseFloat(d._gsap.y)+h.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},N=function(){if(y){requestAnimationFrame(M);var j=Al(a.deltaY/2),J=b(h.v-j);if(d&&J!==h.v+h.offset){h.offset=J-h.v;var P=Al((parseFloat(d&&d._gsap.y)||0)-h.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+P+", 0, 1)",d._gsap.y=P+"px",h.cacheID=ct.cache,Zr()}return!0}h.offset&&A(),y=!0},O,L,B,G,Y=function(){R(),O.isActive()&&O.vars.scrollY>l&&(h()>l?O.progress(1)&&h(l):O.resetTo("scrollY",l))};return d&&ke.set(d,{y:"+=0"}),e.ignoreCheck=function(U){return Rs&&U.type==="touchmove"&&N(U)||g>1.05&&U.type!=="touchstart"||a.isGesturing||U.touches&&U.touches.length>1},e.onPress=function(){y=!1;var U=g;g=Al((dt.visualViewport&&dt.visualViewport.scale||1)/p),O.pause(),U!==g&&hp(c,g>1.01?!0:i?!1:"x"),L=m(),B=h(),R(),T=xo},e.onRelease=e.onGestureStart=function(U,j){if(h.offset&&A(),!j)G.restart(!0);else{ct.cache++;var J=v(),P,se;i&&(P=m(),se=P+J*.05*-U.velocityX/.227,J*=v_(m,P,se,Mr(c,ki)),O.vars.scrollX=x(se)),P=h(),se=P+J*.05*-U.velocityY/.227,J*=v_(h,P,se,Mr(c,ai)),O.vars.scrollY=b(se),O.invalidate().duration(J).play(.01),(Rs&&O.vars.scrollY>=l||P>=l-1)&&ke.to({},{onUpdate:Y,duration:J})}o&&o(U)},e.onWheel=function(){O._ts&&O.pause(),Vi()-_>1e3&&(T=0,_=Vi())},e.onChange=function(U,j,J,P,se){if(xo!==T&&R(),j&&i&&m(x(P[2]===j?L+(U.startX-U.x):m()+j-P[1])),J){h.offset&&A();var fe=se[2]===J,Se=fe?B+U.startY-U.y:h()+J-se[1],q=b(Se);fe&&Se!==q&&(B+=q-Se),h(q)}(J||j)&&Zr()},e.onEnable=function(){hp(c,i?!1:"x"),rt.addEventListener("refresh",Y),wi(dt,"resize",Y),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=m.smooth=!1),S.enable()},e.onDisable=function(){hp(c,!0),bi(dt,"resize",Y),rt.removeEventListener("refresh",Y),S.kill()},e.lockAxis=e.lockAxis!==!1,a=new ii(e),a.iOS=Rs,Rs&&!h()&&h(1),Rs&&ke.ticker.add(Sr),G=a._dc,O=ke.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:i?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:B_(h,h(),function(){return O.pause()})},onUpdate:Zr,onComplete:G.vars.onComplete}),a};rt.sort=function(r){if(Gi(r))return ft.sort(r);var e=dt.pageYOffset||0;return rt.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+dt.innerHeight}),ft.sort(r||function(t,i){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((i.vars.containerAnimation?1e6:i._sortY)+(i.vars.refreshPriority||0)*-1e6)})};rt.observe=function(r){return new ii(r)};rt.normalizeScroll=function(r){if(typeof r>"u")return nn;if(r===!0&&nn)return nn.enable();if(r===!1){nn&&nn.kill(),nn=r;return}var e=r instanceof ii?r:kb(r);return nn&&nn.target===e.target&&nn.kill(),vo(e.target)&&(nn=e),e};rt.core={_getVelocityProp:wh,_inputObserver:k_,_scrollers:ct,_proxies:er,bridge:{ss:function(){Gn||So("scrollStart"),Gn=Vi()},ref:function(){return zi}}};A_()&&ke.registerPlugin(rt);var Bl,kl,z_=typeof Symbol=="function"?Symbol():"_split",Ap,zb=()=>Ap||Mo.register(window.gsap),V_=typeof Intl<"u"&&"Segmenter"in Intl?new Intl.Segmenter:0,zl=r=>r?typeof r=="string"?zl(document.querySelectorAll(r)):"length"in r?Array.from(r).reduce((e,t)=>(typeof t=="string"?e.push(...zl(t)):e.push(t),e),[]):[r]:[],G_=r=>zl(r).filter(e=>e&&e.nodeType===1),Wh=[],Ep=function(){},Vb={add:r=>r()},Gb=/\s+/g,H_=new RegExp("\\p{RI}\\p{RI}|\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?(\\u{200D}\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?)*|.","gu"),Xh={left:0,top:0,width:0,height:0},Hb=(r,e)=>{for(;++e<r.length&&r[e]===Xh;);return r[e]||Xh},W_=({element:r,html:e,ariaL:t,ariaH:i})=>{r.innerHTML=e,t?r.setAttribute("aria-label",t):r.removeAttribute("aria-label"),i?r.setAttribute("aria-hidden",i):r.removeAttribute("aria-hidden")},X_=(r,e)=>{if(e){let t=new Set(r.join("").match(e)||Wh),i=r.length,n,s,o,a;if(t.size)for(;--i>-1;){s=r[i];for(o of t)if(o.startsWith(s)&&o.length>s.length){for(n=0,a=s;o.startsWith(a+=r[i+ ++n])&&a.length<o.length;);if(n&&a.length===o.length){r[i]=o,r.splice(i+1,n);break}}}}return r},Y_=r=>window.getComputedStyle(r).display==="inline"&&(r.style.display="inline-block"),fa=(r,e,t)=>e.insertBefore(typeof r=="string"?document.createTextNode(r):r,t),Cp=(r,e,t)=>{let i=e[r+"sClass"]||"",{tag:n="div",aria:s="auto",propIndex:o=!1}=e,a=r==="line"?"block":"inline-block",l=i.indexOf("++")>-1,c=u=>{let f=document.createElement(n),d=t.length+1;return i&&(f.className=i+(l?" "+i+d:"")),o&&f.style.setProperty("--"+r,d+""),s!=="none"&&f.setAttribute("aria-hidden","true"),n!=="span"&&(f.style.position="relative",f.style.display=a),f.textContent=u,t.push(f),f};return l&&(i=i.replace("++","")),c.collection=t,c},Wb=(r,e,t,i)=>{let n=Cp("line",t,i),s=window.getComputedStyle(r).textAlign||"left";return(o,a)=>{let l=n("");for(l.style.textAlign=s,r.insertBefore(l,e[o]);o<a;o++)l.appendChild(e[o]);l.normalize()}},q_=(r,e,t,i,n,s,o,a,l,c)=>{var u;let f=Array.from(r.childNodes),d=0,{wordDelimiter:h,reduceWhiteSpace:m=!0,prepareText:g}=e,p=r.getBoundingClientRect(),_=p,v=!m&&window.getComputedStyle(r).whiteSpace.substring(0,3)==="pre",T=s&&c&&window.getComputedStyle(r).direction==="rtl",y=0,S=t.collection,M,x,b,R,A,N,O,L,B,G,Y,U,j,J,P,se,fe,Se;for(typeof h=="object"?(b=h.delimiter||h,x=h.replaceWith||""):x=h===""?"":h||" ",M=x!==" ";d<f.length;d++)if(R=f[d],R.nodeType===3){for(P=R.textContent||"",m?P=P.replace(Gb," "):v&&(P=P.replace(/\n/g,x+`
`)),g&&(P=g(P,r)),R.textContent=P,A=x||b?P.split(b||x):P.match(a)||Wh,fe=A[A.length-1],L=M?fe.slice(-1)===" ":!fe,fe||A.pop(),_=p,O=M?A[0].charAt(0)===" ":!A[0],O&&fa(" ",r,R),A[0]||A.shift(),X_(A,l),s&&c||(R.textContent=""),B=1;B<=A.length;B++)if(se=A[B-1],!m&&v&&se.charAt(0)===`
`&&((u=R.previousSibling)==null||u.remove(),fa(document.createElement("br"),r,R),se=se.slice(1)),!m&&se==="")fa(x,r,R);else if(se===" ")r.insertBefore(document.createTextNode(" "),R);else{if(M&&se.charAt(0)===" "&&fa(" ",r,R),y&&B===1&&!O&&S.indexOf(y.parentNode)>-1?(N=S[S.length-1],N.appendChild(document.createTextNode(i?"":se))):(N=t(i?"":se),fa(N,r,R),y&&B===1&&!O&&N.insertBefore(y,N.firstChild)),i){if(Y=V_?X_([...V_.segment(se)].map(q=>q.segment),l):se.match(a)||Wh,l){let q=se.match(l);q&&q.some(pe=>Y.indexOf(pe)<0)&&(Y=se.match(a)||Wh)}for(Se=0;Se<Y.length;Se++)N.appendChild(Y[Se]===" "?document.createTextNode(" "):i(Y[Se]))}if(s&&c){if(P=R.textContent=P.substring(se.length+1,P.length),G=N.getBoundingClientRect(),G.top>_.top&&(T?G.left>=_.left:G.left<=_.left)){for(U=r.cloneNode(),j=r.childNodes[0];j&&j!==N;)J=j,j=j.nextSibling,U.appendChild(J);r.parentNode.insertBefore(U,r),n&&Y_(U)}_=G}(B<A.length||L)&&fa(B>=A.length?" ":M&&se.slice(-1)===" "?" "+x:x,r,R)}r.removeChild(R),y=0}else R.nodeType===1&&(o&&o.indexOf(R)>-1?(S.indexOf(R.previousSibling)>-1&&S[S.length-1].appendChild(R),y=R):(q_(R,e,t,i,n,s,o,a,l,!0),y=0),n&&Y_(R))},Z_=class $_{constructor(e,t){this.isSplit=!1,zb(),this.elements=G_(e),this.chars=[],this.words=[],this.lines=[],this.masks=[],this.vars=t,this.elements.forEach(s=>{var o;t.overwrite!==!1&&((o=s[z_])==null||o._data.orig.filter(({element:a})=>a===s).forEach(W_)),s[z_]=this}),this._split=()=>this.isSplit&&this.split(this.vars);let i=[],n=()=>{let s=i.length,o;for(;s--;){o=i[s];let a=o.element.offsetWidth;if(a!==o.width){o.width=a,this._split();return}}};this._data={orig:i,obs:typeof ResizeObserver<"u"&&new ResizeObserver(()=>{clearTimeout(this._data.t),this._data.t=setTimeout(n,200)})},Ep(this),this.split(t)}split(e){return(this._ctx||Vb).add(()=>{this.isSplit&&this.revert(),this.vars=e=e||this.vars||{};let{type:t="chars,words,lines",aria:i="auto",deepSlice:n=!0,smartWrap:s,onSplit:o,autoSplit:a=!1,specialChars:l,mask:c}=this.vars,u=t.indexOf("lines")>-1,f=t.indexOf("chars")>-1,d=t.indexOf("words")>-1,h=f&&!d&&!u,m=l&&("push"in l?new RegExp("(?:"+l.join("|")+")","gu"):l),g=m?new RegExp(m.source+"|"+H_.source,"gu"):H_,p=!!e.ignore&&G_(e.ignore),{orig:_,animTime:v,obs:T}=this._data,y;(f||d||u)&&(this.elements.forEach((S,M)=>{_[M]={element:S,html:S.innerHTML,ariaL:S.getAttribute("aria-label"),ariaH:S.getAttribute("aria-hidden")},i==="auto"?S.setAttribute("aria-label",(S.textContent||"").trim()):i==="hidden"&&S.setAttribute("aria-hidden","true");let x=[],b=[],R=[],A=f?Cp("char",e,x):null,N=Cp("word",e,b),O,L,B,G;if(q_(S,e,N,A,h,n&&(u||h),p,g,m,!1),u){let Y=zl(S.childNodes),U=Wb(S,Y,e,R),j,J=[],P=0,se=window.getComputedStyle(S).direction==="rtl",fe=Y.map(pe=>pe.nodeType===1?pe.getBoundingClientRect():Xh),Se=Xh,q;for(O=0;O<Y.length;O++)j=Y[O],j.nodeType===1&&(j.nodeName==="BR"?((!O||Y[O-1].nodeName!=="BR")&&(J.push(j),U(P,O+1)),P=O+1,Se=Hb(fe,O)):(q=fe[O],O&&q.top>Se.top&&(se?q.left+q.width>Se.left+1:q.left<Se.left+Se.width-1)&&(U(P,O),P=O),Se=q));P<O&&U(P,O),J.forEach(pe=>{var ve;return(ve=pe.parentNode)==null?void 0:ve.removeChild(pe)})}if(!d){for(O=0;O<b.length;O++)if(L=b[O],f||!L.nextSibling||L.nextSibling.nodeType!==3)if(s&&!u){for(B=document.createElement("span"),B.style.whiteSpace="nowrap";L.firstChild;)B.appendChild(L.firstChild);L.replaceWith(B)}else L.replaceWith(...L.childNodes);else G=L.nextSibling,G&&G.nodeType===3&&(G.textContent=(L.textContent||"")+(G.textContent||""),L.remove());b.length=0,S.normalize()}this.lines.push(...R),this.words.push(...b),this.chars.push(...x)}),c&&this[c]&&this.masks.push(...this[c].map(S=>{let M=S.cloneNode();return S.replaceWith(M),M.appendChild(S),S.className&&(M.className=S.className.trim().split(" ").map(x=>x+"-mask").join(" ")),M.style.overflow="clip",M.style.verticalAlign="top",M}))),this.isSplit=!0,kl&&u&&a&&kl.addEventListener("loadingdone",this._split),(y=o&&o(this))&&y.totalTime&&(this._data.anim=v?y.totalTime(v):y),u&&a&&this.elements.forEach((S,M)=>{_[M].width=S.offsetWidth,T&&T.observe(S)})}),this}kill(){let{obs:e,t}=this._data;e&&e.disconnect(),clearTimeout(t),kl?.removeEventListener("loadingdone",this._split)}revert(){var e,t;if(this.isSplit){let{orig:i,anim:n}=this._data;this.kill(),i.forEach(W_),this.chars.length=this.words.length=this.lines.length=i.length=this.masks.length=0,this.isSplit=!1,n&&(this._data.animTime=n.totalTime(),n.revert()),(t=(e=this.vars).onRevert)==null||t.call(e,this)}return this}static create(e,t){return new $_(e,t)}static register(e){Bl=Bl||e||window.gsap,Bl&&(zl=Bl.utils.toArray,Ep=Bl.core.context||Ep),!Ap&&window.innerWidth>0&&(kl=document.fonts,Ap=!0)}};Z_.version="3.15.1";var Mo=Z_;var br,Ip,Xb,$h,ix,nx,J_,Pp,rx,sx=function(){return typeof window<"u"},ox=function(){return br||sx()&&(br=window.gsap)&&br.registerPlugin&&br},Yb=/[-+=\.]*\d+[\.e\-\+]*\d*[e\-\+]*\d*/gi,Rp={rect:["width","height"],circle:["r","r"],ellipse:["rx","ry"],line:["x2","y2"]},bo=function(e){return Math.round(e*1e4)/1e4},$r=function(e){return parseFloat(e)||0},K_=function(e,t){var i=$r(e);return~e.indexOf("%")?i/100*t:i},Yh=function(e,t){return $r(e.getAttribute(t))},qh=Math.sqrt,Q_=function(e,t,i,n,s,o){return qh(Math.pow(($r(i)-$r(e))*s,2)+Math.pow(($r(n)-$r(t))*o,2))},j_=function(e){return console.warn(e)},ax=function(e){return e.getAttribute("vector-effect")==="non-scaling-stroke"},qb=1,Zb=function(e,t,i){var n=e.indexOf(" "),s,o;return n<0?(s=i!==void 0?i+"":e,o=e):(s=e.substr(0,n),o=e.substr(n+1)),s=K_(s,t),o=K_(o,t),s>o?[o,s]:[s,o]},Zh=function(e){if(e=Ip(e)[0],!e)return 0;var t=e.tagName.toLowerCase(),i=e.style,n=1,s=1,o,a,l,c,u,f,d;ax(e)&&(s=e.getScreenCTM(),n=qh(s.a*s.a+s.b*s.b),s=qh(s.d*s.d+s.c*s.c));try{a=e.getBBox()}catch{j_("Some browsers won't measure invisible elements (like display:none or masks inside defs).")}var h=a||{x:0,y:0,width:0,height:0},m=h.x,g=h.y,p=h.width,_=h.height;if((!a||!p&&!_)&&Rp[t]&&(p=Yh(e,Rp[t][0]),_=Yh(e,Rp[t][1]),t!=="rect"&&t!=="line"&&(p*=2,_*=2),t==="line"&&(m=Yh(e,"x1"),g=Yh(e,"y1"),p=Math.abs(p-m),_=Math.abs(_-g))),t==="path")c=i.strokeDasharray,i.strokeDasharray="none",o=e.getTotalLength()||0,bo(n)!==bo(s)&&!J_&&(J_=1)&&j_("Warning: <path> length cannot be measured when vector-effect is non-scaling-stroke and the element isn't proportionally scaled."),o*=(n+s)/2,i.strokeDasharray=c;else if(t==="rect")o=p*2*n+_*2*s;else if(t==="line")o=Q_(m,g,m+p,g+_,n,s);else if(t==="polyline"||t==="polygon")for(l=e.getAttribute("points").match(Yb)||[],t==="polygon"&&l.push(l[0],l[1]),o=0,u=2;u<l.length;u+=2)o+=Q_(l[u-2],l[u-1],l[u],l[u+1],n,s)||0;else(t==="circle"||t==="ellipse")&&(f=p/2*n,d=_/2*s,o=Math.PI*(3*(f+d)-qh((3*f+d)*(f+3*d))));return o||0},ex=function(e,t){if(e=Ip(e)[0],!e)return[0,0];t||(t=Zh(e)+1);var i=$h.getComputedStyle(e),n=i.strokeDasharray||"",s=$r(i.strokeDashoffset),o=n.indexOf(",");return o<0&&(o=n.indexOf(" ")),n=o<0?t:$r(n.substr(0,o)),n>t&&(n=t),[-s||0,n-s||0]},tx=function(){sx()&&(Xb=document,$h=window,nx=br=ox(),Ip=br.utils.toArray,Pp=br.core.getStyleSaver,rx=br.core.reverting||function(){},ix=(($h.navigator||{}).userAgent||"").indexOf("Edge")!==-1)},Lp={version:"3.15.1",name:"drawSVG",register:function(e){br=e,tx()},init:function(e,t,i,n,s){if(!e.getBBox)return!1;nx||tx();var o=Zh(e),a,l,c;return this.styles=Pp&&Pp(e,"strokeDashoffset,strokeDasharray,strokeMiterlimit"),this.tween=i,this._style=e.style,this._target=e,t+""=="true"?t="0 100%":t?(t+"").indexOf(" ")===-1&&(t="0 "+t):t="0 0",a=ex(e,o),l=Zb(t,o,a[0]),this._length=bo(o),this._dash=bo(a[1]-a[0]),this._offset=bo(-a[0]),this._dashPT=this.add(this,"_dash",this._dash,bo(l[1]-l[0]),0,0,0,0,0,1),this._offsetPT=this.add(this,"_offset",this._offset,bo(-l[0]),0,0,0,0,0,1),ix&&(c=$h.getComputedStyle(e),c.strokeLinecap!==c.strokeLinejoin&&(l=$r(c.strokeMiterlimit),this.add(e.style,"strokeMiterlimit",l,l+.01))),this._live=ax(e)||~(t+"").indexOf("live"),this._nowrap=~(t+"").indexOf("nowrap"),this._props.push("drawSVG"),qb},render:function(e,t){if(t.tween._time||!rx()){var i=t._pt,n=t._style,s,o,a,l;if(i){for(t._live&&(s=Zh(t._target),s!==t._length&&(o=s/t._length,t._length=s,t._offsetPT&&(t._offsetPT.s*=o,t._offsetPT.c*=o),t._dashPT?(t._dashPT.s*=o,t._dashPT.c*=o):t._dash*=o));i;)i.r(e,i.d),i=i._next;a=t._dash||e&&e!==1&&1e-4||0,s=t._length-a+.1,l=t._offset,a&&l&&a+Math.abs(l%t._length)>t._length-.05&&(l+=l<0?.005:-.005)&&(s+=.005),n.strokeDashoffset=a?l:l+.001,n.strokeDasharray=s<.1?"none":a?a+"px,"+(t._nowrap?999999:s)+"px":"0px, 999999px"}}else t.styles.revert()},getLength:Zh,getPosition:ex};ox()&&br.registerPlugin(Lp);var Jr,wo,Fp,Qh,Vl,Jh,Kh,Gl,tr="transform",Op=tr+"Origin",lx,cx=function(e){var t=e.ownerDocument||e;for(!(tr in e.style)&&("msTransform"in e.style)&&(tr="msTransform",Op=tr+"Origin");t.parentNode&&(t=t.parentNode););if(wo=window,Kh=new Is,t){Jr=t,Fp=t.documentElement,Qh=t.body,Gl=Jr.createElementNS("http://www.w3.org/2000/svg","g"),Gl.style.transform="none";var i=t.createElement("div"),n=t.createElement("div"),s=t&&(t.body||t.firstElementChild);s&&s.appendChild&&(s.appendChild(i),i.appendChild(n),i.style.position="static",i.style.transform="translate3d(0,0,1px)",lx=n.offsetParent!==i,s.removeChild(i))}return t},$b=function(e){for(var t,i;e&&e!==Qh;)i=e._gsap,i&&i.uncache&&i.get(e,"x"),i&&!i.scaleX&&!i.scaleY&&i.renderTransform&&(i.scaleX=i.scaleY=1e-4,i.renderTransform(1,i),t?t.push(i):t=[i]),e=e.parentNode;return t},hx=[],ux=[],Jb=function(){return wo.pageYOffset||Jr.scrollTop||Fp.scrollTop||Qh.scrollTop||0},Kb=function(){return wo.pageXOffset||Jr.scrollLeft||Fp.scrollLeft||Qh.scrollLeft||0},Up=function(e){return e.ownerSVGElement||((e.tagName+"").toLowerCase()==="svg"?e:null)},Qb=function r(e){if(wo.getComputedStyle(e).position==="fixed")return!0;if(e=e.parentNode,e&&e.nodeType===1)return r(e)},Dp=function r(e,t){if(e.parentNode&&(Jr||cx(e))){var i=Up(e),n=i?i.getAttribute("xmlns")||"http://www.w3.org/2000/svg":"http://www.w3.org/1999/xhtml",s=i?t?"rect":"g":"div",o=t!==2?0:100,a=t===3?100:0,l={position:"absolute",display:"block",pointerEvents:"none",margin:"0",padding:"0"},c=Jr.createElementNS?Jr.createElementNS(n.replace(/^https/,"http"),s):Jr.createElement(s);return t&&(i?(Jh||(Jh=r(e)),c.setAttribute("width",.01),c.setAttribute("height",.01),c.setAttribute("transform","translate("+o+","+a+")"),c.setAttribute("fill","transparent"),Jh.appendChild(c)):(Vl||(Vl=r(e),Object.assign(Vl.style,l)),Object.assign(c.style,l,{width:"0.1px",height:"0.1px",top:a+"px",left:o+"px"}),Vl.appendChild(c))),c}throw"Need document and parent."},jb=function(e){for(var t=new Is,i=0;i<e.numberOfItems;i++)t.multiply(e.getItem(i).matrix);return t},ew=function(e){var t=e.getCTM(),i;return t||(i=e.style[tr],e.style[tr]="none",e.appendChild(Gl),t=Gl.getCTM(),e.removeChild(Gl),i?e.style[tr]=i:e.style.removeProperty(tr.replace(/([A-Z])/g,"-$1").toLowerCase())),t||Kh.clone()},tw=function(e,t){var i=Up(e),n=e===i,s=i?hx:ux,o=e.parentNode,a=o&&!i&&o.shadowRoot&&o.shadowRoot.appendChild?o.shadowRoot:o,l,c,u,f,d,h;if(e===wo)return e;if(s.length||s.push(Dp(e,1),Dp(e,2),Dp(e,3)),l=i?Jh:Vl,i)n?(u=ew(e),f=-u.e/u.a,d=-u.f/u.d,c=Kh):e.getBBox?(u=e.getBBox(),c=e.transform?e.transform.baseVal:{},c=c.numberOfItems?c.numberOfItems>1?jb(c):c.getItem(0).matrix:Kh,f=c.a*u.x+c.c*u.y,d=c.b*u.x+c.d*u.y):(c=new Is,f=d=0),t&&e.tagName.toLowerCase()==="g"&&(f=d=0),(n||!e.getBoundingClientRect().width?i:o).appendChild(l),l.setAttribute("transform","matrix("+c.a+","+c.b+","+c.c+","+c.d+","+(c.e+f)+","+(c.f+d)+")");else{if(f=d=0,lx)for(c=e.offsetParent,u=e;u&&(u=u.parentNode)&&u!==c&&u.parentNode;)(wo.getComputedStyle(u)[tr]+"").length>4&&(f=u.offsetLeft,d=u.offsetTop,u=0);if(h=wo.getComputedStyle(e),h.position!=="absolute"&&h.position!=="fixed")for(c=e.offsetParent;o&&o!==c;)f+=o.scrollLeft||0,d+=o.scrollTop||0,o=o.parentNode;u=l.style,u.top=e.offsetTop-d+"px",u.left=e.offsetLeft-f+"px",u[tr]=h[tr],u[Op]=h[Op],u.position=h.position==="fixed"?"fixed":"absolute",a.appendChild(l)}return l},Np=function(e,t,i,n,s,o,a){return e.a=t,e.b=i,e.c=n,e.d=s,e.e=o,e.f=a,e},Is=(function(){function r(t,i,n,s,o,a){t===void 0&&(t=1),i===void 0&&(i=0),n===void 0&&(n=0),s===void 0&&(s=1),o===void 0&&(o=0),a===void 0&&(a=0),Np(this,t,i,n,s,o,a)}var e=r.prototype;return e.inverse=function(){var i=this.a,n=this.b,s=this.c,o=this.d,a=this.e,l=this.f,c=i*o-n*s||1e-10;return Np(this,o/c,-n/c,-s/c,i/c,(s*l-o*a)/c,-(i*l-n*a)/c)},e.multiply=function(i){var n=this.a,s=this.b,o=this.c,a=this.d,l=this.e,c=this.f,u=i.a,f=i.c,d=i.b,h=i.d,m=i.e,g=i.f;return Np(this,u*n+d*o,u*s+d*a,f*n+h*o,f*s+h*a,l+m*n+g*o,c+m*s+g*a)},e.clone=function(){return new r(this.a,this.b,this.c,this.d,this.e,this.f)},e.equals=function(i){var n=this.a,s=this.b,o=this.c,a=this.d,l=this.e,c=this.f;return n===i.a&&s===i.b&&o===i.c&&a===i.d&&l===i.e&&c===i.f},e.apply=function(i,n){n===void 0&&(n={});var s=i.x,o=i.y,a=this.a,l=this.b,c=this.c,u=this.d,f=this.e,d=this.f;return n.x=s*a+o*c+f||0,n.y=s*l+o*u+d||0,n},r})();function Ls(r,e,t,i){if(!r||!r.parentNode||(Jr||cx(r)).documentElement===r)return new Is;var n=$b(r),s=Up(r),o=s?hx:ux,a=tw(r,t),l=o[0].getBoundingClientRect(),c=o[1].getBoundingClientRect(),u=o[2].getBoundingClientRect(),f=a.parentNode,d=!i&&Qb(r),h=new Is((c.left-l.left)/100,(c.top-l.top)/100,(u.left-l.left)/100,(u.top-l.top)/100,l.left+(d?0:Kb()),l.top+(d?0:Jb()));if(f.removeChild(a),n)for(l=n.length;l--;)c=n[l],c.scaleX=c.scaleY=0,c.renderTransform(1,c);return e?h.inverse():h}function fx(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function iw(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var bt,kt,Rn,nr,jr,Bp,Qr,Hp,Wl,Os,bx,Wp,$l,Zp,Xl,Cn,Yl,tu,wx,Xp,nu=0,Tx=function(){return typeof window<"u"},Ex=function(){return bt||Tx()&&(bt=window.gsap)&&bt.registerPlugin&&bt},Ns=function(e){return typeof e=="function"},ql=function(e){return typeof e=="object"},ir=function(e){return typeof e>"u"},iu=function(){return!1},Zl="transform",Yp="transformOrigin",on=function(e){return Math.round(e*1e4)/1e4},Hl=Array.isArray,jh=function(e,t){var i=Rn.createElementNS?Rn.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Rn.createElement(e);return i.style?i:Rn.createElement(e)},dx=180/Math.PI,To=1e20,nw=new Is,Ds=Date.now||function(){return new Date().getTime()},Ao=[],ma={},rw=0,sw=/^(?:a|input|textarea|button|select)$/i,px=0,da={},Kr={},Ax=function(e,t){var i={},n;for(n in e)i[n]=t?e[n]*t:e[n];return i},ow=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},mx=function r(e,t){for(var i=e.length,n;i--;)t?e[i].style.touchAction=t:e[i].style.removeProperty("touch-action"),n=e[i].children,n&&n.length&&r(n,t)},Cx=function(){return Ao.forEach(function(e){return e()})},aw=function(e){Ao.push(e),Ao.length===1&&bt.ticker.add(Cx)},gx=function(){return!Ao.length&&bt.ticker.remove(Cx)},_x=function(e){for(var t=Ao.length;t--;)Ao[t]===e&&Ao.splice(t,1);bt.to(gx,{overwrite:!0,delay:15,duration:0,onComplete:gx,data:"_draggable"})},lw=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},_i=function(e,t,i,n){if(e.addEventListener){var s=$l[t];n=n||(bx?{passive:!1}:null),e.addEventListener(s||t,i,n),s&&t!==s&&e.addEventListener(t,i,n)}},ci=function(e,t,i,n){if(e.removeEventListener){var s=$l[t];e.removeEventListener(s||t,i,n),s&&t!==s&&e.removeEventListener(t,i,n)}},Hn=function(e){e.preventDefault&&e.preventDefault(),e.preventManipulation&&e.preventManipulation()},cw=function(e,t){for(var i=e.length;i--;)if(e[i].identifier===t)return!0},hw=function r(e){Zp=e.touches&&nu<e.touches.length,ci(e.target,"touchend",r)},xx=function(e){Zp=e.touches&&nu<e.touches.length,_i(e.target,"touchend",hw)},ga=function(e){return kt.pageYOffset||e.scrollTop||e.documentElement.scrollTop||e.body.scrollTop||0},_a=function(e){return kt.pageXOffset||e.scrollLeft||e.documentElement.scrollLeft||e.body.scrollLeft||0},vx=function r(e,t){_i(e,"scroll",t),xa(e.parentNode)||r(e.parentNode,t)},yx=function r(e,t){ci(e,"scroll",t),xa(e.parentNode)||r(e.parentNode,t)},xa=function(e){return!e||e===nr||e.nodeType===9||e===Rn.body||e===kt||!e.nodeType||!e.parentNode},Sx=function(e,t){var i=t==="x"?"Width":"Height",n="scroll"+i,s="client"+i;return Math.max(0,xa(e)?Math.max(nr[n],jr[n])-(kt["inner"+i]||nr[s]||jr[s]):e[n]-e[s])},kp=function r(e,t){var i=Sx(e,"x"),n=Sx(e,"y");xa(e)?e=Kr:r(e.parentNode,t),e._gsMaxScrollX=i,e._gsMaxScrollY=n,t||(e._gsScrollX=e.scrollLeft||0,e._gsScrollY=e.scrollTop||0)},zp=function(e,t,i){var n=e.style;n&&(ir(n[t])&&(t=Wl(t,e)||t),i==null?n.removeProperty&&n.removeProperty(t.replace(/([A-Z])/g,"-$1").toLowerCase()):n[t]=i)},Jl=function(e){return kt.getComputedStyle(e instanceof Element?e:e.host||(e.parentNode||{}).host||e)},Eo={},pa=function(e){if(e===kt)return Eo.left=Eo.top=0,Eo.width=Eo.right=nr.clientWidth||e.innerWidth||jr.clientWidth||0,Eo.height=Eo.bottom=(e.innerHeight||0)-20<nr.clientHeight?nr.clientHeight:e.innerHeight||jr.clientHeight||0,Eo;var t=e.ownerDocument||Rn,i=ir(e.pageX)?!e.nodeType&&!ir(e.left)&&!ir(e.top)?e:Os(e)[0].getBoundingClientRect():{left:e.pageX-_a(t),top:e.pageY-ga(t),right:e.pageX-_a(t)+1,bottom:e.pageY-ga(t)+1};return ir(i.right)&&!ir(i.width)?(i.right=i.left+i.width,i.bottom=i.top+i.height):ir(i.width)&&(i={width:i.right-i.left,height:i.bottom-i.top,right:i.right,left:i.left,bottom:i.bottom,top:i.top}),i},ri=function(e,t,i){var n=e.vars,s=n[i],o=e._listeners[t],a;return Ns(s)&&(a=s.apply(n.callbackScope||e,n[i+"Params"]||[e.pointerEvent])),o&&e.dispatchEvent(t)===!1&&(a=!1),a},Mx=function(e,t){var i=Os(e)[0],n,s,o;return!i.nodeType&&i!==kt?ir(e.left)?(s=e.min||e.minX||e.minRotation||0,n=e.min||e.minY||0,{left:s,top:n,width:(e.max||e.maxX||e.maxRotation||0)-s,height:(e.max||e.maxY||0)-n}):(o={x:0,y:0},{left:e.left-o.x,top:e.top-o.y,width:e.width,height:e.height}):uw(i,t)},Wn={},uw=function(e,t){t=Os(t)[0];var i=e.getBBox&&e.ownerSVGElement,n=e.ownerDocument||Rn,s,o,a,l,c,u,f,d,h,m,g,p,_;if(e===kt)a=ga(n),s=_a(n),o=s+(n.documentElement.clientWidth||e.innerWidth||n.body.clientWidth||0),l=a+((e.innerHeight||0)-20<n.documentElement.clientHeight?n.documentElement.clientHeight:e.innerHeight||n.body.clientHeight||0);else{if(t===kt||ir(t))return e.getBoundingClientRect();s=a=0,i?(m=e.getBBox(),g=m.width,p=m.height):(e.viewBox&&(m=e.viewBox.baseVal)&&(s=m.x||0,a=m.y||0,g=m.width,p=m.height),g||(_=Jl(e),m=_.boxSizing==="border-box",g=(parseFloat(_.width)||e.clientWidth||0)+(m?0:parseFloat(_.borderLeftWidth)+parseFloat(_.borderRightWidth)),p=(parseFloat(_.height)||e.clientHeight||0)+(m?0:parseFloat(_.borderTopWidth)+parseFloat(_.borderBottomWidth)))),o=g,l=p}return e===t?{left:s,top:a,width:o-s,height:l-a}:(c=Ls(t,!0).multiply(Ls(e)),u=c.apply({x:s,y:a}),f=c.apply({x:o,y:a}),d=c.apply({x:o,y:l}),h=c.apply({x:s,y:l}),s=Math.min(u.x,f.x,d.x,h.x),a=Math.min(u.y,f.y,d.y,h.y),{left:s,top:a,width:Math.max(u.x,f.x,d.x,h.x)-s,height:Math.max(u.y,f.y,d.y,h.y)-a})},Vp=function(e,t,i,n,s,o){var a={},l,c,u;if(t)if(s!==1&&t instanceof Array){if(a.end=l=[],u=t.length,ql(t[0]))for(c=0;c<u;c++)l[c]=Ax(t[c],s);else for(c=0;c<u;c++)l[c]=t[c]*s;i+=1.1,n-=1.1}else Ns(t)?a.end=function(f){var d=t.call(e,f),h,m;if(s!==1)if(ql(d)){h={};for(m in d)h[m]=d[m]*s;d=h}else d*=s;return d}:a.end=t;return(i||i===0)&&(a.max=i),(n||n===0)&&(a.min=n),o&&(a.velocity=0),a},fw=function r(e){var t;return!e||!e.getAttribute||e===jr?!1:(t=e.getAttribute("data-clickable"))==="true"||t!=="false"&&(sw.test(e.nodeName+"")||e.getAttribute("contentEditable")==="true")?!0:r(e.parentNode)},eu=function(e,t){for(var i=e.length,n;i--;)n=e[i],n.ondragstart=n.onselectstart=t?null:iu,bt.set(n,{lazy:!0,userSelect:t?"text":"none"})},dw=function r(e){if(Jl(e).position==="fixed")return!0;if(e=e.parentNode,e&&e.nodeType===1)return r(e)},Rx,qp,pw=function(e,t){e=bt.utils.toArray(e)[0],t=t||{};var i=document.createElement("div"),n=i.style,s=e.firstChild,o=0,a=0,l=e.scrollTop,c=e.scrollLeft,u=e.scrollWidth,f=e.scrollHeight,d=0,h=0,m=0,g,p,_,v,T,y;Rx&&t.force3D!==!1?(T="translate3d(",y="px,0px)"):Zl&&(T="translate(",y="px)"),this.scrollTop=function(S,M){if(!arguments.length)return-this.top();this.top(-S,M)},this.scrollLeft=function(S,M){if(!arguments.length)return-this.left();this.left(-S,M)},this.left=function(S,M){if(!arguments.length)return-(e.scrollLeft+a);var x=e.scrollLeft-c,b=a;if((x>2||x<-2)&&!M){c=e.scrollLeft,bt.killTweensOf(this,{left:1,scrollLeft:1}),this.left(-c),t.onKill&&t.onKill();return}S=-S,S<0?(a=S-.5|0,S=0):S>h?(a=S-h|0,S=h):a=0,(a||b)&&(this._skip||(n[Zl]=T+-a+"px,"+-o+y),a+d>=0&&(n.paddingRight=a+d+"px")),e.scrollLeft=S|0,c=e.scrollLeft},this.top=function(S,M){if(!arguments.length)return-(e.scrollTop+o);var x=e.scrollTop-l,b=o;if((x>2||x<-2)&&!M){l=e.scrollTop,bt.killTweensOf(this,{top:1,scrollTop:1}),this.top(-l),t.onKill&&t.onKill();return}S=-S,S<0?(o=S-.5|0,S=0):S>m?(o=S-m|0,S=m):o=0,(o||b)&&(this._skip||(n[Zl]=T+-a+"px,"+-o+y)),e.scrollTop=S|0,l=e.scrollTop},this.maxScrollTop=function(){return m},this.maxScrollLeft=function(){return h},this.disable=function(){for(s=i.firstChild;s;)v=s.nextSibling,e.appendChild(s),s=v;e===i.parentNode&&e.removeChild(i)},this.enable=function(){if(s=e.firstChild,s!==i){for(;s;)v=s.nextSibling,i.appendChild(s),s=v;e.appendChild(i),this.calibrate()}},this.calibrate=function(S){var M=e.clientWidth===g,x,b,R;l=e.scrollTop,c=e.scrollLeft,!(M&&e.clientHeight===p&&i.offsetHeight===_&&u===e.scrollWidth&&f===e.scrollHeight&&!S)&&((o||a)&&(b=this.left(),R=this.top(),this.left(-e.scrollLeft),this.top(-e.scrollTop)),x=Jl(e),(!M||S)&&(n.display="block",n.width="auto",n.paddingRight="0px",d=Math.max(0,e.scrollWidth-e.clientWidth),d&&(d+=parseFloat(x.paddingLeft)+(qp?parseFloat(x.paddingRight):0))),n.display="inline-block",n.position="relative",n.overflow="visible",n.verticalAlign="top",n.boxSizing="content-box",n.width="100%",n.paddingRight=d+"px",qp&&(n.paddingBottom=x.paddingBottom),g=e.clientWidth,p=e.clientHeight,u=e.scrollWidth,f=e.scrollHeight,h=e.scrollWidth-g,m=e.scrollHeight-p,_=i.offsetHeight,n.display="block",(b||R)&&(this.left(b),this.top(R)))},this.content=i,this.element=e,this._skip=!1,this.enable()},Gp=function(e){if(Tx()&&document.body){var t=window&&window.navigator;kt=window,Rn=document,nr=Rn.documentElement,jr=Rn.body,Bp=jh("div"),tu=!!window.PointerEvent,Qr=jh("div"),Qr.style.cssText="visibility:hidden;height:1px;top:-1px;pointer-events:none;position:relative;clear:both;cursor:grab",Yl=Qr.style.cursor==="grab"?"grab":"move",Xl=t&&t.userAgent.toLowerCase().indexOf("android")!==-1,Wp="ontouchstart"in nr&&"orientation"in kt||t&&(t.MaxTouchPoints>0||t.msMaxTouchPoints>0),qp=(function(){var i=jh("div"),n=jh("div"),s=n.style,o=jr,a;return s.display="inline-block",s.position="relative",i.style.cssText="width:90px;height:40px;padding:10px;overflow:auto;visibility:hidden",i.appendChild(n),o.appendChild(i),a=n.offsetHeight+18>i.scrollHeight,o.removeChild(i),a})(),$l=(function(i){for(var n=i.split(","),s=("onpointerdown"in Bp?"pointerdown,pointermove,pointerup,pointercancel":"onmspointerdown"in Bp?"MSPointerDown,MSPointerMove,MSPointerUp,MSPointerCancel":i).split(","),o={},a=4;--a>-1;)o[n[a]]=s[a],o[s[a]]=n[a];try{nr.addEventListener("test",null,Object.defineProperty({},"passive",{get:function(){bx=1}}))}catch{}return o})("touchstart,touchmove,touchend,touchcancel"),_i(Rn,"touchcancel",iu),_i(kt,"touchmove",iu),jr&&jr.addEventListener("touchstart",iu),_i(Rn,"contextmenu",function(){for(var i in ma)ma[i].isPressed&&ma[i].endDrag()}),bt=Hp=Ex()}bt?(Cn=bt.plugins.inertia,wx=bt.core.context||function(){},Wl=bt.utils.checkPrefix,Zl=Wl(Zl),Yp=Wl(Yp),Os=bt.utils.toArray,Xp=bt.core.getStyleSaver,Rx=!!Wl("perspective")):e&&console.warn("Please gsap.registerPlugin(Draggable)")},mw=(function(){function r(t){this._listeners={},this.target=t||this}var e=r.prototype;return e.addEventListener=function(i,n){var s=this._listeners[i]||(this._listeners[i]=[]);~s.indexOf(n)||s.push(n)},e.removeEventListener=function(i,n){var s=this._listeners[i],o=s&&s.indexOf(n);o>=0&&s.splice(o,1)},e.dispatchEvent=function(i){var n=this,s;return(this._listeners[i]||[]).forEach(function(o){return o.call(n,{type:i,target:n.target})===!1&&(s=!1)}),s},r})(),Co=(function(r){iw(e,r);function e(t,i){var n;n=r.call(this)||this,Hp||Gp(1),t=Os(t)[0],n.styles=Xp&&Xp(t,"transform,left,top"),Cn||(Cn=bt.plugins.inertia),n.vars=i=Ax(i||{}),n.target=t,n.x=n.y=n.rotation=0,n.dragResistance=parseFloat(i.dragResistance)||0,n.edgeResistance=isNaN(i.edgeResistance)?1:parseFloat(i.edgeResistance)||0,n.lockAxis=i.lockAxis,n.autoScroll=i.autoScroll||0,n.lockedAxis=null,n.allowEventDefault=!!i.allowEventDefault,bt.getProperty(t,"x");var s=(i.type||"x,y").toLowerCase(),o=~s.indexOf("x")||~s.indexOf("y"),a=s.indexOf("rotation")!==-1,l=a?"rotation":o?"x":"left",c=o?"y":"top",u=!!(~s.indexOf("x")||~s.indexOf("left")||s==="scroll"),f=!!(~s.indexOf("y")||~s.indexOf("top")||s==="scroll"),d=i.minimumMovement||2,h=fx(n),m=Os(i.trigger||i.handle||t),g={},p=0,_=!1,v=i.autoScrollMarginTop||40,T=i.autoScrollMarginRight||40,y=i.autoScrollMarginBottom||40,S=i.autoScrollMarginLeft||40,M=i.clickableTest||fw,x=0,b=t._gsap||bt.core.getCache(t),R=dw(t),A=function(I,W){return parseFloat(b.get(t,I,W))},N=t.ownerDocument||Rn,O,L,B,G,Y,U,j,J,P,se,fe,Se,q,pe,ve,Me,he,Ue,ot,Ee,We,Fe,Ae,Le,at,te,Ye,_t,Tt,ye,Ge,Qe,k,Ze=function(I){return Hn(I),I.stopImmediatePropagation&&I.stopImmediatePropagation(),!1},Xe=function ee(I){if(h.autoScroll&&h.isDragging&&(_||he)){var W=t,D=h.autoScroll*15,H,V,$,oe,X,de,Ie,Re;for(_=!1,Kr.scrollTop=kt.pageYOffset!=null?kt.pageYOffset:N.documentElement.scrollTop!=null?N.documentElement.scrollTop:N.body.scrollTop,Kr.scrollLeft=kt.pageXOffset!=null?kt.pageXOffset:N.documentElement.scrollLeft!=null?N.documentElement.scrollLeft:N.body.scrollLeft,oe=h.pointerX-Kr.scrollLeft,X=h.pointerY-Kr.scrollTop;W&&!V;)V=xa(W.parentNode),H=V?Kr:W.parentNode,$=V?{bottom:Math.max(nr.clientHeight,kt.innerHeight||0),right:Math.max(nr.clientWidth,kt.innerWidth||0),left:0,top:0}:H.getBoundingClientRect(),de=Ie=0,f&&(Re=H._gsMaxScrollY-H.scrollTop,Re<0?Ie=Re:X>$.bottom-y&&Re?(_=!0,Ie=Math.min(Re,D*(1-Math.max(0,$.bottom-X)/y)|0)):X<$.top+v&&H.scrollTop&&(_=!0,Ie=-Math.min(H.scrollTop,D*(1-Math.max(0,X-$.top)/v)|0)),Ie&&(H.scrollTop+=Ie)),u&&(Re=H._gsMaxScrollX-H.scrollLeft,Re<0?de=Re:oe>$.right-T&&Re?(_=!0,de=Math.min(Re,D*(1-Math.max(0,$.right-oe)/T)|0)):oe<$.left+S&&H.scrollLeft&&(_=!0,de=-Math.min(H.scrollLeft,D*(1-Math.max(0,oe-$.left)/S)|0)),de&&(H.scrollLeft+=de)),V&&(de||Ie)&&(kt.scrollTo(H.scrollLeft,H.scrollTop),le(h.pointerX+de,h.pointerY+Ie)),W=H}if(he){var it=h.x,xt=h.y;a?(h.deltaX=it-parseFloat(b.rotation),h.rotation=it,b.rotation=it+"deg",b.renderTransform(1,b)):L?(f&&(h.deltaY=xt-L.top(),L.top(xt)),u&&(h.deltaX=it-L.left(),L.left(it))):o?(f&&(h.deltaY=xt-parseFloat(b.y),b.y=xt+"px"),u&&(h.deltaX=it-parseFloat(b.x),b.x=it+"px"),b.renderTransform(1,b)):(f&&(h.deltaY=xt-parseFloat(t.style.top||0),t.style.top=xt+"px"),u&&(h.deltaX=it-parseFloat(t.style.left||0),t.style.left=it+"px")),J&&!I&&!_t&&(_t=!0,ri(h,"drag","onDrag")===!1&&(u&&(h.x-=h.deltaX),f&&(h.y-=h.deltaY),ee(!0)),_t=!1)}he=!1},Be=function(I,W){var D=h.x,H=h.y,V,$;t._gsap||(b=bt.core.getCache(t)),b.uncache&&bt.getProperty(t,"x"),o?(h.x=parseFloat(b.x),h.y=parseFloat(b.y)):a?h.x=h.rotation=on(parseFloat(b.rotation)):L?(h.y=L.top(),h.x=L.left()):(h.y=parseFloat(t.style.top||($=Jl(t))&&$.top)||0,h.x=parseFloat(t.style.left||($||{}).left)||0),(ot||Ee||We)&&!W&&(h.isDragging||h.isThrowing)&&(We&&(da.x=h.x,da.y=h.y,V=We(da),V.x!==h.x&&(h.x=V.x,he=!0),V.y!==h.y&&(h.y=V.y,he=!0)),ot&&(V=ot(h.x),V!==h.x&&(h.x=V,a&&(h.rotation=V),he=!0)),Ee&&(V=Ee(h.y),V!==h.y&&(h.y=V),he=!0)),he&&Xe(!0),I||(h.deltaX=h.x-D,h.deltaY=h.y-H,ri(h,"throwupdate","onThrowUpdate"))},me=function(I,W,D,H){return W==null&&(W=-To),D==null&&(D=To),Ns(I)?function(V){var $=h.isPressed?1-h.edgeResistance:1;return I.call(h,(V>D?D+(V-D)*$:V<W?W+(V-W)*$:V)*H)*H}:Hl(I)?function(V){for(var $=I.length,oe=0,X=To,de,Ie;--$>-1;)de=I[$],Ie=de-V,Ie<0&&(Ie=-Ie),Ie<X&&de>=W&&de<=D&&(oe=$,X=Ie);return I[oe]}:isNaN(I)?function(V){return V}:function(){return I*H}},je=function(I,W,D,H,V,$,oe){return $=$&&$<To?$*$:To,Ns(I)?function(X){var de=h.isPressed?1-h.edgeResistance:1,Ie=X.x,Re=X.y,it,xt,wt;return X.x=Ie=Ie>D?D+(Ie-D)*de:Ie<W?W+(Ie-W)*de:Ie,X.y=Re=Re>V?V+(Re-V)*de:Re<H?H+(Re-H)*de:Re,it=I.call(h,X),it!==X&&(X.x=it.x,X.y=it.y),oe!==1&&(X.x*=oe,X.y*=oe),$<To&&(xt=X.x-Ie,wt=X.y-Re,xt*xt+wt*wt>$&&(X.x=Ie,X.y=Re)),X}:Hl(I)?function(X){for(var de=I.length,Ie=0,Re=To,it,xt,wt,lt;--de>-1;)wt=I[de],it=wt.x-X.x,xt=wt.y-X.y,lt=it*it+xt*xt,lt<Re&&(Ie=de,Re=lt);return Re<=$?I[Ie]:X}:function(X){return X}},Ce=function(){var I,W,D,H;j=!1,L?(L.calibrate(),h.minX=fe=-L.maxScrollLeft(),h.minY=q=-L.maxScrollTop(),h.maxX=se=h.maxY=Se=0,j=!0):i.bounds&&(I=Mx(i.bounds,t.parentNode),a?(h.minX=fe=I.left,h.maxX=se=I.left+I.width,h.minY=q=h.maxY=Se=0):!ir(i.bounds.maxX)||!ir(i.bounds.maxY)?(I=i.bounds,h.minX=fe=I.minX,h.minY=q=I.minY,h.maxX=se=I.maxX,h.maxY=Se=I.maxY):(W=Mx(t,t.parentNode),h.minX=fe=Math.round(A(l,"px")+I.left-W.left),h.minY=q=Math.round(A(c,"px")+I.top-W.top),h.maxX=se=Math.round(fe+(I.width-W.width)),h.maxY=Se=Math.round(q+(I.height-W.height))),fe>se&&(h.minX=se,h.maxX=se=fe,fe=h.minX),q>Se&&(h.minY=Se,h.maxY=Se=q,q=h.minY),a&&(h.minRotation=fe,h.maxRotation=se),j=!0),i.liveSnap&&(D=i.liveSnap===!0?i.snap||{}:i.liveSnap,H=Hl(D)||Ns(D),a?(ot=me(H?D:D.rotation,fe,se,1),Ee=null):D.points?We=je(H?D:D.points,fe,se,q,Se,D.radius,L?-1:1):(u&&(ot=me(H?D:D.x||D.left||D.scrollLeft,fe,se,L?-1:1)),f&&(Ee=me(H?D:D.y||D.top||D.scrollTop,q,Se,L?-1:1))))},Ne=function(){h.isThrowing=!1,ri(h,"throwcomplete","onThrowComplete")},C=function(){h.isThrowing=!1},w=function(I,W){var D,H,V,$;I&&Cn?(I===!0&&(D=i.snap||i.liveSnap||{},H=Hl(D)||Ns(D),I={resistance:(i.throwResistance||i.resistance||1e3)/(a?10:1)},a?I.rotation=Vp(h,H?D:D.rotation,se,fe,1,W):(u&&(I[l]=Vp(h,H?D:D.points||D.x||D.left,se,fe,L?-1:1,W||h.lockedAxis==="x")),f&&(I[c]=Vp(h,H?D:D.points||D.y||D.top,Se,q,L?-1:1,W||h.lockedAxis==="y")),(D.points||Hl(D)&&ql(D[0]))&&(I.linkedProps=l+","+c,I.radius=D.radius))),h.isThrowing=!0,$=isNaN(i.overshootTolerance)?i.edgeResistance===1?0:1-h.edgeResistance+.2:i.overshootTolerance,I.duration||(I.duration={max:Math.max(i.minDuration||0,"maxDuration"in i?i.maxDuration:2),min:isNaN(i.minDuration)?$===0||ql(I)&&I.resistance>1e3?0:.5:i.minDuration,overshoot:$}),h.tween=V=bt.to(L||t,{inertia:I,data:"_draggable",inherit:!1,onComplete:Ne,onInterrupt:C,onUpdate:i.fastMode?ri:Be,onUpdateParams:i.fastMode?[h,"onthrowupdate","onThrowUpdate"]:D&&D.radius?[!1,!0]:[]}),i.fastMode||(L&&(L._skip=!0),V.render(1e9,!0,!0),Be(!0,!0),h.endX=h.x,h.endY=h.y,a&&(h.endRotation=h.x),V.play(0),Be(!0,!0),L&&(L._skip=!1))):j&&h.applyBounds()},Z=function(I){var W=Le,D;Le=Ls(t.parentNode,!0),I&&h.isPressed&&!Le.equals(W||new Is)&&(D=W.inverse().apply({x:B,y:G}),Le.apply(D,D),B=D.x,G=D.y),Le.equals(nw)&&(Le=null)},ue=function(){var I=1-h.edgeResistance,W=R?_a(N):0,D=R?ga(N):0,H,V,$;o&&(b.x=A(l,"px")+"px",b.y=A(c,"px")+"px",b.renderTransform()),Z(!1),Wn.x=h.pointerX-W,Wn.y=h.pointerY-D,Le&&Le.apply(Wn,Wn),B=Wn.x,G=Wn.y,he&&(le(h.pointerX,h.pointerY),Xe(!0)),Qe=Ls(t),L?(Ce(),U=L.top(),Y=L.left()):(ce()?(Be(!0,!0),Ce()):h.applyBounds(),a?(H=t.ownerSVGElement?[b.xOrigin-t.getBBox().x,b.yOrigin-t.getBBox().y]:(Jl(t)[Yp]||"0 0").split(" "),Me=h.rotationOrigin=Ls(t).apply({x:parseFloat(H[0])||0,y:parseFloat(H[1])||0}),Be(!0,!0),V=h.pointerX-Me.x-W,$=Me.y-h.pointerY+D,Y=h.x,U=h.y=Math.atan2($,V)*dx):(U=A(c,"px"),Y=A(l,"px"))),j&&I&&(Y>se?Y=se+(Y-se)/I:Y<fe&&(Y=fe-(fe-Y)/I),a||(U>Se?U=Se+(U-Se)/I:U<q&&(U=q-(q-U)/I))),h.startX=Y=on(Y),h.startY=U=on(U)},ce=function(){return h.tween&&h.tween.isActive()},_e=function(){Qr.parentNode&&!ce()&&!h.isDragging&&Qr.parentNode.removeChild(Qr)},xe=function(I,W){var D;if(!O||h.isPressed||!I||(I.type==="mousedown"||I.type==="pointerdown")&&!W&&Ds()-x<30&&$l[h.pointerEvent.type]){Ge&&I&&O&&Hn(I);return}if(at=ce(),k=!1,h.pointerEvent=I,$l[I.type]?(Ae=~I.type.indexOf("touch")?I.currentTarget||I.target:N,_i(Ae,"touchend",ge),_i(Ae,"touchmove",K),_i(Ae,"touchcancel",ge),_i(N,"touchstart",xx)):(Ae=null,_i(N,"mousemove",K)),Ye=null,(!tu||!Ae)&&(_i(N,"mouseup",ge),I&&I.target&&_i(I.target,"mouseup",ge)),Fe=M.call(h,I.target)&&i.dragClickables===!1&&!W,Fe){_i(I.target,"change",ge),ri(h,"pressInit","onPressInit"),ri(h,"press","onPress"),eu(m,!0),Ge=!1;return}if(te=!Ae||u===f||h.vars.allowNativeTouchScrolling===!1||h.vars.allowContextMenu&&I&&(I.ctrlKey||I.which>2)?!1:u?"y":"x",Ge=!te&&!h.allowEventDefault,Ge&&(Hn(I),_i(kt,"touchforcechange",Hn)),I.changedTouches?(I=pe=I.changedTouches[0],ve=I.identifier):I.pointerId?ve=I.pointerId:pe=ve=null,nu++,aw(Xe),G=h.pointerY=I.pageY,B=h.pointerX=I.pageX,ri(h,"pressInit","onPressInit"),(te||h.autoScroll)&&kp(t.parentNode),t.parentNode&&h.autoScroll&&!L&&!a&&t.parentNode._gsMaxScrollX&&!Qr.parentNode&&!t.getBBox&&(Qr.style.width=t.parentNode.scrollWidth+"px",t.parentNode.appendChild(Qr)),ue(),h.tween&&h.tween.kill(),h.isThrowing=!1,bt.killTweensOf(L||t,g,!0),L&&bt.killTweensOf(t,{scrollTo:1},!0),h.tween=h.lockedAxis=null,(i.zIndexBoost||!a&&!L&&i.zIndexBoost!==!1)&&(t.style.zIndex=e.zIndex++),h.isPressed=!0,J=!!(i.onDrag||h._listeners.drag),P=!!(i.onMove||h._listeners.move),i.cursor!==!1||i.activeCursor)for(D=m.length;--D>-1;)bt.set(m[D],{cursor:i.activeCursor||i.cursor||(Yl==="grab"?"grabbing":Yl)});ri(h,"press","onPress"),Cn&&Cn.track(L||t,o?"x,y":a?"rotation":"top,left")},K=function(I){var W=I,D,H,V,$,oe,X;if(!O||Zp||!h.isPressed||!I){Ge&&I&&O&&Hn(I);return}if(h.pointerEvent=I,D=I.changedTouches,D){if(I=D[0],I!==pe&&I.identifier!==ve){for($=D.length;--$>-1&&(I=D[$]).identifier!==ve&&I.target!==t;);if($<0)return}}else if(I.pointerId&&ve&&I.pointerId!==ve)return;if(Ae&&te&&!Ye&&(Wn.x=I.pageX-(R?_a(N):0),Wn.y=I.pageY-(R?ga(N):0),Le&&Le.apply(Wn,Wn),H=Wn.x,V=Wn.y,oe=Math.abs(H-B),X=Math.abs(V-G),(oe!==X&&(oe>d||X>d)||Xl&&te===Ye)&&(Ye=oe>X&&u?"x":"y",te&&Ye!==te&&_i(kt,"touchforcechange",Hn),h.vars.lockAxisOnTouchScroll!==!1&&u&&f&&(h.lockedAxis=Ye==="x"?"y":"x",Ns(h.vars.onLockAxis)&&h.vars.onLockAxis.call(h,W)),Xl&&te===Ye))){ge(W);return}!h.allowEventDefault&&(!te||Ye&&te!==Ye)&&W.cancelable!==!1?(Hn(W),Ge=!0):Ge&&(Ge=!1),h.autoScroll&&(_=!0),le(I.pageX,I.pageY,P)},le=function(I,W,D){var H=1-h.dragResistance,V=1-h.edgeResistance,$=h.pointerX,oe=h.pointerY,X=U,de=h.x,Ie=h.y,Re=h.endX,it=h.endY,xt=h.endRotation,wt=he,lt,ut,vt,et,si,Ft;h.pointerX=I,h.pointerY=W,R&&(I-=_a(N),W-=ga(N)),a?(et=on(Math.atan2(Me.y-W,I-Me.x)*dx),si=h.y-et,si>180?(U-=360,h.y=et):si<-180&&(U+=360,h.y=et),Le&&(Ft=I*Le.a+W*Le.c+Le.e,W=I*Le.b+W*Le.d+Le.f,I=Ft),h.x!==Y||Math.max(Math.abs(B-I),Math.abs(G-W))>d?(h.y=et,vt=on(Y+(U-et)*H)):vt=Y):(Le&&(Ft=I*Le.a+W*Le.c+Le.e,W=I*Le.b+W*Le.d+Le.f,I=Ft),ut=W-G,lt=I-B,ut<d&&ut>-d&&(ut=0),lt<d&&lt>-d&&(lt=0),(h.lockAxis||h.lockedAxis)&&(lt||ut)&&(Ft=h.lockedAxis,Ft||(h.lockedAxis=Ft=u&&Math.abs(lt)>Math.abs(ut)?"y":f?"x":null,Ft&&Ns(h.vars.onLockAxis)&&h.vars.onLockAxis.call(h,h.pointerEvent)),Ft==="y"?ut=0:Ft==="x"&&(lt=0)),vt=on(Y+lt*H),et=on(U+ut*H)),(ot||Ee||We)&&(h.x!==vt||h.y!==et&&!a)&&(We&&(da.x=vt,da.y=et,Ft=We(da),vt=on(Ft.x),et=on(Ft.y)),ot&&(vt=on(ot(vt))),Ee&&(et=on(Ee(et)))),j&&(vt>se?vt=se+Math.round((vt-se)*V):vt<fe&&(vt=fe+Math.round((vt-fe)*V)),a||(et>Se?et=Math.round(Se+(et-Se)*V):et<q&&(et=Math.round(q+(et-q)*V)))),(h.x!==vt||h.y!==et&&!a)&&(a?(h.endRotation=h.x=h.endX=on(vt),he=!0):(f&&(h.y=h.endY=et,he=!0),u&&(h.x=h.endX=vt,he=!0)),!D||ri(h,"move","onMove")!==!1?!h.isDragging&&h.isPressed&&(h.isDragging=k=!0,ri(h,"dragstart","onDragStart")):(h.pointerX=$,h.pointerY=oe,U=X,h.x=de,h.y=Ie,h.endX=Re,h.endY=it,h.endRotation=xt,he=wt))},ge=function ee(I,W){if(!O||!h.isPressed||I&&ve!=null&&!W&&(I.pointerId&&I.pointerId!==ve&&I.target!==t||I.changedTouches&&!cw(I.changedTouches,ve))){Ge&&I&&O&&Hn(I);return}h.isPressed=!1;var D=I,H=h.isDragging,V=h.vars.allowContextMenu&&I&&(I.ctrlKey||I.which>2),$=bt.delayedCall(.001,_e),oe,X,de,Ie,Re;if(Ae?(ci(Ae,"touchend",ee),ci(Ae,"touchmove",K),ci(Ae,"touchcancel",ee),ci(N,"touchstart",xx)):ci(N,"mousemove",K),ci(kt,"touchforcechange",Hn),(!tu||!Ae)&&(ci(N,"mouseup",ee),I&&I.target&&ci(I.target,"mouseup",ee)),he=!1,H&&(p=px=Ds(),h.isDragging=!1),_x(Xe),Fe&&!V){I&&(ci(I.target,"change",ee),h.pointerEvent=D),eu(m,!1),ri(h,"release","onRelease"),ri(h,"click","onClick"),Fe=!1;return}for(X=m.length;--X>-1;)zp(m[X],"cursor",i.cursor||(i.cursor!==!1?Yl:null));if(nu--,I){if(oe=I.changedTouches,oe&&(I=oe[0],I!==pe&&I.identifier!==ve)){for(X=oe.length;--X>-1&&(I=oe[X]).identifier!==ve&&I.target!==t;);if(X<0&&!W)return}h.pointerEvent=D,h.pointerX=I.pageX,h.pointerY=I.pageY}return V&&D?(Hn(D),Ge=!0,ri(h,"release","onRelease")):D&&!H?(Ge=!1,at&&(i.snap||i.bounds)&&w(i.inertia||i.throwProps),ri(h,"release","onRelease"),(!Xl||D.type!=="touchmove")&&D.type.indexOf("cancel")===-1&&(ri(h,"click","onClick"),Ds()-x<300&&ri(h,"doubleclick","onDoubleClick"),Ie=D.target||t,x=Ds(),Re=function(){x!==Tt&&h.enabled()&&!h.isPressed&&!D.defaultPrevented&&(Ie.click?Ie.click():N.createEvent&&(de=N.createEvent("MouseEvents"),de.initMouseEvent("click",!0,!0,kt,1,h.pointerEvent.screenX,h.pointerEvent.screenY,h.pointerX,h.pointerY,!1,!1,!1,!1,0,null),Ie.dispatchEvent(de)))},!Xl&&!D.defaultPrevented&&bt.delayedCall(.05,Re))):(w(i.inertia||i.throwProps),!h.allowEventDefault&&D&&(i.dragClickables!==!1||!M.call(h,D.target))&&H&&(!te||Ye&&te===Ye)&&D.cancelable!==!1?(Ge=!0,Hn(D)):Ge=!1,ri(h,"release","onRelease")),ce()&&$.duration(h.tween.duration()),H&&ri(h,"dragend","onDragEnd"),!0},be=function(I){if(I&&h.isDragging&&!L){var W=I.target||t.parentNode,D=W.scrollLeft-W._gsScrollX,H=W.scrollTop-W._gsScrollY;(D||H)&&(Le?(B-=D*Le.a+H*Le.c,G-=H*Le.d+D*Le.b):(B-=D,G-=H),W._gsScrollX+=D,W._gsScrollY+=H,le(h.pointerX,h.pointerY))}},F=function(I){var W=Ds(),D=W-x<100,H=W-p<50,V=D&&Tt===x,$=h.pointerEvent&&h.pointerEvent.defaultPrevented,oe=D&&ye===x,X=I.isTrusted||I.isTrusted==null&&D&&V;if((V||H&&h.vars.suppressClickOnDrag!==!1)&&I.stopImmediatePropagation&&I.stopImmediatePropagation(),D&&!(h.pointerEvent&&h.pointerEvent.defaultPrevented)&&(!V||X&&!oe)){X&&V&&(ye=x),Tt=x;return}(h.isPressed||H||D)&&(!X||!I.detail||!D||$)&&Hn(I),!D&&!H&&!k&&(I&&I.target&&(h.pointerEvent=I),ri(h,"click","onClick"))},ae=function(I){return Le?{x:I.x*Le.a+I.y*Le.c+Le.e,y:I.x*Le.b+I.y*Le.d+Le.f}:{x:I.x,y:I.y}};return Ue=e.get(t),Ue&&Ue.kill(),n.startDrag=function(ee,I){var W,D,H,V;xe(ee||h.pointerEvent,!0),I&&!h.hitTest(ee||h.pointerEvent)&&(W=pa(ee||h.pointerEvent),D=pa(t),H=ae({x:W.left+W.width/2,y:W.top+W.height/2}),V=ae({x:D.left+D.width/2,y:D.top+D.height/2}),B-=H.x-V.x,G-=H.y-V.y),h.isDragging||(h.isDragging=k=!0,ri(h,"dragstart","onDragStart"))},n.drag=K,n.endDrag=function(ee){return ge(ee||h.pointerEvent,!0)},n.timeSinceDrag=function(){return h.isDragging?0:(Ds()-p)/1e3},n.timeSinceClick=function(){return(Ds()-x)/1e3},n.hitTest=function(ee,I){return e.hitTest(h.target,ee,I)},n.getDirection=function(ee,I){var W=ee==="velocity"&&Cn?ee:ql(ee)&&!a?"element":"start",D,H,V,$,oe,X;return W==="element"&&(oe=pa(h.target),X=pa(ee)),D=W==="start"?h.x-Y:W==="velocity"?Cn.getVelocity(t,l):oe.left+oe.width/2-(X.left+X.width/2),a?D<0?"counter-clockwise":"clockwise":(I=I||2,H=W==="start"?h.y-U:W==="velocity"?Cn.getVelocity(t,c):oe.top+oe.height/2-(X.top+X.height/2),V=Math.abs(D/H),$=V<1/I?"":D<0?"left":"right",V<I&&($!==""&&($+="-"),$+=H<0?"up":"down"),$)},n.applyBounds=function(ee,I){var W,D,H,V,$,oe;if(ee&&i.bounds!==ee)return i.bounds=ee,h.update(!0,I);if(Be(!0),Ce(),j&&!ce()){if(W=h.x,D=h.y,W>se?W=se:W<fe&&(W=fe),D>Se?D=Se:D<q&&(D=q),(h.x!==W||h.y!==D)&&(H=!0,h.x=h.endX=W,a?h.endRotation=W:h.y=h.endY=D,he=!0,Xe(!0),h.autoScroll&&!h.isDragging))for(kp(t.parentNode),V=t,Kr.scrollTop=kt.pageYOffset!=null?kt.pageYOffset:N.documentElement.scrollTop!=null?N.documentElement.scrollTop:N.body.scrollTop,Kr.scrollLeft=kt.pageXOffset!=null?kt.pageXOffset:N.documentElement.scrollLeft!=null?N.documentElement.scrollLeft:N.body.scrollLeft;V&&!oe;)oe=xa(V.parentNode),$=oe?Kr:V.parentNode,f&&$.scrollTop>$._gsMaxScrollY&&($.scrollTop=$._gsMaxScrollY),u&&$.scrollLeft>$._gsMaxScrollX&&($.scrollLeft=$._gsMaxScrollX),V=$;h.isThrowing&&(H||h.endX>se||h.endX<fe||h.endY>Se||h.endY<q)&&w(i.inertia||i.throwProps,H)}return h},n.update=function(ee,I,W){if(I&&h.isPressed){if(a)h.x=h.y=on(parseFloat(b.rotation));else{var D=Ls(t),H=Qe.apply({x:h.x-Y,y:h.y-U}),V=Ls(t.parentNode,!0);V.apply({x:D.e-H.x,y:D.f-H.y},H),h.x=on(h.x-(H.x-V.e)),h.y=on(h.y-(H.y-V.f))}Xe(!0),ue()}var $=h.x,oe=h.y;return Z(!I),ee?h.applyBounds():(he&&W&&Xe(!0),Be(!0)),I&&(le(h.pointerX,h.pointerY),he&&Xe(!0)),h.isPressed&&!I&&(u&&Math.abs($-h.x)>.01||f&&Math.abs(oe-h.y)>.01&&!a)&&ue(),h.autoScroll&&(kp(t.parentNode,h.isDragging),_=h.isDragging,Xe(!0),yx(t,be),vx(t,be)),h},n.enable=function(ee){var I={lazy:!0},W,D,H;if(i.cursor!==!1&&(I.cursor=i.cursor||Yl),bt.utils.checkPrefix("touchCallout")&&(I.touchCallout="none"),ee!=="soft"){for(mx(m,u===f?"none":i.allowNativeTouchScrolling&&t.scrollHeight===t.clientHeight==(t.scrollWidth===t.clientHeight)||i.allowEventDefault?"manipulation":u?"pan-y":"pan-x"),D=m.length;--D>-1;)H=m[D],tu||_i(H,"mousedown",xe),_i(H,"touchstart",xe),_i(H,"click",F,!0),bt.set(H,I),H.getBBox&&H.ownerSVGElement&&u!==f&&bt.set(H.ownerSVGElement,{touchAction:i.allowNativeTouchScrolling||i.allowEventDefault?"manipulation":u?"pan-y":"pan-x"}),i.allowContextMenu||_i(H,"contextmenu",Ze);eu(m,!1)}return vx(t,be),O=!0,Cn&&ee!=="soft"&&Cn.track(L||t,o?"x,y":a?"rotation":"top,left"),t._gsDragID=W=t._gsDragID||"d"+rw++,ma[W]=h,L&&(L.enable(),L.element._gsDragID=W),(i.bounds||a)&&ue(),i.bounds&&h.applyBounds(),h},n.disable=function(ee){for(var I=h.isDragging,W=m.length,D;--W>-1;)zp(m[W],"cursor",null);if(ee!=="soft"){for(mx(m,null),W=m.length;--W>-1;)D=m[W],zp(D,"touchCallout",null),ci(D,"mousedown",xe),ci(D,"touchstart",xe),ci(D,"click",F,!0),ci(D,"contextmenu",Ze);eu(m,!0),Ae&&(ci(Ae,"touchcancel",ge),ci(Ae,"touchend",ge),ci(Ae,"touchmove",K)),ci(N,"mouseup",ge),ci(N,"mousemove",K)}return yx(t,be),O=!1,Cn&&ee!=="soft"&&(Cn.untrack(L||t,o?"x,y":a?"rotation":"top,left"),h.tween&&h.tween.kill()),L&&L.disable(),_x(Xe),h.isDragging=h.isPressed=Fe=!1,I&&ri(h,"dragend","onDragEnd"),h},n.enabled=function(ee,I){return arguments.length?ee?h.enable(I):h.disable(I):O},n.kill=function(){return h.isThrowing=!1,h.tween&&h.tween.kill(),h.disable(),bt.set(m,{clearProps:"userSelect"}),delete ma[t._gsDragID],h},n.revert=function(){this.kill(),this.styles&&this.styles.revert()},~s.indexOf("scroll")&&(L=n.scrollProxy=new pw(t,ow({onKill:function(){h.isPressed&&ge(null)}},i)),t.style.overflowY=f&&!Wp?"auto":"hidden",t.style.overflowX=u&&!Wp?"auto":"hidden",t=L.content),a?g.rotation=1:(u&&(g[l]=1),f&&(g[c]=1)),b.force3D="force3D"in i?i.force3D:!0,wx(fx(n)),n.enable(),n}return e.register=function(i){bt=i,Gp()},e.create=function(i,n){return Hp||Gp(!0),Os(i).map(function(s){return new e(s,n)})},e.get=function(i){return ma[(Os(i)[0]||{})._gsDragID]},e.timeSinceDrag=function(){return(Ds()-px)/1e3},e.hitTest=function(i,n,s){if(i===n)return!1;var o=pa(i),a=pa(n),l=o.top,c=o.left,u=o.right,f=o.bottom,d=o.width,h=o.height,m=a.left>u||a.right<c||a.top>f||a.bottom<l,g,p,_;return m||!s?!m:(_=(s+"").indexOf("%")!==-1,s=parseFloat(s)||0,g={left:Math.max(c,a.left),top:Math.max(l,a.top)},g.width=Math.min(u,a.right)-g.left,g.height=Math.min(f,a.bottom)-g.top,g.width<0||g.height<0?!1:_?(s*=.01,p=g.width*g.height,p>=d*h*s||p>=a.width*a.height*s):g.width>s&&g.height>s)},e})(mw);lw(Co.prototype,{pointerX:0,pointerY:0,startX:0,startY:0,deltaX:0,deltaY:0,isDragging:!1,isPressed:!1});Co.zIndex=1e3;Co.version="3.15.1";Ex()&&bt.registerPlugin(Co);var wr,Jp,Ql,Ix,va,Ro,ru,Lx,Dx,Nx=function(){return wr||typeof window<"u"&&(wr=window.gsap)},Kp={},gw=function(e){return Math.round(e*1e4)/1e4},Qp=function(e){return Dx(e).id},Kl=function(e){return Kp[Qp(typeof e=="string"?Ql(e)[0]:e)]},Px=function(e){var t=va,i;if(e-ru>=.05)for(Lx=ru,ru=e;t;)i=t.g(t.t,t.p),(i!==t.v1||e-t.t1>.2)&&(t.v2=t.v1,t.v1=i,t.t2=t.t1,t.t1=e),t=t._next},_w={deg:360,rad:Math.PI*2},$p=function(){wr=Nx(),wr&&(Ql=wr.utils.toArray,Ix=wr.utils.getUnit,Dx=wr.core.getCache,Ro=wr.ticker,Jp=1)},xw=function(e,t,i,n){this.t=e,this.p=t,this.g=e._gsap.get,this.rCap=_w[i||Ix(this.g(e,t))],this.v1=this.v2=this.g(e,t),this.t1=this.t2=Ro.time,n&&(this._next=n,n._prev=this)},ya=(function(){function r(t,i){Jp||$p(),this.target=Ql(t)[0],Kp[Qp(this.target)]=this,this._props={},i&&this.add(i)}r.register=function(i){wr=i,$p()};var e=r.prototype;return e.get=function(i,n){var s=this._props[i]||console.warn("Not tracking "+i+" velocity."),o,a,l;return o=parseFloat(n?s.v1:s.g(s.t,s.p)),a=o-parseFloat(s.v2),l=s.rCap,l&&(a=a%l,a!==a%(l/2)&&(a=a<0?a+l:a-l)),gw(a/((n?s.t1:Ro.time)-s.t2))},e.getAll=function(){var i={},n=this._props,s;for(s in n)i[s]=this.get(s);return i},e.isTracking=function(i){return i in this._props},e.add=function(i,n){var s=this._props[i];s?(s.v1=s.v2=s.g(s.t,s.p),s.t1=s.t2=Ro.time):(va||(Ro.add(Px),ru=Lx=Ro.time),va=this._props[i]=new xw(this.target,i,n,va))},e.remove=function(i){var n=this._props[i],s,o;n&&(s=n._prev,o=n._next,s&&(s._next=o),o?o._prev=s:va===n&&(Ro.remove(Px),va=0),delete this._props[i])},e.kill=function(i){for(var n in this._props)this.remove(n);i||delete Kp[Qp(this.target)]},r.track=function(i,n,s){Jp||$p();for(var o=[],a=Ql(i),l=n.split(","),c=(s||"").split(","),u=a.length,f,d;u--;){for(f=Kl(a[u])||new r(a[u]),d=l.length;d--;)f.add(l[d],c[d]||c[0]);o.push(f)}return o},r.untrack=function(i,n){var s=n&&n.split(",");Ql(i).forEach(function(o){var a=Kl(o);a&&(s?s.forEach(function(l){return a.remove(l)}):a.kill(1))})},r.isTracking=function(i,n){var s=Kl(i);return s&&s.isTracking(n)},r.getVelocity=function(i,n){var s=Kl(i);return!s||!s.isTracking(n)?console.warn("Not tracking velocity of "+n):s.get(n)},r})();ya.getByTarget=Kl;Nx()&&wr.registerPlugin(ya);var xi,zx,Ox,Vx,jp,jl,Gx,Hx,Wx,im,Xx,ec,em,Yx,su=ya.getByTarget,qx=function(){return xi||typeof window<"u"&&(xi=window.gsap)&&xi.registerPlugin&&xi},vw=function(e){return typeof e=="string"},tc=function(e){return typeof e=="number"},Fs=function(e){return typeof e=="object"},tm=function(e){return typeof e=="function"},yw=1,Zx=Array.isArray,Sw=function(e){return e},Po=1e10,Fx=1/Po,$x=.05,Mw=function(e){return Math.round(e*1e4)/1e4},bw=function(e,t,i){for(var n in t)!(n in e)&&n!==i&&(e[n]=t[n]);return e},ww=function r(e){var t={},i,n;for(i in e)t[i]=Fs(n=e[i])&&!Zx(n)?r(n):n;return t},Ux=function(e,t,i,n,s){var o=t.length,a=0,l=Po,c,u,f,d;if(Fs(e)){for(;o--;){c=t[o],u=0;for(f in e)d=c[f]-e[f],u+=d*d;u<l&&(a=o,l=u)}if((s||Po)<Po&&s<Math.sqrt(l))return e}else for(;o--;)c=t[o],u=c-e,u<0&&(u=-u),u<l&&c>=n&&c<=i&&(a=o,l=u);return t[a]},Jx=function(e,t,i,n,s,o,a){if(e.end==="auto")return e;var l=e.end,c,u;if(i=isNaN(i)?Po:i,n=isNaN(n)?-Po:n,Fs(t)){if(c=t.calculated?t:(tm(l)?l(t,a):Ux(t,l,i,n,o))||t,!t.calculated){for(u in c)t[u]=c[u];t.calculated=!0}c=c[s]}else c=tm(l)?l(t,a):Zx(l)?Ux(t,l,i,n,o):parseFloat(l);return c>i?c=i:c<n&&(c=n),{max:c,min:c,unitFactor:e.unitFactor}},ou=function(e,t,i){return isNaN(e[t])?i:+e[t]},nm=function(e,t){return t*$x*e/im},Bx=function(e,t,i){return Math.abs((t-e)*im/i/$x)},Kx={resistance:1,checkpoint:1,preventOvershoot:1,linkedProps:1,radius:1,duration:1},Qx=function(e,t,i,n){if(t.linkedProps){var s=t.linkedProps.split(","),o={},a,l,c,u,f,d;for(a=0;a<s.length;a++)l=s[a],c=t[l],c&&(tc(c.velocity)?u=c.velocity:(f=f||su(e),u=f&&f.isTracking(l)?f.get(l):0),d=Math.abs(u/ou(c,"resistance",n)),o[l]=parseFloat(i(e,l))+nm(u,d));return o}},Tw=function(e,t,i,n,s,o){if(i===void 0&&(i=10),n===void 0&&(n=.2),s===void 0&&(s=1),o===void 0&&(o=0),vw(e)&&(e=Vx(e)[0]),!e)return 0;var a=0,l=Po,c=t.inertia||t,u=Wx(e).get,f=ou(c,"resistance",jl.resistance),d,h,m,g,p,_,v,T,y,S;S=Qx(e,c,u,f);for(d in c)Kx[d]||(h=c[d],Fs(h)||(T=T||su(e),T&&T.isTracking(d)?h=tc(h)?{velocity:h}:{velocity:T.get(d)}:(g=+h||0,m=Math.abs(g/f))),Fs(h)&&(tc(h.velocity)?g=h.velocity:(T=T||su(e),g=T&&T.isTracking(d)?T.get(d):0),m=Xx(n,i,Math.abs(g/ou(h,"resistance",f))),p=parseFloat(u(e,d))||0,_=p+nm(g,m),"end"in h&&(h=Jx(h,S&&d in S?S:_,h.max,h.min,d,c.radius,g),o&&(ec===t&&(ec=c=ww(t)),c[d]=bw(h,c[d],"end"))),"max"in h&&_>+h.max+Fx?(y=h.unitFactor||jl.unitFactors[d]||1,v=p>h.max&&h.min!==h.max||g*y>-15&&g*y<45?n+(i-n)*.1:Bx(p,h.max,g),v+s<l&&(l=v+s)):"min"in h&&_<+h.min-Fx&&(y=h.unitFactor||jl.unitFactors[d]||1,v=p<h.min&&h.min!==h.max||g*y>-45&&g*y<15?n+(i-n)*.1:Bx(p,h.min,g),v+s<l&&(l=v+s)),v>a&&(a=v)),m>a&&(a=m));return a>l&&(a=l),a>i?i:a<n?n:a},kx=function(){xi=qx(),xi&&(Ox=xi.parseEase,Vx=xi.utils.toArray,Gx=xi.utils.getUnit,Wx=xi.core.getCache,Xx=xi.utils.clamp,em=xi.core.getStyleSaver,Yx=xi.core.reverting||function(){},jp=Ox("power3"),im=jp(.05),Hx=xi.core.PropTween,xi.config({resistance:100,unitFactors:{time:1e3,totalTime:1e3,progress:1e3,totalProgress:1e3}}),jl=xi.config(),xi.registerPlugin(ya),zx=1)},au={version:"3.15.1",name:"inertia",register:function(e){xi=e,kx()},init:function(e,t,i,n,s){zx||kx();var o=su(e);if(t==="auto"){if(!o){console.warn("No inertia tracking on "+e+". InertiaPlugin.track(target) first.");return}t=o.getAll()}this.styles=em&&typeof e.style=="object"&&em(e),this.target=e,this.tween=i,ec=t;var a=e._gsap,l=a.get,c=t.duration,u=Fs(c),f=t.preventOvershoot||u&&c.overshoot===0,d=ou(t,"resistance",jl.resistance),h=tc(c)?c:Tw(e,t,u&&c.max||10,u&&c.min||.2,u&&"overshoot"in c?+c.overshoot:f?0:1,!0),m,g,p,_,v,T,y,S,M;t=ec,ec=0,M=Qx(e,t,l,d);for(m in t)Kx[m]||(g=t[m],tm(g)&&(g=g(n,e,s)),tc(g)?v=g:Fs(g)&&!isNaN(g.velocity)?v=+g.velocity:o&&o.isTracking(m)?v=o.get(m):console.warn("ERROR: No velocity was defined for "+e+" property: "+m),T=nm(v,h),S=0,p=l(e,m),_=Gx(p),p=parseFloat(p),Fs(g)&&(y=p+T,"end"in g&&(g=Jx(g,M&&m in M?M:y,g.max,g.min,m,t.radius,v)),"max"in g&&+g.max<y?f||g.preventOvershoot?T=g.max-p:S=g.max-p-T:"min"in g&&+g.min>y&&(f||g.preventOvershoot?T=g.min-p:S=g.min-p-T)),this._props.push(m),this.styles&&this.styles.save(m),this._pt=new Hx(this._pt,e,m,p,0,Sw,0,a.set(e,m,this)),this._pt.u=_||0,this._pt.c1=T,this._pt.c2=S);return i.duration(h),yw},render:function(e,t){var i=t._pt;if(e=jp(t.tween._time/t.tween._dur),e||!Yx())for(;i;)i.set(i.t,i.p,Mw(i.s+i.c1*e+i.c2*e*e)+i.u,i.d,e),i=i._next;else t.styles.revert()}};"track,untrack,isTracking,getVelocity,getByTarget".split(",").forEach(function(r){return au[r]=ya[r]});qx()&&xi.registerPlugin(au);var jx="1.3.32";function rv(r,e,t){return Math.max(r,Math.min(e,t))}function Ew(r,e,t){return(1-t)*r+t*e}function Aw(r,e,t,i){return Ew(r,e,1-Math.exp(-t*i))}function ev(r,e){return(r%e+e)%e}var Cw=.05,Rw=class{constructor(){Oe(this,"isRunning",!1);Oe(this,"value",0);Oe(this,"from",0);Oe(this,"to",0);Oe(this,"currentTime",0);Oe(this,"lerp");Oe(this,"duration");Oe(this,"easing");Oe(this,"onUpdate")}advance(r){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=r;let t=rv(0,this.currentTime/this.duration,1);e=t>=1;let i=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=Aw(this.value,this.to,this.lerp*60,r),Math.abs(this.to-this.value)<Cw&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(r,e,{lerp:t,duration:i,easing:n,onStart:s,onUpdate:o}){this.from=this.value=r,this.to=e,this.lerp=t,this.duration=i,this.easing=n,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=o}};function Pw(r,e){let t;return function(...i){clearTimeout(t),t=setTimeout(()=>{t=void 0,r.apply(this,i)},e)}}var Iw=class{constructor(r,e,{autoResize:t=!0,debounce:i=250}={}){Oe(this,"wrapper");Oe(this,"content");Oe(this,"width",0);Oe(this,"height",0);Oe(this,"scrollHeight",0);Oe(this,"scrollWidth",0);Oe(this,"debouncedResize");Oe(this,"wrapperResizeObserver");Oe(this,"contentResizeObserver");Oe(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Oe(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Oe(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=e,t&&(this.debouncedResize=Pw(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},sv=class{constructor(){Oe(this,"events",{})}emit(r,...e){let t=this.events[r]||[];for(let i=0,n=t.length;i<n;i++)t[i]?.(...e)}on(r,e){return this.events[r]?this.events[r].push(e):this.events[r]=[e],()=>{this.events[r]=this.events[r]?.filter(t=>e!==t)}}off(r,e){this.events[r]=this.events[r]?.filter(t=>e!==t)}destroy(){this.events={}}},tv=40,Lw=.875,Dw=new Set(["button","checkbox","image","reset","submit"]);function Nw(r,e){return r instanceof HTMLElement?r.matches("button, summary")||r instanceof HTMLInputElement&&Dw.has(r.type)?e===" ":r.isContentEditable||r.matches("input, textarea, select, video, audio, embed, object")||r.localName.includes("-")&&!r.shadowRoot:!1}function Ow({key:r,shiftKey:e},t,i,n){if(e&&r!==" ")return;let s=t*Lw;if(r==="ArrowUp")return{deltaX:0,deltaY:-40};if(r==="ArrowDown")return{deltaX:0,deltaY:tv};if(r==="ArrowLeft")return{deltaX:-40,deltaY:0};if(r==="ArrowRight")return{deltaX:tv,deltaY:0};if(r==="PageUp")return{deltaX:0,deltaY:-s};if(r==="PageDown")return{deltaX:0,deltaY:s};if(r===" ")return{deltaX:0,deltaY:e?-s:s};if(r==="Home")return{deltaX:0,deltaY:-i};if(r==="End")return{deltaX:0,deltaY:n-i}}var Fw=100/6,Us={passive:!1};function iv(r,e){return r===1?Fw:r===2?e:1}var Uw=class{constructor(r,e={wheelMultiplier:1,touchMultiplier:1}){Oe(this,"element");Oe(this,"options");Oe(this,"touchStart",{x:0,y:0});Oe(this,"lastDelta",{x:0,y:0});Oe(this,"window",{width:0,height:0});Oe(this,"emitter",new sv);Oe(this,"onTouchStart",r=>{let{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});Oe(this,"onTouchMove",r=>{let{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r,i=-(e-this.touchStart.x)*this.options.touchMultiplier,n=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:i,y:n},this.emitter.emit("scroll",{deltaX:i,deltaY:n,event:r})});Oe(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});Oe(this,"onWheel",r=>{let{deltaMode:e}=r,{deltaX:t,deltaY:i}=r,n=iv(e,this.window.width),s=iv(e,this.window.height);t*=n,i*=s,t*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:i,event:r})});Oe(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Us),this.element.addEventListener("touchstart",this.onTouchStart,Us),this.element.addEventListener("touchmove",this.onTouchMove,Us),this.element.addEventListener("touchend",this.onTouchEnd,Us)}on(r,e){return this.emitter.on(r,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Us),this.element.removeEventListener("touchstart",this.onTouchStart,Us),this.element.removeEventListener("touchmove",this.onTouchMove,Us),this.element.removeEventListener("touchend",this.onTouchEnd,Us)}},nv=r=>Math.min(1,1.001-2**(-10*r)),ic=new WeakMap,ov=class av{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:i=e,smoothWheel:n=!0,syncTouch:s=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:u=.1,infinite:f=!1,orientation:d="vertical",gestureOrientation:h=d==="horizontal"?"both":"vertical",touchMultiplier:m=1,wheelMultiplier:g=1,autoResize:p=!0,prevent:_,virtualScroll:v,overscroll:T=!0,autoRaf:y=!1,anchors:S=!1,autoToggle:M=!1,allowNestedScroll:x=!1,__experimental__naiveDimensions:b=!1,naiveDimensions:R=b,stopInertiaOnNavigate:A=!1,respectReducedMotion:N=!0,smoothKeyboard:O=!1}={}){Oe(this,"_isScrolling",!1);Oe(this,"_isStopped",!1);Oe(this,"_isLocked",!1);Oe(this,"_isManuallyLocked",!1);Oe(this,"_preventNextNativeScrollEvent",!1);Oe(this,"_resetVelocityTimeout",null);Oe(this,"_rafId",null);Oe(this,"_isDraggingSelection",!1);Oe(this,"_pressedNode",null);Oe(this,"nestedInstances",new Set);Oe(this,"_nestedSweepFrame",0);Oe(this,"_adopter",null);Oe(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Oe(this,"isTouching");Oe(this,"isIos");Oe(this,"time",0);Oe(this,"userData",{});Oe(this,"lastVelocity",0);Oe(this,"velocity",0);Oe(this,"direction",0);Oe(this,"options");Oe(this,"targetScroll");Oe(this,"animatedScroll");Oe(this,"animate",new Rw);Oe(this,"emitter",new sv);Oe(this,"dimensions");Oe(this,"virtualScroll");Oe(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});Oe(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Oe(this,"onTransitionEnd",e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});Oe(this,"onClick",e=>{let t=e.composedPath().flatMap(n=>{if(!(n instanceof HTMLAnchorElement&&n.href))return[];try{return[new URL(n.href)]}catch{return[]}}),i=new URL(window.location.href);if(this.options.anchors){let n=t.find(s=>i.host===s.host&&i.pathname===s.pathname&&s.hash);if(n){let s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=n,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,s);return}}if(this.options.stopInertiaOnNavigate&&t.some(n=>i.host===n.host&&i.pathname!==n.pathname)){this.internalReset();return}});Oe(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});Oe(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});Oe(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});Oe(this,"onKeyDown",e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(Nw(t[0],e.key))return;let i=this._pressedNode?.deref();if(t[0]===document.body&&i?.isConnected){t=[];for(let s=i;s;s=s.parentNode??s.host??null)t.push(s)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let n=Ow(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?ev(this.targetScroll,this.limit):this.targetScroll,this.limit);n&&this.onVirtualScroll({...n,event:e},t)});Oe(this,"onVirtualScroll",(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:i,deltaY:n,event:s}=e;if(this.emitter.emit("virtual-scroll",{deltaX:i,deltaY:n,event:s}),s.ctrlKey||s.lenisStopPropagation)return;let o=s.type.includes("touch"),a=s.type.includes("wheel"),l=s.type==="keydown";if(o&&this.isIos&&(s.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(s)),this._isDraggingSelection)){s.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=s.type==="touchstart"||s.type==="touchmove";let c=i===0&&n===0;if(this.options.syncTouch&&o&&s.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let u=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&i===0,f=this.options.allowNestedScroll==="smooth";if(c||u&&!f)return;let d=Math.abs(i)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&d!==(this.isHorizontal?"horizontal":"vertical"))return;let h=t.slice(0,t.indexOf(this.rootElement)),m=this.options.prevent,g=M=>typeof m=="function"&&m?.(M)||M.hasAttribute?.("data-lenis-prevent")||d==="vertical"&&M.hasAttribute?.("data-lenis-prevent-vertical")||d==="horizontal"&&M.hasAttribute?.("data-lenis-prevent-horizontal")||o&&M.hasAttribute?.("data-lenis-prevent-touch")||a&&M.hasAttribute?.("data-lenis-prevent-wheel")||l&&M.hasAttribute?.("data-lenis-prevent-keyboard"),p=h.find(M=>M instanceof HTMLElement&&(g(M)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(M,{deltaX:i,deltaY:n})));if(p){f&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!h.slice(h.indexOf(p)).some(M=>M instanceof HTMLElement&&g(M))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,e);return}if(u)return;let _=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,v=!_&&s.type==="touchmove"&&!s.cancelable;if(this.isStopped||this.isLocked&&!v){s.cancelable&&s.preventDefault();return}if(!_){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),s.lenisStopPropagation=!0;return}let T=n;this.options.gestureOrientation==="both"?T=Math.abs(n)>Math.abs(i)?n:i:this.options.gestureOrientation==="horizontal"&&(T=i),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?T:n)>0||this.animatedScroll===this.limit&&(this._adopter?T:n)<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();let y=o&&this.options.syncTouch,S=o&&s.type==="touchend";S&&(T=Math.sign(T)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+T,{programmatic:!1,...y?{lerp:S?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Oe(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Oe(this,"raf",e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let i of this.nestedInstances)i.time=t,i.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=jx,window.lenis||(window.lenis={}),window.lenis.version=jx,d==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=nv:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:i,smoothWheel:n,syncTouch:s,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:u,infinite:f,gestureOrientation:h,orientation:d,touchMultiplier:m,wheelMultiplier:g,autoResize:p,prevent:_,virtualScroll:v,overscroll:T,autoRaf:y,anchors:S,autoToggle:M,allowNestedScroll:x,naiveDimensions:R,stopInertiaOnNavigate:A,respectReducedMotion:N,smoothKeyboard:O},this.dimensions=new Iw(e,t,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Uw(i,{touchMultiplier:m,wheelMultiplier:g}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),ic.set(this.rootElement,this)}static get(e){return ic.get(e)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),ic.get(this.rootElement)===this&&ic.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let i=e.targetTouches[0]??e.changedTouches[0];if(!i)return!1;let n=t.getRangeAt(0).getClientRects();if(n.length===0)return!1;let s=n[0],o=n[n.length-1],a=40,l=Math.hypot(i.clientX-s.left,i.clientY-s.top)<=a,c=Math.hypot(i.clientX-o.right,i.clientY-o.bottom)<=a;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:i=!1,lock:n=!1,programmatic:s=!0,lerp:o=s?this.options.lerp:void 0,duration:a=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:c,onComplete:u,force:f=!1,userData:d}={}){if(this.prefersReducedMotion&&(s?i=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!f)return;let h=e,m=t;if(typeof h=="string"&&["top","left","start","#"].includes(h))h=0;else if(typeof h=="string"&&["bottom","right","end"].includes(h))h=this.limit;else{let g=null;if(typeof h=="string"?(g=h.startsWith("#")?document.getElementById(h.slice(1)):document.querySelector(h),g||(h==="#top"?h=0:console.warn("Lenis: Target not found",h))):h instanceof Element&&(g=h),g){if(this.options.wrapper!==window){let S=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?S.left:S.top}let p=g.getBoundingClientRect(),_=getComputedStyle(g),v=this.isHorizontal?Number.parseFloat(_.scrollMarginLeft):Number.parseFloat(_.scrollMarginTop),T=getComputedStyle(this.rootElement),y=this.isHorizontal?Number.parseFloat(T.scrollPaddingLeft):Number.parseFloat(T.scrollPaddingTop);h=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(v)?0:v)-(Number.isNaN(y)?0:y)}}if(typeof h=="number"){if(h+=m,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;let g=h-this.animatedScroll;g>this.limit/2?h-=this.limit:g<-this.limit/2&&(h+=this.limit)}}else h=rv(0,h,this.limit);if(h===this.targetScroll){c?.(this),u?.(this);return}if(this.userData=d??{},i){this.animatedScroll=this.targetScroll=h,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=h),typeof a=="number"&&typeof l!="function"?l=nv:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,h,{duration:a,easing:l,lerp:o,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(g,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=g-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=g,this.setScroll(this.scroll),s&&(this.targetScroll=g),p||this.emit(),p&&(this.internalReset(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(ic.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let i=getComputedStyle(e),n=["auto","overlay","scroll"].includes(i.overflowX)&&e.scrollWidth>e.clientWidth,s=["auto","overlay","scroll"].includes(i.overflowY)&&e.scrollHeight>e.clientHeight,o=n&&!s?"horizontal":"vertical",a=window.lenis?.horizontal,l=new av({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:i}){let n=Date.now();e._lenis||(e._lenis={});let s=e._lenis,o,a,l,c,u,f,d,h,m,g;if(n-(s.time??0)>2e3){s.time=Date.now();let x=window.getComputedStyle(e);if(s.computedStyle=x,o=["auto","overlay","scroll"].includes(x.overflowX),a=["auto","overlay","scroll"].includes(x.overflowY),u=["auto"].includes(x.overscrollBehaviorX),f=["auto"].includes(x.overscrollBehaviorY),s.hasOverflowX=o,s.hasOverflowY=a,!(o||a))return!1;d=e.scrollWidth,h=e.scrollHeight,m=e.clientWidth,g=e.clientHeight,l=d>m,c=h>g,s.isScrollableX=l,s.isScrollableY=c,s.scrollWidth=d,s.scrollHeight=h,s.clientWidth=m,s.clientHeight=g,s.hasOverscrollBehaviorX=u,s.hasOverscrollBehaviorY=f}else l=s.isScrollableX,c=s.isScrollableY,o=s.hasOverflowX,a=s.hasOverflowY,d=s.scrollWidth,h=s.scrollHeight,m=s.clientWidth,g=s.clientHeight,u=s.hasOverscrollBehaviorX,f=s.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let p=Math.abs(t)>=Math.abs(i)?"horizontal":"vertical",_,v,T,y,S,M;if(p==="horizontal")_=Math.round(e.scrollLeft),v=d-m,T=t,y=o,S=l,M=u;else if(p==="vertical")_=Math.round(e.scrollTop),v=h-g,T=i,y=a,S=c,M=f;else return!1;return!M&&(_>=v||_<=0)?!0:(T>0?_<v:_>0)&&y&&S}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?ev(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};var hi={phd:{phrase:"a PhD thesis",set:"#7d1428",light:"#a8203a",cloth:"#6a0f20",thick:.62,headline:"We help you get from a topic to a bound thesis.",coverTitle:"Sleep and semester marks in hostel students",coverLine:["A thesis for the degree of","Doctor of Philosophy"],example:"e.g. Sleep and semester marks",need:"e.g. Chapter 4 statistics, by March"},masters:{phrase:"a Master's thesis",set:"#1d3a7a",light:"#2f58ac",cloth:"#152c62",thick:.42,headline:"We help you get from a blank page to a bound thesis.",coverTitle:"Heat loss through hostel roofs",coverLine:["A dissertation for the","Master\u2019s degree"],example:"e.g. Heat loss through hostel roofs",need:"e.g. Choosing a method, by next week"},research:{phrase:"a research paper",set:"#4a4f55",light:"#6b7178",cloth:"#383d43",thick:.17,headline:"We help you get from raw results to a finished paper.",coverTitle:"Battery ageing in electric rickshaws",coverLine:["A research paper",""],example:"e.g. Battery ageing in electric rickshaws",need:"e.g. Replying to reviewers, by the 15th"},review:{phrase:"a review paper",set:"#0f5a44",light:"#1a7d5f",cloth:"#0b4735",thick:.22,headline:"We help you turn many papers into one clear review.",coverTitle:"Low-cost sensors for water quality",coverLine:["A review paper",""],example:"e.g. Low-cost sensors for water quality",need:"e.g. Search strategy and screening, by May"},website:{phrase:"a website",set:"#2b2630",light:"#4a4252",cloth:"#1b181f",thick:.3,headline:"We help you get from an idea to a working website.",coverTitle:"A site for our department conference",coverLine:["A new website",""],example:"e.g. A site for our department conference",need:"e.g. Five pages, live by February"}};var Hi=(r,e=document)=>e.querySelector(r),am=(r,e=document)=>[...e.querySelectorAll(r)],rm=window.SITE_CONTACT||{},Wi={whatsapp:String(rm.whatsapp||"").replace(/\D/g,""),email:String(rm.email||"").trim(),phone:String(rm.phone||"").trim()},lu=Hi("#form"),hv=Hi("#starter"),uv=Hi("#result"),Ti=lu.elements,fv={work:[],cover:[],sent:[]},nc=(r,e)=>fv[r].forEach(t=>t(e)),cu=(r,e)=>fv[r].push(e),Tr=r=>Ti[r].value.trim(),rr={get work(){return Ti.work.value},get cover(){let r=hi[Ti.work.value];return{title:Tr("topic")||r.coverTitle,name:Tr("name")||"Your name",line:r.coverLine}}};function rc(r,e=!1){let t=hi[r],i=r==="website";Ti.work.value=r,hv.elements.start.value=r,document.documentElement.dataset.work=r,Hi('meta[name="theme-color"]').content=t.set,Ti.topic.placeholder=t.example,Ti.need.placeholder=t.need,Hi("#start-topic").placeholder=t.example,Hi("#topic-label").textContent=i?"What the website is for":"Topic or working title",Hi("#start-label").textContent=i?"Say what it is for and it goes on the cover":"Type your topic and it goes on the cover",Hi("#org-label").textContent=i?"Organisation (optional)":"University (optional)",am(".poster").forEach(n=>{n.src=`assets/volume/${n.classList.contains("poster-open")?"open":"closed"}-${r}.webp`}),e?Hi("#headline").textContent=t.headline:nc("work",r)}lu.addEventListener("change",r=>r.target.name==="work"&&rc(r.target.value));hv.addEventListener("change",r=>r.target.name==="start"&&rc(r.target.value));Hi("#start-topic").addEventListener("input",r=>{Ti.topic.value=r.target.value,nc("cover","topic")});Ti.topic.addEventListener("input",()=>{Hi("#start-topic").value=Ti.topic.value.slice(0,120),nc("cover","topic")});Ti.name.addEventListener("input",()=>nc("cover","name"));function om(r){let e=Tr(r)!=="";return Hi(`#${r}-error`).hidden=e,e?Ti[r].removeAttribute("aria-invalid"):Ti[r].setAttribute("aria-invalid","true"),e}["topic","name"].forEach(r=>Ti[r].addEventListener("input",()=>Ti[r].hasAttribute("aria-invalid")&&om(r)));function Bw(){let r=Tr("work")==="website",e=[`Hello, I would like help with ${hi[Ti.work.value].phrase}.`,"",(r?"Purpose: ":"Topic: ")+Tr("topic"),"Name: "+Tr("name")];return Tr("org")&&e.push((r?"Organisation: ":"University: ")+Tr("org")),Tr("need")&&e.push("What I need: "+Tr("need")),e.join(`
`)}function sm(r,e){let t=document.createElement("p"),i=document.createElement("button");t.textContent=r,i.type="button",i.textContent="Copy the message",i.addEventListener("click",()=>navigator.clipboard.writeText(e).then(()=>{i.textContent="Message copied"},()=>{i.textContent="Copying is blocked in this browser"})),uv.replaceChildren(t,i)}function lv(r,e){let t=document.createElement("a");t.href=r,e&&(t.target="_blank",t.rel="noopener"),t.click()}lu.addEventListener("submit",r=>{r.preventDefault();let e=om("topic"),t=om("name");if(!e||!t){uv.replaceChildren(),Ti[e?"name":"topic"].focus();return}let i=Bw(),n=r.submitter&&r.submitter.dataset.channel||(Wi.whatsapp?"whatsapp":"email");if(!Wi[n]){sm(`This site has no ${n==="email"?"email address":"WhatsApp number"} yet. The owner can add one in config.js.`,i);return}if(n==="whatsapp")lv(`https://wa.me/${Wi.whatsapp}?text=${encodeURIComponent(i)}`,!0),sm("WhatsApp should now be open with your message. Press send there to reach us.",i);else{let s=`Enquiry about ${hi[Ti.work.value].phrase}`;lv(`mailto:${Wi.email}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(i.replace(/\n/g,`\r
`))}`,!1),sm(`Your email app should now be open with your message. Press send there to reach us at ${Wi.email}.`,i)}nc("sent")});(Wi.whatsapp||Wi.email)&&am("[data-channel]",lu).forEach(r=>{r.hidden=!Wi[r.dataset.channel]});function lm(r,e){am(".contacts").forEach(t=>{let i=document.createElement("li"),n=document.createElement("a");n.href=e,n.textContent=r,i.append(n),t.append(i)})}Wi.whatsapp&&lm("WhatsApp us","https://wa.me/"+Wi.whatsapp);Wi.phone&&lm(Wi.phone,"tel:"+Wi.phone.replace(/[^\d+]/g,""));Wi.email&&lm(Wi.email,"mailto:"+Wi.email);(window.SITE_REVIEWS||[]).forEach(r=>{if(!r.quote||!r.who)return;let e=document.createElement("li"),t=document.createElement("blockquote"),i=document.createElement("p");t.textContent=`\u201C${r.quote}\u201D`;let n=r.who.lastIndexOf(", ");if(i.textContent=n>0?r.who.slice(0,n):r.who,n>0){let s=document.createElement("span");s.textContent=r.who.slice(n+2),i.append(s)}e.append(t,i),Hi("#reviews ul").append(e),Hi("#reviews").hidden=!1});for(let[r,e]of[["people",window.SITE_PEOPLE],["work",window.SITE_WORK]])(e||[]).forEach(t=>{if(!t.title)return;let i=document.createElement("li"),n=document.createElement("h3"),s=document.createElement("p");if(/^https?:\/\//.test(t.link||"")){let o=document.createElement("a");o.href=t.link,o.textContent=t.title,n.append(o)}else n.textContent=t.title;s.textContent=t.detail||"",i.append(n,s),Hi(`#${r} ul`).append(i),Hi(`#${r}`).hidden=!1});var cv=new URLSearchParams(window.location.search).get("for");rc(Object.hasOwn(hi,cv)?cv:Ti.work.value,!0);var zv=0,Bm=1,Vv=2;var Ic=1,Gv=2,Zs=3,Dr=0,Li=1,Nn=2,Bo=0,Ya=1,km=2,zm=3,Vm=4,Hv=5;var ko=100,Wv=101,Xv=102,Yv=103,qv=104,Zv=200,$v=201,Jv=202,Kv=203,Gm=204,Hm=205,Qv=206,jv=207,ey=208,ty=209,iy=210,ny=211,ry=212,sy=213,oy=214,Uu=0,Bu=1,ku=2,Oa=3,zu=4,Vu=5,Gu=6,Hu=7,Wm=0,ay=1,ly=2,Nr=0,Xm=1,Ym=2,qm=3,Zm=4,$m=5,Jm=6,Lc=7;var Km=300,hs=301,$s=302,Dc=303,Nc=304,Gs=1e3,Cr=1001,Wu=1002,$t=1003,pf=1004;var Qm=1005;var Ii=1006,cy=1007;var fr=1008;var xn=1009,jm=1010,eg=1011,qa=1012,mf=1013,dr=1014,Jn=1015,pr=1016,gf=1017,_f=1018,zo=1020,tg=35902,ig=35899,ng=1021,rg=1022,On=1023,Rr=1026,Or=1027,sg=1028,xf=1029,Js=1030,vf=1031;var yf=1033,Oc=33776,Fc=33777,Uc=33778,Bc=33779,Sf=35840,Mf=35841,bf=35842,wf=35843,Tf=36196,Ef=37492,Af=37496,Cf=37488,Rf=37489,kc=37490,Pf=37491,If=37808,Lf=37809,Df=37810,Nf=37811,Of=37812,Ff=37813,Uf=37814,Bf=37815,kf=37816,zf=37817,Vf=37818,Gf=37819,Hf=37820,Wf=37821,Xf=36492,Yf=36494,qf=36495,Zf=36283,$f=36284,zc=36285,Jf=36286;var uc=2300,Xu=2301,Ou=2302,Im=2303,Lm=2400,Dm=2401,Nm=2402;var hy=3200;var Kf=0,uy=1,mr="",qi="srgb",fc="srgb-linear",dc="linear",Lt="srgb";var Fu=7680;var fy=519,dy=512,py=513,my=514,og=515,gy=516,_y=517,ag=518,lg=519,xy=35044;var cg="300 es",Yn=2e3,Fa=2001;function kw(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}var zw={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zw.Float16Array=Float16Array);function Vw(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function pc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function vy(){let r=pc("canvas");return r.style.display="block",r}var dv={},Ua=null;function hg(...r){let e="THREE."+r.shift();Ua?Ua("log",e,...r):console.log(e,...r)}function yy(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ke(...r){r=yy(r);let e="THREE."+r.shift();if(Ua)Ua("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Je(...r){r=yy(r);let e="THREE."+r.shift();if(Ua)Ua("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function qn(...r){let e=r.join(" ");e in dv||(dv[e]=!0,Ke(...r))}function Sy(r,e,t){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var My={[Uu]:Uu,[ku]:Gu,[zu]:zu,[Oa]:Vu,[Bu]:Bu,[Gu]:ku,[Hu]:Hu,[Vu]:Oa},Pr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,e);e.target=null}}},Xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pv=1234567,cc=Math.PI/180,Ba=180/Math.PI;function Za(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xi[r&255]+Xi[r>>8&255]+Xi[r>>16&255]+Xi[r>>24&255]+"-"+Xi[e&255]+Xi[e>>8&255]+"-"+Xi[e>>16&15|64]+Xi[e>>24&255]+"-"+Xi[t&63|128]+Xi[t>>8&255]+"-"+Xi[t>>16&255]+Xi[t>>24&255]+Xi[i&255]+Xi[i>>8&255]+Xi[i>>16&255]+Xi[i>>24&255]).toLowerCase()}function gt(r,e,t){return Math.max(e,Math.min(t,r))}function ug(r,e){return(r%e+e)%e}function Gw(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)}function Hw(r,e,t){return r!==e?(t-r)/(e-r):0}function hc(r,e,t){return(1-t)*r+t*e}function Ww(r,e,t,i){return hc(r,e,1-Math.exp(-t*i))}function Xw(r,e=1){return e-Math.abs(ug(r,e*2)-e)}function Yw(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function qw(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Zw(r,e){return r+Math.floor(Math.random()*(e-r+1))}function $w(r,e){return r+Math.random()*(e-r)}function Jw(r){return r*(.5-Math.random())}function Kw(r){r!==void 0&&(pv=r);let e=pv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qw(r){return r*cc}function jw(r){return r*Ba}function e1(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function t1(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function Vc(r){return Math.pow(2,Math.floor(Math.log2(r)))}function i1(r,e,t,i,n){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),h=s((i-e)/2),m=o((i-e)/2);switch(n){case"XYX":r.set(a*u,l*f,l*d,a*c);break;case"YZY":r.set(l*d,a*u,l*f,a*c);break;case"ZXZ":r.set(l*f,l*d,a*u,a*c);break;case"XZX":r.set(a*u,l*m,l*h,a*c);break;case"YXY":r.set(l*h,a*u,l*m,a*c);break;case"ZYZ":r.set(l*m,l*h,a*u,a*c);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function fg(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function by(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=fg(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function wy(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=fg(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var Zi={DEG2RAD:cc,RAD2DEG:Ba,generateUUID:Za,clamp:gt,euclideanModulo:ug,mapLinear:Gw,inverseLerp:Hw,lerp:hc,damp:Ww,pingpong:Xw,smoothstep:Yw,smootherstep:qw,randInt:Zw,randFloat:$w,randFloatSpread:Jw,seededRandom:Kw,degToRad:Qw,radToDeg:jw,isPowerOfTwo:e1,ceilPowerOfTwo:t1,floorPowerOfTwo:Vc,setQuaternionFromProperEuler:i1,normalize:wy,denormalize:by},_g=class _g{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*n+e.x,this.y=s*n+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_g.prototype.isVector2=!0;var pt=_g,Ir=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,o,a){let l=i[n+0],c=i[n+1],u=i[n+2],f=i[n+3],d=s[o+0],h=s[o+1],m=s[o+2],g=s[o+3];if(f!==g||l!==d||c!==h||u!==m){let p=l*d+c*h+u*m+f*g;p<0&&(d=-d,h=-h,m=-m,g=-g,p=-p);let _=1-a;if(p<.9995){let v=Math.acos(p),T=Math.sin(v);_=Math.sin(_*v)/T,a=Math.sin(a*v)/T,l=l*_+d*a,c=c*_+h*a,u=u*_+m*a,f=f*_+g*a}else{l=l*_+d*a,c=c*_+h*a,u=u*_+m*a,f=f*_+g*a;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,n,s,o){let a=i[n],l=i[n+1],c=i[n+2],u=i[n+3],f=s[o],d=s[o+1],h=s[o+2],m=s[o+3];return e[t]=a*m+u*f+l*h-c*d,e[t+1]=l*m+u*d+c*f-a*h,e[t+2]=c*m+u*h+a*d-l*f,e[t+3]=u*m-a*f-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(n/2),f=a(s/2),d=l(i/2),h=l(n/2),m=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f-d*h*m;break;case"YXZ":this._x=d*u*f+c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f+d*h*m;break;case"ZXY":this._x=d*u*f-c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f-d*h*m;break;case"ZYX":this._x=d*u*f-c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f+d*h*m;break;case"YZX":this._x=d*u*f+c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f-d*h*m;break;case"XZY":this._x=d*u*f-c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f+d*h*m;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=i+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-n)*h}else if(i>a&&i>f){let h=2*Math.sqrt(1+i-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(n+o)/h,this._z=(s+c)/h}else if(a>f){let h=2*Math.sqrt(1+a-i-f);this._w=(s-c)/h,this._x=(n+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-i-a);this._w=(o-n)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+n*c-s*l,this._y=n*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-n*a,this._w=o*u-i*a-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,n=-n,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xg=class xg{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mv.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*n-a*i),u=2*(a*t-s*n),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=n+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=n*l-s*a,this.y=s*o-i*l,this.z=i*a-n*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return cm.copy(this).projectOnVector(e),this.sub(cm)}reflect(e){return this.sub(cm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xg.prototype.isVector3=!0;var ne=xg,cm=new ne,mv=new Ir,vg=class vg{constructor(e,t,i,n,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,o,a,l,c)}set(e,t,i,n,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=n,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],h=i[5],m=i[8],g=n[0],p=n[3],_=n[6],v=n[1],T=n[4],y=n[7],S=n[2],M=n[5],x=n[8];return s[0]=o*g+a*v+l*S,s[3]=o*p+a*T+l*M,s[6]=o*_+a*y+l*x,s[1]=c*g+u*v+f*S,s[4]=c*p+u*T+f*M,s[7]=c*_+u*y+f*x,s[2]=d*g+h*v+m*S,s[5]=d*p+h*T+m*M,s[8]=d*_+h*y+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+n*s*c-n*o*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,h=c*s-o*l,m=t*f+i*d+n*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=f*g,e[1]=(n*c-u*i)*g,e[2]=(a*i-n*o)*g,e[3]=d*g,e[4]=(u*t-n*l)*g,e[5]=(n*s-a*t)*g,e[6]=h*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-n*c,n*l,-n*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hm.makeScale(e,t)),this}rotate(e){return qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hm.makeRotation(-e)),this}translate(e,t){return qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hm.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};vg.prototype.isMatrix3=!0;var nt=vg,hm=new nt,gv=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_v=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function n1(){let r={enabled:!0,workingColorSpace:fc,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Lt&&(n.r=ss(n.r),n.g=ss(n.g),n.b=ss(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Lt&&(n.r=Na(n.r),n.g=Na(n.g),n.b=Na(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===mr?dc:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[fc]:{primaries:e,whitePoint:i,transfer:dc,toXYZ:gv,fromXYZ:_v,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qi},outputColorSpaceConfig:{drawingBufferColorSpace:qi}},[qi]:{primaries:e,whitePoint:i,transfer:Lt,toXYZ:gv,fromXYZ:_v,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qi}}}),r}var St=n1();function ss(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Na(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Sa,Yu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Sa===void 0&&(Sa=pc("canvas")),Sa.width=e.width,Sa.height=e.height;let n=Sa.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Sa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pc("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=ss(s[o]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ss(t[i]/255)*255):t[i]=ss(t[i]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},r1=0,ka=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=Za(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(um(n[o].image)):s.push(um(n[o]))}else s=um(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function um(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Yu.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var s1=0,fm=new ne,cn=class r extends Pr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=Cr,n=Cr,s=Ii,o=fr,a=On,l=xn,c=r.DEFAULT_ANISOTROPY,u=mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=Za(),this.name="",this.source=new ka(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fm).x}get height(){return this.source.getSize(fm).y}get depth(){return this.source.getSize(fm).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Km)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gs:e.x=e.x-Math.floor(e.x);break;case Cr:e.x=e.x<0?0:1;break;case Wu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gs:e.y=e.y-Math.floor(e.y);break;case Cr:e.y=e.y<0?0:1;break;case Wu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Km;cn.DEFAULT_ANISOTROPY=1;var yg=class yg{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*n+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=gt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],m=l[9],g=l[2],p=l[6],_=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+g)<.1&&Math.abs(m+p)<.1&&Math.abs(c+h+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,y=(h+1)/2,S=(_+1)/2,M=(u+d)/4,x=(f+g)/4,b=(m+p)/4;return T>y&&T>S?T<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(T),n=M/i,s=x/i):y>S?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=M/n,s=b/n):S<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(S),i=x/s,n=b/s),this.set(i,n,s,t),this}let v=Math.sqrt((p-m)*(p-m)+(f-g)*(f-g)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(f-g)/v,this.z=(d-u)/v,this.w=Math.acos((c+h+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yg.prototype.isVector4=!0;var Ot=yg,qu=class extends Pr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new cn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ii,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=e,n.image.height=t,n.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ka(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends qu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},mc=class extends cn{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=$t,this.minFilter=$t,this.wrapR=Cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zu=class extends cn{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=$t,this.minFilter=$t,this.wrapR=Cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var df=class df{constructor(e,t,i,n,s,o,a,l,c,u,f,d,h,m,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,o,a,l,c,u,f,d,h,m,g,p)}set(e,t,i,n,s,o,a,l,c,u,f,d,h,m,g,p){let _=this.elements;return _[0]=e,_[4]=t,_[8]=i,_[12]=n,_[1]=s,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=u,_[10]=f,_[14]=d,_[3]=h,_[7]=m,_[11]=g,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new df().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/Ma.setFromMatrixColumn(e,0).length(),s=1/Ma.setFromMatrixColumn(e,1).length(),o=1/Ma.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*u,h=o*f,m=a*u,g=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+m*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=m+h*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,h=l*f,m=c*u,g=c*f;t[0]=d+g*a,t[4]=m*a-h,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=h*a-m,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,h=l*f,m=c*u,g=c*f;t[0]=d-g*a,t[4]=-o*f,t[8]=m+h*a,t[1]=h+m*a,t[5]=o*u,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,h=o*f,m=a*u,g=a*f;t[0]=l*u,t[4]=m*c-h,t[8]=d*c+g,t[1]=l*f,t[5]=g*c+d,t[9]=h*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,h=o*c,m=a*l,g=a*c;t[0]=l*u,t[4]=g-d*f,t[8]=m*f+h,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*f+m,t[10]=d-g*f}else if(e.order==="XZY"){let d=o*l,h=o*c,m=a*l,g=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+g,t[5]=o*u,t[9]=h*f-m,t[2]=m*f-h,t[6]=a*u,t[10]=g*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(o1,e,a1)}lookAt(e,t,i){let n=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Bs.crossVectors(i,Pn),Bs.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Bs.crossVectors(i,Pn)),Bs.normalize(),hu.crossVectors(Pn,Bs),n[0]=Bs.x,n[4]=hu.x,n[8]=Pn.x,n[1]=Bs.y,n[5]=hu.y,n[9]=Pn.y,n[2]=Bs.z,n[6]=hu.z,n[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],h=i[13],m=i[2],g=i[6],p=i[10],_=i[14],v=i[3],T=i[7],y=i[11],S=i[15],M=n[0],x=n[4],b=n[8],R=n[12],A=n[1],N=n[5],O=n[9],L=n[13],B=n[2],G=n[6],Y=n[10],U=n[14],j=n[3],J=n[7],P=n[11],se=n[15];return s[0]=o*M+a*A+l*B+c*j,s[4]=o*x+a*N+l*G+c*J,s[8]=o*b+a*O+l*Y+c*P,s[12]=o*R+a*L+l*U+c*se,s[1]=u*M+f*A+d*B+h*j,s[5]=u*x+f*N+d*G+h*J,s[9]=u*b+f*O+d*Y+h*P,s[13]=u*R+f*L+d*U+h*se,s[2]=m*M+g*A+p*B+_*j,s[6]=m*x+g*N+p*G+_*J,s[10]=m*b+g*O+p*Y+_*P,s[14]=m*R+g*L+p*U+_*se,s[3]=v*M+T*A+y*B+S*j,s[7]=v*x+T*N+y*G+S*J,s[11]=v*b+T*O+y*Y+S*P,s[15]=v*R+T*L+y*U+S*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],h=e[14],m=e[3],g=e[7],p=e[11],_=e[15],v=l*h-c*d,T=a*h-c*f,y=a*d-l*f,S=o*h-c*u,M=o*d-l*u,x=o*f-a*u;return t*(g*v-p*T+_*y)-i*(m*v-p*S+_*M)+n*(m*T-g*S+_*x)-s*(m*y-g*M+p*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+n*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],m=e[12],g=e[13],p=e[14],_=e[15],v=t*a-i*o,T=t*l-n*o,y=t*c-s*o,S=i*l-n*a,M=i*c-s*a,x=n*c-s*l,b=u*g-f*m,R=u*p-d*m,A=u*_-h*m,N=f*p-d*g,O=f*_-h*g,L=d*_-h*p,B=v*L-T*O+y*N+S*A-M*R+x*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/B;return e[0]=(a*L-l*O+c*N)*G,e[1]=(n*O-i*L-s*N)*G,e[2]=(g*x-p*M+_*S)*G,e[3]=(d*M-f*x-h*S)*G,e[4]=(l*A-o*L-c*R)*G,e[5]=(t*L-n*A+s*R)*G,e[6]=(p*y-m*x-_*T)*G,e[7]=(u*x-d*y+h*T)*G,e[8]=(o*O-a*A+c*b)*G,e[9]=(i*A-t*O-s*b)*G,e[10]=(m*M-g*y+_*v)*G,e[11]=(f*y-u*M-h*v)*G,e[12]=(a*R-o*N-l*b)*G,e[13]=(t*N-i*R+n*b)*G,e[14]=(g*T-m*S-p*v)*G,e[15]=(u*S-f*T+d*v)*G,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,u*a+i,u*l-n*o,0,c*l-n*a,u*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,o){return this.set(1,i,s,0,e,1,o,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,h=s*u,m=s*f,g=o*u,p=o*f,_=a*f,v=l*c,T=l*u,y=l*f,S=i.x,M=i.y,x=i.z;return n[0]=(1-(g+_))*S,n[1]=(h+y)*S,n[2]=(m-T)*S,n[3]=0,n[4]=(h-y)*M,n[5]=(1-(d+_))*M,n[6]=(p+v)*M,n[7]=0,n[8]=(m+T)*x,n[9]=(p-v)*x,n[10]=(1-(d+g))*x,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Ma.set(n[0],n[1],n[2]).length(),a=Ma.set(n[4],n[5],n[6]).length(),l=Ma.set(n[8],n[9],n[10]).length();s<0&&(o=-o),sr.copy(this);let c=1/o,u=1/a,f=1/l;return sr.elements[0]*=c,sr.elements[1]*=c,sr.elements[2]*=c,sr.elements[4]*=u,sr.elements[5]*=u,sr.elements[6]*=u,sr.elements[8]*=f,sr.elements[9]*=f,sr.elements[10]*=f,t.setFromRotationMatrix(sr),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,n,s,o,a=Yn,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(i-n),d=(t+e)/(t-e),h=(i+n)/(i-n),m,g;if(l)m=s/(o-s),g=o*s/(o-s);else if(a===Yn)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Fa)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,s,o,a=Yn,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-n),d=-(t+e)/(t-e),h=-(i+n)/(i-n),m,g;if(l)m=1/(o-s),g=o/(o-s);else if(a===Yn)m=-2/(o-s),g=-(o+s)/(o-s);else if(a===Fa)m=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};df.prototype.isMatrix4=!0;var Wt=df,Ma=new ne,sr=new Wt,o1=new ne(0,0,0),a1=new ne(1,1,1),Bs=new ne,hu=new ne,Pn=new ne,xv=new Wt,vv=new Ir,os=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],o=n[4],a=n[8],l=n[1],c=n[5],u=n[9],f=n[2],d=n[6],h=n[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-gt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xv,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vv.setFromEuler(this),this.setFromQuaternion(vv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};os.DEFAULT_ORDER="XYZ";var gc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},l1=0,yv=new ne,ba=new Ir,es=new Wt,uu=new ne,sc=new ne,c1=new ne,h1=new Ir,Sv=new ne(1,0,0),Mv=new ne(0,1,0),bv=new ne(0,0,1),wv={type:"added"},u1={type:"removed"},wa={type:"childadded",child:null},dm={type:"childremoved",child:null},pm=!0,mm=!0,_n=class r extends Pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=Za(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new ne,t=new os,i=new Ir,n=new ne(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Wt},normalMatrix:{value:new nt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=pm,this.matrixWorldAutoUpdate=mm,this.matrixWorldNeedsUpdate=!1,this.layers=new gc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ba.setFromAxisAngle(e,t),this.quaternion.multiply(ba),this}rotateOnWorldAxis(e,t){return ba.setFromAxisAngle(e,t),this.quaternion.premultiply(ba),this}rotateX(e){return this.rotateOnAxis(Sv,e)}rotateY(e){return this.rotateOnAxis(Mv,e)}rotateZ(e){return this.rotateOnAxis(bv,e)}translateOnAxis(e,t){return yv.copy(e).applyQuaternion(this.quaternion),this.position.add(yv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sv,e)}translateY(e){return this.translateOnAxis(Mv,e)}translateZ(e){return this.translateOnAxis(bv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?uu.copy(e):uu.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),sc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(sc,uu,this.up):es.lookAt(uu,sc,this.up),this.quaternion.setFromRotationMatrix(es),n&&(es.extractRotation(n.matrixWorld),ba.setFromRotationMatrix(es),this.quaternion.premultiply(ba.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wv),wa.child=e,this.dispatchEvent(wa),wa.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(u1),dm.child=e,this.dispatchEvent(dm),dm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),es.multiply(e.parent.matrixWorld)),e.applyMatrix4(es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wv),wa.child=e,this.dispatchEvent(wa),wa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sc,e,c1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sc,h1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*n,s[13]+=i-s[1]*t-s[5]*i-s[9]*n,s[14]+=n-s[2]*t-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));n.material=a}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),h=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=n,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pm}static set DEFAULT_MATRIX_AUTO_UPDATE(e){qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pm=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mm}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mm=e}};_n.DEFAULT_UP=new ne(0,1,0);var Zn=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},f1={type:"move"},za=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,i),_=this._getHandJoint(c,g);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,m=.005;c.inputState.pinching&&d>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(f1)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Zn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ty={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},or={h:0,s:0,l:0},Io={h:0,s:0,l:0};function gm(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var $e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=St.workingColorSpace){return this.r=e,this.g=t,this.b=i,St.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=St.workingColorSpace){if(e=ug(e,1),t=gt(t,0,1),i=gt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=gm(o,s,e+1/3),this.g=gm(o,s,e),this.b=gm(o,s,e-1/3)}return St.colorSpaceToWorking(this,n),this}setStyle(e,t=qi){function i(s){s!==void 0&&parseFloat(s)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qi){let i=Ty[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=Na(e.r),this.g=Na(e.g),this.b=Na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qi){return St.workingToColorSpace(Yi.copy(this),e),Math.round(gt(Yi.r*255,0,255))*65536+Math.round(gt(Yi.g*255,0,255))*256+Math.round(gt(Yi.b*255,0,255))}getHexString(e=qi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Yi.copy(this),t);let i=Yi.r,n=Yi.g,s=Yi.b,o=Math.max(i,n,s),a=Math.min(i,n,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(n-s)/f+(n<s?6:0);break;case n:l=(s-i)/f+2;break;case s:l=(i-n)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Yi.copy(this),t),e.r=Yi.r,e.g=Yi.g,e.b=Yi.b,e}getStyle(e=qi){St.workingToColorSpace(Yi.copy(this),e);let t=Yi.r,i=Yi.g,n=Yi.b;return e!==qi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(or),this.setHSL(or.h+e,or.s+t,or.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(or),e.getHSL(Io),or.s===0&&(or.h=Io.h),Io.s===0&&(Io.h=or.h);let i=hc(or.h,Io.h,t),n=hc(or.s,Io.s,t),s=hc(or.l,Io.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yi=new $e;$e.NAMES=Ty;var Va=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new os,this.environmentIntensity=1,this.environmentRotation=new os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ar=new ne,ts=new ne,_m=new ne,is=new ne,Ta=new ne,Ea=new ne,Tv=new ne,xm=new ne,vm=new ne,ym=new ne,Sm=new Ot,Mm=new Ot,bm=new Ot,_c=class r{constructor(e=new ne,t=new ne,i=new ne){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),ar.subVectors(e,t),n.cross(ar);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){ar.subVectors(n,t),ts.subVectors(i,t),_m.subVectors(e,t);let o=ar.dot(ar),a=ar.dot(ts),l=ar.dot(_m),c=ts.dot(ts),u=ts.dot(_m),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,h=(c*l-a*u)*d,m=(o*u-a*l)*d;return s.set(1-h-m,m,h)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(e,t,i,n,s,o,a,l){return this.getBarycoord(e,t,i,n,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,is.x),l.addScaledVector(o,is.y),l.addScaledVector(a,is.z),l)}static getInterpolatedAttribute(e,t,i,n,s,o){return Sm.setScalar(0),Mm.setScalar(0),bm.setScalar(0),Sm.fromBufferAttribute(e,t),Mm.fromBufferAttribute(e,i),bm.fromBufferAttribute(e,n),o.setScalar(0),o.addScaledVector(Sm,s.x),o.addScaledVector(Mm,s.y),o.addScaledVector(bm,s.z),o}static isFrontFacing(e,t,i,n){return ar.subVectors(i,t),ts.subVectors(e,t),ar.cross(ts).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ar.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),ar.cross(ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,o,a;Ta.subVectors(n,i),Ea.subVectors(s,i),xm.subVectors(e,i);let l=Ta.dot(xm),c=Ea.dot(xm);if(l<=0&&c<=0)return t.copy(i);vm.subVectors(e,n);let u=Ta.dot(vm),f=Ea.dot(vm);if(u>=0&&f<=u)return t.copy(n);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Ta,o);ym.subVectors(e,s);let h=Ta.dot(ym),m=Ea.dot(ym);if(m>=0&&h<=m)return t.copy(s);let g=h*c-l*m;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Ea,a);let p=u*m-h*f;if(p<=0&&f-u>=0&&h-m>=0)return Tv.subVectors(s,n),a=(f-u)/(f-u+(h-m)),t.copy(n).addScaledVector(Tv,a);let _=1/(p+g+d);return o=g*_,a=d*_,t.copy(i).addScaledVector(Ta,o).addScaledVector(Ea,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hs=class{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(lr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(lr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=lr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,lr):lr.fromBufferAttribute(s,o),lr.applyMatrix4(e.matrixWorld),this.expandByPoint(lr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fu.copy(i.boundingBox)),fu.applyMatrix4(e.matrixWorld),this.union(fu)}let n=e.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,lr),lr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(oc),du.subVectors(this.max,oc),Aa.subVectors(e.a,oc),Ca.subVectors(e.b,oc),Ra.subVectors(e.c,oc),!wm(d1,Aa,Ca,Ra,du)))return!1;ks.subVectors(Ca,Aa),zs.subVectors(Ra,Ca),Lo.subVectors(Aa,Ra);let t=[0,-ks.z,ks.y,0,-zs.z,zs.y,0,-Lo.z,Lo.y,ks.z,0,-ks.x,zs.z,0,-zs.x,Lo.z,0,-Lo.x,-ks.y,ks.x,0,-zs.y,zs.x,0,-Lo.y,Lo.x,0];return wm(t,Aa,Ca,Ra,du)?(pu.crossVectors(ks,zs),t=[pu.x,pu.y,pu.z],wm(t,Aa,Ca,Ra,du)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,lr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(lr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ns=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],lr=new ne,fu=new Hs,Aa=new ne,Ca=new ne,Ra=new ne,ks=new ne,zs=new ne,Lo=new ne,oc=new ne,du=new ne,pu=new ne,Do=new ne,d1=[1,0,0,0,1,0,0,0,1];function wm(r,e,t,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){Do.fromArray(r,s);let a=n.x*Math.abs(Do.x)+n.y*Math.abs(Do.y)+n.z*Math.abs(Do.z),l=e.dot(Do),c=t.dot(Do),u=i.dot(Do);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ui=new ne,mu=new pt,p1=0,ln=class extends Pr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=xy,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=e!==void 0?fg(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)mu.fromBufferAttribute(this,t),mu.applyMatrix3(e),this.setXY(t,mu.x,mu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ui.fromBufferAttribute(this,t),ui.applyMatrix3(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ui.fromBufferAttribute(this,t),ui.applyMatrix4(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ui.fromBufferAttribute(this,t),ui.applyNormalMatrix(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ui.fromBufferAttribute(this,t),ui.transformDirection(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):by(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wy(e,this.array)}};var xc=class extends ln{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var vc=class extends ln{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var $n=class extends ln{constructor(e,t,i){super(new Float32Array(e),t,i)}},m1=new Hs,ac=new ne,Tm=new ne,Ga=class{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):m1.setFromPoints(e).getCenter(i);let n=0;for(let s=0,o=e.length;s<o;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ac.subVectors(e,this.center);let t=ac.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(ac,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ac.copy(e.center).add(Tm)),this.expandByPoint(ac.copy(e.center).sub(Tm))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},g1=0,Xn=new Wt,Em=new _n,Pa=new ne,In=new Hs,lc=new Hs,Er=new ne,gu=new ne,_u=new ne,hr=class r extends Pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=Za(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kw(e)?vc:xc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new nt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,i){return Xn.makeTranslation(e,t,i),this.applyMatrix4(Xn),this}scale(e,t,i){return Xn.makeScale(e,t,i),this.applyMatrix4(Xn),this}lookAt(e){return Em.lookAt(e),Em.updateMatrix(),this.applyMatrix4(Em.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pa).negate(),this.translate(Pa.x,Pa.y,Pa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let o=e[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $n(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];In.setFromBufferAttribute(s),this.morphTargetsRelative?(gu.addVectors(this.boundingBox.min,In.min),_u.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(gu),this.boundingBox.expandByPoint(_u)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ga);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){let i=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];lc.setFromBufferAttribute(a),this.morphTargetsRelative?(gu.addVectors(In.min,lc.min),_u.addVectors(In.max,lc.max),In.expandByPoint(gu),In.expandByPoint(_u)):(In.expandByPoint(lc.min),In.expandByPoint(lc.max))}In.getCenter(i);let n=0;for(let s=0,o=e.count;s<o;s++)Er.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Er));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Er.fromBufferAttribute(a,c),l&&(Pa.fromBufferAttribute(e,c),Er.add(Pa)),n=Math.max(n,i.distanceToSquared(Er))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ln(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new ne,l[R]=new ne;let u=new ne,f=new ne,d=new ne,h=new pt,m=new pt,g=new pt,p=new ne,_=new ne;function v(R,A,N){c[R]=c[A]=c[N]=1,u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,A),d.fromBufferAttribute(i,N),h.fromBufferAttribute(s,R),m.fromBufferAttribute(s,A),g.fromBufferAttribute(s,N),f.sub(u),d.sub(u),m.sub(h),g.sub(h);let O=1/(m.x*g.y-g.x*m.y);isFinite(O)&&(p.copy(f).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(O),_.copy(d).multiplyScalar(m.x).addScaledVector(f,-g.x).multiplyScalar(O),a[R].add(p),a[A].add(p),a[N].add(p),l[R].add(_),l[A].add(_),l[N].add(_))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let R=0,A=T.length;R<A;++R){let N=T[R],O=N.start,L=N.count;for(let B=O,G=Math.min(e.count,O+L);B<G;B+=3)v(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let y=new ne,S=new ne,M=new ne,x=new ne;function b(R){M.fromBufferAttribute(n,R),x.copy(M);let A=a[R];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),S.crossVectors(x,A);let O=S.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,O)}for(let R=0,A=i.count;R<A;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let n=new ne,s=new ne,o=new ne,a=new ne,l=new ne,c=new ne,u=new ne,f=new ne;if(e)for(let d=0,h=e.count;d<h;d+=3){let m=e.getX(d+0),g=e.getX(d+1),p=e.getX(d+2);n.fromBufferAttribute(t,m),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),u.subVectors(o,s),f.subVectors(n,s),u.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)n.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(n,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Er.fromBufferAttribute(e,t),Er.normalize(),e.setXYZ(t,Er.x,Er.y,Er.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),h=0,m=0;for(let g=0,p=l.length;g<p;g++){a.isInterleavedBufferAttribute?h=l[g]*a.data.stride+a.offset:h=l[g]*u;for(let _=0;_<u;_++)d[m++]=c[h++]}return new ln(d,u,f)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],h=e(d,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(n[l]=u,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let u=n[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Am=new ne,_1=new ne,x1=new nt,cr=class{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Am.subVectors(i,t).cross(_1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(Am),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||x1.getNormalMatrix(e),n=this.coplanarPoint(Am).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},v1=0,as=class extends Pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=Za(),this.name="",this.type="Material",this.blending=Ya,this.side=Dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gm,this.blendDst=Hm,this.blendEquation=ko,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fu,this.stencilZFail=Fu,this.stencilZPass=Fu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=n(e.textures),o=n(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new cr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var rs=new ne,Cm=new ne,xu=new ne,vu=new ne,$u=class{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Cm.copy(e).add(t).multiplyScalar(.5),xu.copy(t).sub(e).normalize(),vu.copy(this.origin).sub(Cm);let s=e.distanceTo(t)*.5,o=-this.direction.dot(xu),a=vu.dot(this.direction),l=-vu.dot(xu),c=vu.lengthSq(),u=Math.abs(1-o*o),f,d,h,m;if(u>0)if(f=o*l-a,d=o*a-l,m=s*u,f>=0)if(d>=-m)if(d<=m){let g=1/u;f*=g,d*=g,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(Cm).addScaledVector(xu,d),h}intersectSphere(e,t){if(e.radius<0)return null;rs.subVectors(e.center,this.origin);let i=rs.dot(this.direction),n=rs.dot(rs)-i*i,s=e.radius*e.radius;if(n>s)return null;let o=Math.sqrt(s-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,i,n,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,d=e.y-o.y,h=e.z-o.z,m=t.x-o.x,g=t.y-o.y,p=t.z-o.z,_=i.x-o.x,v=i.y-o.y,T=i.z-o.z,y=Math.abs(l),S=Math.abs(c),M=Math.abs(u),x,b,R,A,N,O,L,B,G,Y,U,j;if(y>=S&&y>=M?(R=l,O=f,G=m,j=_,l>=0?(x=c,b=u,A=d,N=h,L=g,B=p,Y=v,U=T):(x=u,b=c,A=h,N=d,L=p,B=g,Y=T,U=v)):S>=M?(R=c,O=d,G=g,j=v,c>=0?(x=u,b=l,A=h,N=f,L=p,B=m,Y=T,U=_):(x=l,b=u,A=f,N=h,L=m,B=p,Y=_,U=T)):(R=u,O=h,G=p,j=T,u>=0?(x=l,b=c,A=f,N=d,L=m,B=g,Y=_,U=v):(x=c,b=l,A=d,N=f,L=g,B=m,Y=v,U=_)),R===0)return null;let J=x/R,P=b/R,se=1/R,fe=A-J*O,Se=N-P*O,q=L-J*G,pe=B-P*G,ve=Y-J*j,Me=U-P*j,he=ve*pe-Me*q,Ue=fe*Me-Se*ve,ot=q*Se-pe*fe;if(n){if(he<0||Ue<0||ot<0)return null}else if((he<0||Ue<0||ot<0)&&(he>0||Ue>0||ot>0))return null;let Ee=he+Ue+ot;if(Ee===0)return null;let We=se*(he*O+Ue*G+ot*j);return(Ee>0?We<0:We>0)?null:this.at(We/Ee,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ha=class extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=Wm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ev=new Wt,No=new $u,yu=new Ga,Av=new ne,Su=new ne,Mu=new ne,bu=new ne,Cv=new ne,Rv=new ne,Pv=new ne,wu=new pt,Tu=new pt,Eu=new pt,Rm=new Ot,Au=new Ot,Iv=new ne,Cu=new ne,Jt=class extends _n{constructor(e=new hr,t=new Ha){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let n=this.geometry,s=n.attributes[e],o=n.morphAttributes[e],a=n.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){Au.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(Rm.fromBufferAttribute(o[c],t),a?Au.addScaledVector(Rm,f):Au.addScaledVector(Rm.sub(i),f))}i.add(Au)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yu.copy(i.boundingSphere),yu.applyMatrix4(s),No.copy(e.ray).recast(e.near),!(yu.containsPoint(No.origin)===!1&&(No.intersectSphere(yu,Av)===null||No.origin.distanceToSquared(Av)>(e.far-e.near)**2))&&(Ev.copy(s).invert(),No.copy(e.ray).applyMatrix4(Ev),!(i.boundingBox!==null&&No.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,No)))}_computeIntersections(e,t,i){let n,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let p=d[m],_=o[p.materialIndex],v=Math.max(p.start,h.start),T=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let y=v,S=T;y<S;y+=3){let M=a.getX(y),x=a.getX(y+1),b=a.getX(y+2);n=Ru(this,_,e,i,c,u,f,M,x,b),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{let m=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let p=m,_=g;p<_;p+=3){let v=a.getX(p),T=a.getX(p+1),y=a.getX(p+2);n=Ru(this,o,e,i,c,u,f,v,T,y),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){let p=d[m],_=o[p.materialIndex],v=Math.max(p.start,h.start),T=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let y=v,S=T;y<S;y+=3){let M=y,x=y+1,b=y+2;n=Ru(this,_,e,i,c,u,f,M,x,b),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{let m=Math.max(0,h.start),g=Math.min(l.count,h.start+h.count);for(let p=m,_=g;p<_;p+=3){let v=p,T=p+1,y=p+2;n=Ru(this,o,e,i,c,u,f,v,T,y),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}}};function y1(r,e,t,i,n,s,o,a){let l;if(e.side===Li?l=i.intersectTriangle(o,s,n,!0,a):l=i.intersectTriangle(n,s,o,e.side===Dr,a),l===null)return null;Cu.copy(a),Cu.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Cu);return c<t.near||c>t.far?null:{distance:c,point:Cu.clone(),object:r}}function Ru(r,e,t,i,n,s,o,a,l,c){r.getVertexAttribute("position",a,Su),r.getVertexAttribute("position",l,Mu),r.getVertexAttribute("position",c,bu);let u=y1(r,e,t,i,Su,Mu,bu,Iv);if(u){let f=new ne;_c.getBarycoord(Iv,Su,Mu,bu,f),n&&(r.getVertexAttribute("uv",a,wu),r.getVertexAttribute("uv",l,Tu),r.getVertexAttribute("uv",c,Eu),u.uv=new pt().addScaledVector(wu,f.x).addScaledVector(Tu,f.y).addScaledVector(Eu,f.z)),s&&(r.getVertexAttribute("uv1",a,wu),r.getVertexAttribute("uv1",l,Tu),r.getVertexAttribute("uv1",c,Eu),u.uv1=new pt().addScaledVector(wu,f.x).addScaledVector(Tu,f.y).addScaledVector(Eu,f.z)),o&&(r.getVertexAttribute("normal",a,Cv),r.getVertexAttribute("normal",l,Rv),r.getVertexAttribute("normal",c,Pv),u.normal=new ne().addScaledVector(Cv,f.x).addScaledVector(Rv,f.y).addScaledVector(Pv,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new ne,materialIndex:0};_c.getNormal(Su,Mu,bu,d.normal),u.face=d,u.barycoord=f}return u}var Wa=class extends cn{constructor(e=null,t=1,i=1,n,s,o,a,l,c=$t,u=$t,f,d){super(null,o,a,l,c,u,n,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oo=new Ga,S1=new pt(.5,.5),Pu=new ne,Ws=class{constructor(e=new cr,t=new cr,i=new cr,n=new cr,s=new cr,o=new cr){this.planes=[e,t,i,n,s,o]}set(e,t,i,n,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Yn,i=!1){let n=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],d=s[6],h=s[7],m=s[8],g=s[9],p=s[10],_=s[11],v=s[12],T=s[13],y=s[14],S=s[15];if(n[0].setComponents(c-o,h-u,_-m,S-v).normalize(),n[1].setComponents(c+o,h+u,_+m,S+v).normalize(),n[2].setComponents(c+a,h+f,_+g,S+T).normalize(),n[3].setComponents(c-a,h-f,_-g,S-T).normalize(),i)n[4].setComponents(l,d,p,y).normalize(),n[5].setComponents(c-l,h-d,_-p,S-y).normalize();else if(n[4].setComponents(c-l,h-d,_-p,S-y).normalize(),t===Yn)n[5].setComponents(c+l,h+d,_+p,S+y).normalize();else if(t===Fa)n[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oo)}intersectsSprite(e){Oo.center.set(0,0,0);let t=S1.distanceTo(e.center);return Oo.radius=.7071067811865476+t,Oo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oo)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Pu.x=n.normal.x>0?e.max.x:e.min.x,Pu.y=n.normal.y>0?e.max.y:e.min.y,Pu.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Pu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lv=new Wt,Ju=class r{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let s=t[n];Lv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new Ws),i[n].setFromProjectionMatrix(Lv,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new Ws),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new r().copy(this)}};var yc=class extends cn{constructor(e=[],t=hs,i,n,s,o,a,l,c,u){super(e,t,i,n,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fo=class extends cn{constructor(e,t,i,n,s,o,a,l,c){super(e,t,i,n,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ls=class extends cn{constructor(e,t,i=dr,n,s,o,a=$t,l=$t,c,u=Rr,f=1){if(u!==Rr&&u!==Or)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,n,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ka(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sc=class extends ls{constructor(e,t=dr,i=hs,n,s,o=$t,a=$t,l,c=Rr){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,n,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Mc=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ur=class r extends hr{constructor(e=1,t=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};let a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,h=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,n,o,2),m("x","z","y",1,-1,e,i,-t,n,o,3),m("x","y","z",1,-1,e,t,i,n,s,4),m("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new $n(c,3)),this.setAttribute("normal",new $n(u,3)),this.setAttribute("uv",new $n(f,2));function m(g,p,_,v,T,y,S,M,x,b,R){let A=y/x,N=S/b,O=y/2,L=S/2,B=M/2,G=x+1,Y=b+1,U=0,j=0,J=new ne;for(let P=0;P<Y;P++){let se=P*N-L;for(let fe=0;fe<G;fe++){let Se=fe*A-O;J[g]=Se*v,J[p]=se*T,J[_]=B,c.push(J.x,J.y,J.z),J[g]=0,J[p]=0,J[_]=M>0?1:-1,u.push(J.x,J.y,J.z),f.push(fe/x),f.push(1-P/b),U+=1}}for(let P=0;P<b;P++)for(let se=0;se<x;se++){let fe=d+se+G*P,Se=d+se+G*(P+1),q=d+(se+1)+G*(P+1),pe=d+(se+1)+G*P;l.push(fe,Se,pe),l.push(Se,q,pe),j+=6}a.addGroup(h,j,R),h+=j,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var cs=class r extends hr{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(n),c=a+1,u=l+1,f=e/a,d=t/l,h=[],m=[],g=[],p=[];for(let _=0;_<u;_++){let v=_*d-o;for(let T=0;T<c;T++){let y=T*f-s;m.push(y,-v,0),g.push(0,0,1),p.push(T/a),p.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<a;v++){let T=v+c*_,y=v+c*(_+1),S=v+1+c*(_+1),M=v+1+c*_;h.push(T,y,M),h.push(y,S,M)}this.setIndex(h),this.setAttribute("position",new $n(m,3)),this.setAttribute("normal",new $n(g,3)),this.setAttribute("uv",new $n(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var bc=class extends as{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new $e(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Vo(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];if(Dv(n))n.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(Dv(n[0])){let s=[];for(let o=0,a=n.length;o<a;o++)s[o]=n[o].clone();e[t][i]=s}else e[t][i]=n.slice();else e[t][i]=n}}return e}function $i(r){let e={};for(let t=0;t<r.length;t++){let i=Vo(r[t]);for(let n in i)e[n]=i[n]}return e}function Dv(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function M1(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function dg(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var Ey={clone:Vo,merge:$i},b1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lr=class extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b1,this.fragmentShader=w1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vo(e.uniforms),this.uniformsGroups=M1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?t.uniforms[n]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[n]={type:"m4",value:o.toArray()}:t.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(n.value);break;case"v2":this.uniforms[i].value=new pt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new ne().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ot().fromArray(n.value);break;case"m3":this.uniforms[i].value=new nt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Wt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ku=class extends Lr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Uo=class extends as{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kf,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wc=class extends Uo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Qu=class extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ju=class extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ia(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Iu(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Xs=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];i:{e:{let o;t:{n:if(!(e<n)){for(let a=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=t[++i],e<n)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break i}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let o=0;o!==n;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ef=class extends Xs{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lm,endingEnd:Lm}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,o=e+1,a=n[s],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dm:s=e,a=2*t-i;break;case Nm:s=n.length-2,a=t+n[s]-n[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Dm:o=e,l=2*i-t;break;case Nm:o=1,l=i+n[1]-n[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,m=(i-t)/(n-t),g=m*m,p=g*m,_=-d*p+2*d*g-d*m,v=(1+d)*p+(-1.5-2*d)*g+(-.5+d)*m+1,T=(-1-h)*p+(1.5+h)*g+.5*m,y=h*p-h*g;for(let S=0;S!==a;++S)s[S]=_*o[u+S]+v*o[c+S]+T*o[l+S]+y*o[f+S];return s}},tf=class extends Xs{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(n-t),f=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*u;return s}},nf=class extends Xs{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},rf=class extends Xs{interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(i-t)/(n-t),g=1-m;for(let p=0;p!==a;++p)s[p]=o[c+p]*g+o[l+p]*m;return s}let d=a*2,h=e-1;for(let m=0;m!==a;++m){let g=o[c+m],p=o[l+m],_=h*d+m*2,v=f[_],T=f[_+1],y=e*d+m*2,S=u[y],M=u[y+1],x=E1(i,t,v,S,n);s[m]=Ay(x,g,T,M,p)}return s}};function Ay(r,e,t,i,n){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*i+r*r*r*n}function T1(r,e,t,i,n){let s=1-r;return 3*s*s*(t-e)+6*s*r*(i-t)+3*r*r*(n-i)}function E1(r,e,t,i,n){let s=(r-e)/(n-e);for(let o=0;o<8;o++){let a=Ay(s,e,t,i,n)-r;if(Math.abs(a)<1e-10)break;let l=T1(s,e,t,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Dn=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ia(t,this.TimeBufferType),this.values=Ia(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ia(e.times,Array),values:Ia(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),Iu(e.settings)&&(i.settings={inTangents:Ia(e.settings.inTangents,Array),outTangents:Ia(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new nf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ef(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case uc:t=this.InterpolantFactoryMethodDiscrete;break;case Xu:t=this.InterpolantFactoryMethodLinear;break;case Ou:t=this.InterpolantFactoryMethodSmooth;break;case Im:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ke("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uc;case this.InterpolantFactoryMethodLinear:return Xu;case this.InterpolantFactoryMethodSmooth:return Ou;case this.InterpolantFactoryMethodBezier:return Im}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;Iu(this.settings)&&(Nv(this.settings.inTangents,e),Nv(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;Iu(this.settings)&&(Ov(this.settings.inTangents,e),Ov(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Je("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(n!==void 0&&Vw(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ou,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(n)l=!0;else{let f=a*i,d=f-i,h=f+i;for(let m=0;m!==i;++m){let g=t[f+m];if(g!==t[d+m]||g!==t[h+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,d=o*i;for(let h=0;h!==i;++h)t[d+h]=t[f+h]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,Iu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Nv(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]+=e}function Ov(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Xu;var Ys=class extends Dn{constructor(e,t,i){super(e,t,i)}};Ys.prototype.ValueTypeName="bool";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=uc;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var sf=class extends Dn{constructor(e,t,i,n){super(e,t,i,n)}};sf.prototype.ValueTypeName="color";var of=class extends Dn{constructor(e,t,i,n){super(e,t,i,n)}};of.prototype.ValueTypeName="number";var af=class extends Xs{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(n-t),c=e*a;for(let u=c+a;c!==u;c+=4)Ir.slerpFlat(s,0,o,c-a,o,c,l);return s}},Tc=class extends Dn{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new af(this.times,this.values,this.getValueSize(),e)}};Tc.prototype.ValueTypeName="quaternion";Tc.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends Dn{constructor(e,t,i){super(e,t,i)}};qs.prototype.ValueTypeName="string";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=uc;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var lf=class extends Dn{constructor(e,t,i,n){super(e,t,i,n)}};lf.prototype.ValueTypeName="vector";var cf=class{constructor(e,t,i){let n=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&n.onStart!==void 0&&n.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,n.onProgress!==void 0&&n.onProgress(u,o,a),o===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(u){n.onError!==void 0&&n.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let h=c[f],m=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cy=new cf,hf=class{constructor(e){this.manager=e!==void 0?e:Cy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hf.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ec=class extends _n{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ac=class extends Ec{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Pm=new Wt,Fv=new ne,Uv=new ne,uf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Fv.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fv),Uv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){Pm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Pm,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=n?n.z/s.x:1,a=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;e.coordinateSystem===Fa||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Pm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Lu=new ne,Du=new Ir,Ar=new ne,Cc=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lu,Du,Ar),Ar.x===1&&Ar.y===1&&Ar.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lu,Du,Ar.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let n=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Lu,Du,Ar),Ar.x===1&&Ar.y===1&&Ar.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lu,Du,Ar.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Vs=new ne,Bv=new pt,kv=new pt,an=class extends Cc{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ba*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ba*2*Math.atan(Math.tan(cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vs.x,Vs.y).multiplyScalar(-e/Vs.z),Vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vs.x,Vs.y).multiplyScalar(-e/Vs.z)}getViewSize(e,t){return this.getViewBounds(e,Bv,kv),t.subVectors(kv,Bv)}setViewOffset(e,t,i,n,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cc*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,t-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Rc=class extends Cc{constructor(e=-1,t=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,o=i+e,a=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Om=class extends uf{constructor(){super(new Rc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pc=class extends Ec{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Om}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var La=-90,Da=1,Xa=class extends _n{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new an(La,Da,e,t);n.layers=this.layers,this.add(n);let s=new an(La,Da,e,t);s.layers=this.layers,this.add(s);let o=new an(La,Da,e,t);o.layers=this.layers,this.add(o);let a=new an(La,Da,e,t);a.layers=this.layers,this.add(a);let l=new an(La,Da,e,t);l.layers=this.layers,this.add(l);let c=new an(La,Da,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ff=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var pg="\\[\\]\\.:\\/",A1=new RegExp("["+pg+"]","g"),mg="[^"+pg+"]",C1="[^"+pg.replace("\\.","")+"]",R1=/((?:WC+[\/:])*)/.source.replace("WC",mg),P1=/(WCOD+)?/.source.replace("WCOD",C1),I1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mg),L1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mg),D1=new RegExp("^"+R1+P1+I1+L1+"$"),N1=["material","materials","bones","map"],Nu=["__proto__","constructor","prototype"],Fm=class{constructor(e,t,i){let n=i||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Gt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(A1,"")}static parseTrackName(e){let t=D1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);N1.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(Nu.includes(i)||Nu.includes(t.objectIndex)||Nu.includes(n)||Nu.includes(s)){Je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[n];if(o===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){Je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Fm;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var AP=new Float32Array(1);var Sg=class Sg{constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=n,this}};Sg.prototype.isMatrix2=!0;var Um=Sg;function gg(r,e,t,i){let n=O1(i);switch(t){case ng:return r*e;case sg:return r*e/n.components*n.byteLength;case xf:return r*e/n.components*n.byteLength;case Js:return r*e*2/n.components*n.byteLength;case vf:return r*e*2/n.components*n.byteLength;case rg:return r*e*3/n.components*n.byteLength;case On:return r*e*4/n.components*n.byteLength;case yf:return r*e*4/n.components*n.byteLength;case Oc:case Fc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Uc:case Bc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Mf:case wf:return Math.max(r,16)*Math.max(e,8)/4;case Sf:case bf:return Math.max(r,8)*Math.max(e,8)/2;case Tf:case Ef:case Cf:case Rf:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Af:case kc:case Pf:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case If:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Lf:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Df:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Nf:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Of:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ff:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Uf:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Bf:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case kf:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case zf:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Vf:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Gf:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Hf:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Wf:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Xf:case Yf:case qf:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Zf:case $f:return Math.ceil(r/4)*Math.ceil(e/4)*8;case zc:case Jf:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function O1(r){switch(r){case xn:case jm:return{byteLength:1,components:1};case qa:case eg:case pr:return{byteLength:2,components:1};case gf:case _f:return{byteLength:2,components:4};case dr:case mf:case Jn:return{byteLength:4,components:1};case tg:case ig:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jy(){let r=null,e=!1,t=null,i=null;function n(s,o){i=r.requestAnimationFrame(n),t(s,o)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function U1(r){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,d=u.byteLength,h=r.createBuffer();r.bindBuffer(c,h),r.bufferData(c,u,f),l.onUploadCallback();let m;if(u instanceof Float32Array)m=r.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=r.HALF_FLOAT;else if(u instanceof Uint16Array)m=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=r.SHORT;else if(u instanceof Uint32Array)m=r.UNSIGNED_INT;else if(u instanceof Int32Array)m=r.INT;else if(u instanceof Int8Array)m=r.BYTE;else if(u instanceof Uint8Array)m=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let f=c.array,d=c.updateRanges;if(r.bindBuffer(u,l),d.length===0)r.bufferSubData(u,0,f);else{d.sort(n);let h=0;for(let m=1;m<d.length;m++){let g=d[h],p=d[m];p.start<=g.start+g.count+1?g.count=Math.max(g.count,p.start+p.count-g.start):(++h,d[h]=p)}d.length=h+1;for(let m=0,g=d.length;m<g;m++){let p=d[m];r.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(r.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:o,update:a}}var B1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,z1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,V1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,X1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,q1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,K1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Q1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,eT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,oT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,aT=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,lT=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,cT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dT="gl_FragColor = linearToOutputTexel( gl_FragColor );",pT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,gT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_T=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,xT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,yT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ST=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,MT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,TT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ET=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,AT=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,CT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,RT=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,PT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,IT=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,LT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,DT=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,NT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,OT=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,FT=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,UT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,BT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kT=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,zT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,VT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,WT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,XT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,YT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,qT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ZT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$T=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,JT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,KT=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,QT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,eE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,iE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,nE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,oE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,aE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,dE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_E=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,yE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,SE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ME=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,bE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,TE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,EE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,AE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,CE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,RE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,PE=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,IE=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,LE=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,DE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,NE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,OE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,FE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,UE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,BE=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zE=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,GE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,WE=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,XE=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,YE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,qE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ZE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$E=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,JE=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,KE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,QE=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jE=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,iA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,rA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,sA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,lA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,fA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ht={alphahash_fragment:B1,alphahash_pars_fragment:k1,alphamap_fragment:z1,alphamap_pars_fragment:V1,alphatest_fragment:G1,alphatest_pars_fragment:H1,aomap_fragment:W1,aomap_pars_fragment:X1,batching_pars_vertex:Y1,batching_vertex:q1,begin_vertex:Z1,beginnormal_vertex:$1,bsdfs:J1,iridescence_fragment:K1,bumpmap_pars_fragment:Q1,clipping_planes_fragment:j1,clipping_planes_pars_fragment:eT,clipping_planes_pars_vertex:tT,clipping_planes_vertex:iT,color_fragment:nT,color_pars_fragment:rT,color_pars_vertex:sT,color_vertex:oT,common:aT,defaultnormal_vertex:lT,displacementmap_pars_vertex:cT,displacementmap_vertex:hT,emissivemap_fragment:uT,emissivemap_pars_fragment:fT,colorspace_fragment:dT,colorspace_pars_fragment:pT,envmap_fragment:mT,envmap_common_pars_fragment:gT,envmap_pars_fragment:_T,envmap_pars_vertex:xT,envmap_physical_pars_fragment:RT,envmap_vertex:vT,fog_vertex:yT,fog_pars_vertex:ST,fog_fragment:MT,fog_pars_fragment:bT,gradientmap_pars_fragment:wT,lightmap_pars_fragment:TT,lights_lambert_fragment:ET,lights_lambert_pars_fragment:AT,lights_pars_begin:CT,lights_toon_fragment:PT,lights_toon_pars_fragment:IT,lights_phong_fragment:LT,lights_phong_pars_fragment:DT,lights_physical_fragment:NT,lights_physical_pars_fragment:OT,lights_fragment_begin:FT,lights_fragment_maps:UT,lights_fragment_end:BT,lightprobes_pars_fragment:kT,logdepthbuf_fragment:zT,logdepthbuf_pars_fragment:VT,logdepthbuf_pars_vertex:GT,logdepthbuf_vertex:HT,map_fragment:WT,map_pars_fragment:XT,map_particle_fragment:YT,map_particle_pars_fragment:qT,metalnessmap_fragment:ZT,metalnessmap_pars_fragment:$T,morphinstance_vertex:JT,morphcolor_vertex:KT,morphnormal_vertex:QT,morphtarget_pars_vertex:jT,morphtarget_vertex:eE,normal_fragment_begin:tE,normal_fragment_maps:iE,normal_pars_fragment:nE,normal_pars_vertex:rE,normal_vertex:sE,normalmap_pars_fragment:oE,clearcoat_normal_fragment_begin:aE,clearcoat_normal_fragment_maps:lE,clearcoat_pars_fragment:cE,iridescence_pars_fragment:hE,opaque_fragment:uE,packing:fE,premultiplied_alpha_fragment:dE,project_vertex:pE,dithering_fragment:mE,dithering_pars_fragment:gE,roughnessmap_fragment:_E,roughnessmap_pars_fragment:xE,shadowmap_pars_fragment:vE,shadowmap_pars_vertex:yE,shadowmap_vertex:SE,shadowmask_pars_fragment:ME,skinbase_vertex:bE,skinning_pars_vertex:wE,skinning_vertex:TE,skinnormal_vertex:EE,specularmap_fragment:AE,specularmap_pars_fragment:CE,tonemapping_fragment:RE,tonemapping_pars_fragment:PE,transmission_fragment:IE,transmission_pars_fragment:LE,uv_pars_fragment:DE,uv_pars_vertex:NE,uv_vertex:OE,worldpos_vertex:FE,background_vert:UE,background_frag:BE,backgroundCube_vert:kE,backgroundCube_frag:zE,cube_vert:VE,cube_frag:GE,depth_vert:HE,depth_frag:WE,distance_vert:XE,distance_frag:YE,equirect_vert:qE,equirect_frag:ZE,linedashed_vert:$E,linedashed_frag:JE,meshbasic_vert:KE,meshbasic_frag:QE,meshlambert_vert:jE,meshlambert_frag:eA,meshmatcap_vert:tA,meshmatcap_frag:iA,meshnormal_vert:nA,meshnormal_frag:rA,meshphong_vert:sA,meshphong_frag:oA,meshphysical_vert:aA,meshphysical_frag:lA,meshtoon_vert:cA,meshtoon_frag:hA,points_vert:uA,points_frag:fA,shadow_vert:dA,shadow_frag:pA,sprite_vert:mA,sprite_frag:gA},Wc=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new yc(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new ur(5,5,5),s=new Lr({name:"CubemapFromEquirect",uniforms:Vo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Li,blending:Bo});s.uniforms.tEquirect.value=t;let o=new Jt(n,s),a=t.minFilter;return t.minFilter===fr&&(t.minFilter=Ii),new Xa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,n);e.setRenderTarget(s)}},ed=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Xa(1,10,null),this._boxMesh=new Jt(new ur(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===hs||e.mapping===$s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Py(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ry(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Py(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ry(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function td(r,e,t){return new Wc(r,{minFilter:fr,generateMipmaps:e,type:pr,colorSpace:fc,depthBuffer:t})}function Ka(r,e,t){return new Lr({name:r,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:Li,blending:Bo,depthTest:!1,depthWrite:!1})}function Ry(r){return Ka(r+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Py(r){return Ka(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _A=256,Iy=256,xA=512,wg=class{constructor(e){this._cubeMapGenerator=new ed(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let n=t*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,o=Math.min(Math.max(Vc(6/s),16),_A),a=Math.min(2*o,Iy),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=td(o,!1,!1),i.texture.minFilter=Ii);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=vA());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===hs||e.mapping===$s?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Vc(n),Iy),xA);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=td(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function vA(){return Ka("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Pe={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Ur={basic:{uniforms:$i([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:$i([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:$i([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:$i([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:$i([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new $e(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:$i([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:$i([Pe.points,Pe.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:$i([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:$i([Pe.common,Pe.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:$i([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:$i([Pe.sprite,Pe.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:$i([Pe.common,Pe.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:$i([Pe.lights,Pe.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Ur.physical={uniforms:$i([Ur.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var Qf={r:0,b:0,g:0},yA=new Wt,Ky=new nt;Ky.set(-1,0,0,0,1,0,0,0,1);function SA(r,e,t,i,n,s){let o=new $e(0),a=n===!0?0:1,l,c,u=null,f=0,d=null,h=new WeakMap,m=null;function g(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let x=M.mapping;(x===hs||x===$s||x===Dc||x===Nc)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(S):M=e.get(M)}return M}function p(S){let M=S.background,x=h.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},h.set(S,x));let b=S.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==b){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new wg(r)),x.renderTarget=m.fromTexture(M,b,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function _(S){let M=!1,x=g(S);x===null?T(o,a):x&&x.isColor&&(T(x,1),M=!0);let b=r.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(S,M){let x=g(M);x&&x.isCubeTexture?(c===void 0&&(c=new Jt(new ur(1,1,1),new Lr({name:"BackgroundCubeMaterial",uniforms:Vo(Ur.backgroundCube.uniforms),vertexShader:Ur.backgroundCube.vertexShader,fragmentShader:Ur.backgroundCube.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yA.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ky),c.material.toneMapped=St.getTransfer(x.colorSpace)!==Lt,(u!==x||f!==x.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=r.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Jt(new cs(2,2),new Lr({name:"BackgroundMaterial",uniforms:Vo(Ur.background.uniforms),vertexShader:Ur.background.vertexShader,fragmentShader:Ur.background.fragmentShader,side:Dr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=St.getTransfer(x.colorSpace)!==Lt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,d=r.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function T(S,M){S.getRGB(Qf,dg(r)),t.buffers.color.setClear(Qf.r,Qf.g,Qf.b,M,s)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),a=M,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,T(o,a)},render:_,addToRenderList:v,dispose:y}}function MA(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null),s=n,o=!1;function a(N,O,L,B,G){let Y=!1,U=f(N,B,L,O);s!==U&&(s=U,c(s.object)),Y=h(N,B,L,G),Y&&m(N,B,L,G),G!==null&&e.update(G,r.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(N,O,L,B),G!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return r.createVertexArray()}function c(N){return r.bindVertexArray(N)}function u(N){return r.deleteVertexArray(N)}function f(N,O,L,B){let G=B.wireframe===!0,Y=i[O.id];Y===void 0&&(Y={},i[O.id]=Y);let U=N.isInstancedMesh===!0?N.id:0,j=Y[U];j===void 0&&(j={},Y[U]=j);let J=j[L.id];J===void 0&&(J={},j[L.id]=J);let P=J[G];return P===void 0&&(P=d(l()),J[G]=P),P}function d(N){let O=[],L=[],B=[];for(let G=0;G<t;G++)O[G]=0,L[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:L,attributeDivisors:B,object:N,attributes:{},index:null}}function h(N,O,L,B){let G=s.attributes,Y=O.attributes,U=0,j=L.getAttributes();for(let J in j)if(j[J].location>=0){let se=G[J],fe=Y[J];if(fe===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(fe=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(fe=N.instanceColor)),se===void 0||se.attribute!==fe||fe&&se.data!==fe.data)return!0;U++}return s.attributesNum!==U||s.index!==B}function m(N,O,L,B){let G={},Y=O.attributes,U=0,j=L.getAttributes();for(let J in j)if(j[J].location>=0){let se=Y[J];se===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(se=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(se=N.instanceColor));let fe={};fe.attribute=se,se&&se.data&&(fe.data=se.data),G[J]=fe,U++}s.attributes=G,s.attributesNum=U,s.index=B}function g(){let N=s.newAttributes;for(let O=0,L=N.length;O<L;O++)N[O]=0}function p(N){_(N,0)}function _(N,O){let L=s.newAttributes,B=s.enabledAttributes,G=s.attributeDivisors;L[N]=1,B[N]===0&&(r.enableVertexAttribArray(N),B[N]=1),G[N]!==O&&(r.vertexAttribDivisor(N,O),G[N]=O)}function v(){let N=s.newAttributes,O=s.enabledAttributes;for(let L=0,B=O.length;L<B;L++)O[L]!==N[L]&&(r.disableVertexAttribArray(L),O[L]=0)}function T(N,O,L,B,G,Y,U){U===!0?r.vertexAttribIPointer(N,O,L,G,Y):r.vertexAttribPointer(N,O,L,B,G,Y)}function y(N,O,L,B){g();let G=B.attributes,Y=L.getAttributes(),U=O.defaultAttributeValues;for(let j in Y){let J=Y[j];if(J.location>=0){let P=G[j];if(P===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(P=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(P=N.instanceColor)),P!==void 0){let se=P.normalized,fe=P.itemSize,Se=e.get(P);if(Se===void 0)continue;let q=Se.buffer,pe=Se.type,ve=Se.bytesPerElement,Me=pe===r.INT||pe===r.UNSIGNED_INT||P.gpuType===mf;if(P.isInterleavedBufferAttribute){let he=P.data,Ue=he.isInterleavedBuffer===!0?he.stride:he.itemSize,ot=P.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ee=0;Ee<J.locationSize;Ee++)_(J.location+Ee,he.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ee=0;Ee<J.locationSize;Ee++)p(J.location+Ee);r.bindBuffer(r.ARRAY_BUFFER,q);for(let Ee=0;Ee<J.locationSize;Ee++)T(J.location+Ee,fe/J.locationSize,pe,se,Ue*ve,(ot+fe/J.locationSize*Ee)*ve,Me)}else{if(P.isInstancedBufferAttribute){for(let he=0;he<J.locationSize;he++)_(J.location+he,P.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let he=0;he<J.locationSize;he++)p(J.location+he);r.bindBuffer(r.ARRAY_BUFFER,q);for(let he=0;he<J.locationSize;he++)T(J.location+he,fe/J.locationSize,pe,se,fe*ve,fe/J.locationSize*he*ve,Me)}}else if(U!==void 0){let se=U[j];if(se!==void 0)switch(se.length){case 2:r.vertexAttrib2fv(J.location,se);break;case 3:r.vertexAttrib3fv(J.location,se);break;case 4:r.vertexAttrib4fv(J.location,se);break;default:r.vertexAttrib1fv(J.location,se)}}}}v()}function S(){R();for(let N in i){let O=i[N];for(let L in O){let B=O[L];for(let G in B){let Y=B[G];for(let U in Y)u(Y[U].object),delete Y[U];delete B[G]}}delete i[N]}}function M(N){if(i[N.id]===void 0)return;let O=i[N.id];for(let L in O){let B=O[L];for(let G in B){let Y=B[G];for(let U in Y)u(Y[U].object),delete Y[U];delete B[G]}}delete i[N.id]}function x(N){for(let O in i){let L=i[O];for(let B in L){let G=L[B];if(G[N.id]===void 0)continue;let Y=G[N.id];for(let U in Y)u(Y[U].object),delete Y[U];delete G[N.id]}}}function b(N){for(let O in i){let L=i[O],B=N.isInstancedMesh===!0?N.id:0,G=L[B];if(G!==void 0){for(let Y in G){let U=G[Y];for(let j in U)u(U[j].object),delete U[j];delete G[Y]}delete L[B],Object.keys(L).length===0&&delete i[O]}}}function R(){A(),o=!0,s!==n&&(s=n,c(s.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:p,disableUnusedAttributes:v}}function bA(r,e,t){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(r.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];t.update(d,i,1)}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function wA(r,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(x){return!(x!==On&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===pr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==xn&&x!==Jn&&!b&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),T=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),S=r.getParameter(r.MAX_SAMPLES),M=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:y,maxSamples:S,samples:M}}function TA(r){let e=this,t=null,i=0,n=!1,s=!1,o=new cr,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||i!==0||n;return n=d,i=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){let m=f.clippingPlanes,g=f.clipIntersection,p=f.clipShadows,_=r.get(f);if(!n||m===null||m.length===0||s&&!p)s?u(null):c();else{let v=s?0:i,T=v*4,y=_.clippingState||null;l.value=y,y=u(m,d,T,h);for(let S=0;S!==T;++S)y[S]=t[S];_.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,h,m){let g=f!==null?f.length:0,p=null;if(g!==0){if(p=l.value,m!==!0||p===null){let _=h+g*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<_)&&(p=new Float32Array(_));for(let T=0,y=h;T!==g;++T,y+=4)o.copy(f[T]).applyMatrix4(v,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}var Ly=256,EA=3,AA=20,Qy=256,jy=16,CA=3,RA=new ne,PA=new $e,Ja=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ed(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,s={}){let{size:o=256,position:a=RA}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,m=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(PA));let p=new Xa(i,n,u);return p.position.copy(a),p.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=m,e.background=g,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ly,Vc(e))}_fromTexture(e,t){e.mapping===hs||e.mapping===$s?this._setSize(e.image.length===0?Ly:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=td(e,!1,!1),i=Math.log2(e)-EA;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=td(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=IA(),this._integrationMaterial=LA());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/jy);for(let o=0;o<=i;o++){let a=r.lodToRoughness(o,i);if(o>i-CA)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Qy*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=DA());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),n.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function IA(){return Ka("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qy}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function LA(){return Ka("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jy}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function DA(){return Ka("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${AA}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function NA(r){let e=new WeakMap,t=new WeakMap,i=null;function n(d,h=!1){return d==null?null:h?o(d):s(d)}function s(d){if(d&&d.isTexture){let h=d.mapping;if(h===Dc||h===Nc)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let g=new Wc(m.height);return g.fromEquirectangularTexture(r,d),e.set(d,g),d.addEventListener("dispose",c),a(g.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,m=h===Dc||h===Nc,g=h===hs||h===$s;if(m||g){let p=t.get(d),_=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return i===null&&(i=new Ja(r)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return m&&v&&v.height>0||g&&v&&l(v)?(i===null&&(i=new Ja(r)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function a(d,h){return h===Dc?d.mapping=hs:h===Nc&&(d.mapping=$s),d}function l(d){let h=0,m=6;for(let g=0;g<m;g++)d[g]!==void 0&&h++;return h===m}function c(d){let h=d.target;h.removeEventListener("dispose",c);let m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function OA(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&qn("WebGLRenderer: "+i+" extension not supported."),n}}}function FA(r,e,t,i){let n={},s=new WeakMap,o=new FinalizationRegistry(m=>delete n[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete n[m.id],o.unregister(m);let g=s.get(m);g&&(e.remove(g),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,g){return n[g.id]!==void 0||(g.addEventListener("dispose",a),n[g.id]=new WeakRef(g),o.register(g,g.id,g),t.memory.geometries++),g}function u(m){let g=m.attributes;for(let p in g)e.update(g[p],r.ARRAY_BUFFER)}function f(m){let g=m.index,p=m.attributes.position,_=0;if(p===void 0)return;let v=g!==null?g.count:p.count-1,T=p.count>=65535?vc:xc,y=new T(Math.ceil(v/3)*6,1),S=y.array;if(g!==null){let x=g.array;_=g.version;for(let b=0,R=0;b<v;b+=3){let A=x[b+0],N=x[b+1],O=x[b+2];S[R++]=A,S[R++]=N,S[R++]=N,S[R++]=O,S[R++]=O,S[R++]=A}}else{_=p.version;for(let x=0,b=0;x<v;x+=3){let R=x+0,A=x+1,N=x+2;S[b++]=R,S[b++]=A,S[b++]=A,S[b++]=N,S[b++]=N,S[b++]=R}}y.version=_;let M=s.get(m);M&&e.remove(M),s.set(m,y)}function d(m){let g=s.get(m);if(g){let p=m.index;p!==null&&g.version<p.version&&f(m)}else f(m);return s.get(m)}function h(){for(let m in n){let g=n[m].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function UA(r,e,t){let i;function n(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(i,d,s,f*o),t.update(d,i,1)}function c(f,d,h){h!==0&&(r.drawElementsInstanced(i,d,s,f*o,h),t.update(d,i,h))}function u(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,h);let g=0;for(let p=0;p<h;p++)g+=d[p];t.update(g,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function BA(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:Je("WebGLInfo: Unknown draw mode:",o);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function kA(r,e,t){let i=new WeakMap,n=new Ot;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==f){let R=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;h===!0&&(T=1),m===!0&&(T=2),g===!0&&(T=3);let y=a.attributes.position.count*T,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*S*4*f),x=new mc(M,y,S,f);x.type=Jn,x.needsUpdate=!0;let b=T*4;for(let A=0;A<f;A++){let N=p[A],O=_[A],L=v[A],B=y*S*4*A;for(let G=0;G<N.count;G++){let Y=G*b;h===!0&&(n.fromBufferAttribute(N,G),M[B+Y+0]=n.x,M[B+Y+1]=n.y,M[B+Y+2]=n.z,M[B+Y+3]=0),m===!0&&(n.fromBufferAttribute(O,G),M[B+Y+4]=n.x,M[B+Y+5]=n.y,M[B+Y+6]=n.z,M[B+Y+7]=0),g===!0&&(n.fromBufferAttribute(L,G),M[B+Y+8]=n.x,M[B+Y+9]=n.y,M[B+Y+10]=n.z,M[B+Y+11]=L.itemSize===4?n.w:1)}}d={count:f,texture:x,size:new pt(y,S)},i.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let h=0;for(let g=0;g<c.length;g++)h+=c[g];let m=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(r,"morphTargetBaseInfluence",m),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function zA(r,e,t,i,n){let s=new WeakMap;function o(c){let u=n.render.frame,f=c.geometry,d=e.get(c,f);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return d}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var VA={[Xm]:"LINEAR_TONE_MAPPING",[Ym]:"REINHARD_TONE_MAPPING",[qm]:"CINEON_TONE_MAPPING",[Zm]:"ACES_FILMIC_TONE_MAPPING",[Jm]:"AGX_TONE_MAPPING",[Lc]:"NEUTRAL_TONE_MAPPING",[$m]:"CUSTOM_TONE_MAPPING"};function GA(r,e,t,i,n,s){let o=new Ln(e,t,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new hr;u.setAttribute("position",new $n([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new $n([0,2,0,0,2,0],2));let f=new Ku({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Jt(u,f),h=new Rc(-1,1,1,-1,0,1),m=null,g=null,p=!1,_,v=null,T=[],y=!1,S=performance.now();this.setSize=function(M,x){o.setSize(M,x),a!==null&&a.setSize(M,x),l!==null&&l.setSize(M,x);for(let b=0;b<T.length;b++){let R=T[b];R.setSize&&R.setSize(M,x)}},this.setEffects=function(M){T=M,y=T.length>0&&T[0].isRenderPass===!0;let x=o.width,b=o.height;T.length>0&&a===null&&(a=new Ln(x,b,{type:pr,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(x,b,{type:pr,depthBuffer:!1,stencilBuffer:!1}));let R=n===!0&&T.some(A=>A.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new ls(x,b),s===!0&&(c.format=Or,c.type=zo)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let A=0;A<T.length;A++){let N=T[A];N.setSize&&N.setSize(x,b),R&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(M,x){if(p||M.toneMapping===Nr&&T.length===0)return!1;if(v=x,x!==null){let b=x.width,R=x.height;(o.width!==b||o.height!==R)&&this.setSize(b,R)}return y===!1&&M.setRenderTarget(o),_=M.toneMapping,M.toneMapping=Nr,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=_,p=!0;let x=performance.now(),b=(x-S)/1e3;S=x;let R=o,A=a;for(let N=0;N<T.length;N++){let O=T[N];O.enabled!==!1&&(O.render(M,A,R,b),O.needsSwap!==!1&&(R=A,A=A===a?l:a))}if(m!==M.outputColorSpace||g!==M.toneMapping){m=M.outputColorSpace,g=M.toneMapping,f.defines={},St.getTransfer(m)===Lt&&(f.defines.SRGB_TRANSFER="");let N=VA[g];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(v),M.render(d,h),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var eS=new cn,tS=new ls(1,1),iS=new Sc(1),nS=new mc,rS=new Zu,sS=new yc,Dy=[],Ny=[],Oy=new Float32Array(16),Fy=new Float32Array(9),Uy=new Float32Array(4);function Qa(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=Dy[n];if(s===void 0&&(s=new Float32Array(n),Dy[n]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function vi(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function yi(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function nd(r,e){let t=Ny[e];t===void 0&&(t=new Int32Array(e),Ny[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function HA(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function WA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vi(t,e))return;r.uniform2fv(this.addr,e),yi(t,e)}}function XA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vi(t,e))return;r.uniform3fv(this.addr,e),yi(t,e)}}function YA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vi(t,e))return;r.uniform4fv(this.addr,e),yi(t,e)}}function qA(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(vi(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),yi(t,e)}else{if(vi(t,i))return;Uy.set(i),r.uniformMatrix2fv(this.addr,!1,Uy),yi(t,i)}}function ZA(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(vi(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),yi(t,e)}else{if(vi(t,i))return;Fy.set(i),r.uniformMatrix3fv(this.addr,!1,Fy),yi(t,i)}}function $A(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(vi(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),yi(t,e)}else{if(vi(t,i))return;Oy.set(i),r.uniformMatrix4fv(this.addr,!1,Oy),yi(t,i)}}function JA(r,e){let t=this.cache;e=Number(e),t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function KA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vi(t,e))return;r.uniform2iv(this.addr,e),yi(t,e)}}function QA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vi(t,e))return;r.uniform3iv(this.addr,e),yi(t,e)}}function jA(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vi(t,e))return;r.uniform4iv(this.addr,e),yi(t,e)}}function eC(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function tC(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vi(t,e))return;r.uniform2uiv(this.addr,e),yi(t,e)}}function iC(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vi(t,e))return;r.uniform3uiv(this.addr,e),yi(t,e)}}function nC(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vi(t,e))return;r.uniform4uiv(this.addr,e),yi(t,e)}}function rd(r){return r.version===0&&(r.compareFunction=lg,r.needsUpdate=!0),r}function rC(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=rd(tS):s=eS,t.setTexture2D(e||s,n)}function sC(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||rS,n)}function oC(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=rd(iS):s=sS,t.setTextureCube(e||s,n)}function aC(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||nS,n)}function lC(r){switch(r){case 5126:return HA;case 35664:return WA;case 35665:return XA;case 35666:return YA;case 35674:return qA;case 35675:return ZA;case 35676:return $A;case 5124:case 35670:return JA;case 35667:case 35671:return KA;case 35668:case 35672:return QA;case 35669:case 35673:return jA;case 5125:return eC;case 36294:return tC;case 36295:return iC;case 36296:return nC;case 35678:case 36198:case 36298:case 36306:case 35682:return rC;case 35679:case 36299:case 36307:return sC;case 35680:case 36300:case 36308:case 36293:return oC;case 36289:case 36303:case 36311:case 36292:return aC}}function cC(r,e){r.uniform1fv(this.addr,e)}function hC(r,e){let t=Qa(e,this.size,2);r.uniform2fv(this.addr,t)}function uC(r,e){let t=Qa(e,this.size,3);r.uniform3fv(this.addr,t)}function fC(r,e){let t=Qa(e,this.size,4);r.uniform4fv(this.addr,t)}function dC(r,e){let t=Qa(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function pC(r,e){let t=Qa(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function mC(r,e){let t=Qa(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function gC(r,e){r.uniform1iv(this.addr,e)}function _C(r,e){r.uniform2iv(this.addr,e)}function xC(r,e){r.uniform3iv(this.addr,e)}function vC(r,e){r.uniform4iv(this.addr,e)}function yC(r,e){r.uniform1uiv(this.addr,e)}function SC(r,e){r.uniform2uiv(this.addr,e)}function MC(r,e){r.uniform3uiv(this.addr,e)}function bC(r,e){r.uniform4uiv(this.addr,e)}function wC(r,e,t){let i=this.cache,n=e.length,s=nd(t,n);vi(i,s)||(r.uniform1iv(this.addr,s),yi(i,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=rd(tS):o=eS;for(let a=0;a!==n;++a)t.setTexture2D(e[a]||o,s[a])}function TC(r,e,t){let i=this.cache,n=e.length,s=nd(t,n);vi(i,s)||(r.uniform1iv(this.addr,s),yi(i,s));for(let o=0;o!==n;++o)t.setTexture3D(e[o]||rS,s[o])}function EC(r,e,t){let i=this.cache,n=e.length,s=nd(t,n);vi(i,s)||(r.uniform1iv(this.addr,s),yi(i,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=rd(iS):o=sS;for(let a=0;a!==n;++a)t.setTextureCube(e[a]||o,s[a])}function AC(r,e,t){let i=this.cache,n=e.length,s=nd(t,n);vi(i,s)||(r.uniform1iv(this.addr,s),yi(i,s));for(let o=0;o!==n;++o)t.setTexture2DArray(e[o]||nS,s[o])}function CC(r){switch(r){case 5126:return cC;case 35664:return hC;case 35665:return uC;case 35666:return fC;case 35674:return dC;case 35675:return pC;case 35676:return mC;case 5124:case 35670:return gC;case 35667:case 35671:return _C;case 35668:case 35672:return xC;case 35669:case 35673:return vC;case 5125:return yC;case 36294:return SC;case 36295:return MC;case 36296:return bC;case 35678:case 36198:case 36298:case 36306:case 35682:return wC;case 35679:case 36299:case 36307:return TC;case 35680:case 36300:case 36308:case 36293:return EC;case 36289:case 36303:case 36311:case 36292:return AC}}var Tg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=lC(t.type)}},Eg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=CC(t.type)}},Ag=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,o=n.length;s!==o;++s){let a=n[s];a.setValue(e,t[a.id],i)}}},Mg=/(\w+)(\])?(\[|\.)?/g;function By(r,e){r.seq.push(e),r.map[e.id]=e}function RC(r,e,t){let i=r.name,n=i.length;for(Mg.lastIndex=0;;){let s=Mg.exec(i),o=Mg.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){By(t,c===void 0?new Tg(a,r,e):new Eg(a,r,e));break}else{let f=t.map[a];f===void 0&&(f=new Ag(a),By(t,f)),t=f}}}var $a=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);RC(a,l,this)}let n=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(o):s.push(o);n.length>0&&(this.seq=n.concat(s))}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let o=e[n];o.id in t&&i.push(o)}return i}};function ky(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var PC=37297,IC=0;function LC(r,e){let t=r.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=n;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var zy=new nt;function DC(r){St._getMatrix(zy,St.workingColorSpace,r);let e=`mat3( ${zy.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(r)){case dc:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Vy(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+LC(r.getShaderSource(e),a)}else return s}function NC(r,e){let t=DC(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var OC={[Xm]:"Linear",[Ym]:"Reinhard",[qm]:"Cineon",[Zm]:"ACESFilmic",[Jm]:"AgX",[Lc]:"Neutral",[$m]:"Custom"};function FC(r,e){let t=OC[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jf=new ne;function UC(){St.getLuminanceCoefficients(jf);let r=jf.x.toFixed(4),e=jf.y.toFixed(4),t=jf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function BC(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hc).join(`
`)}function kC(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function zC(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(e,n),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Hc(r){return r!==""}function Gy(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Hy(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var VC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cg(r){return r.replace(VC,GC)}function GC(r,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cg(t)}var HC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wy(r){return r.replace(HC,WC)}function WC(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Xy(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var XC={[Ic]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};function YC(r){return XC[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qC={[$s]:"ENVMAP_MODE_REFRACTION"};function ZC(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":qC[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $C={[Wm]:"ENVMAP_BLENDING_MULTIPLY",[ay]:"ENVMAP_BLENDING_MIX",[ly]:"ENVMAP_BLENDING_ADD"};function JC(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":$C[r.combine]||"ENVMAP_BLENDING_NONE"}function KC(r,e,t,i){let n=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=YC(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ZC(t),f=JC(t),d=BC(t),h=kC(s),m=n.createProgram(),g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Hc).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Hc).join(`
`),p.length>0&&(p+=`
`)):(g=[Xy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hc).join(`
`),p=[Xy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nr?"#define TONE_MAPPING":"",t.toneMapping!==Nr?ht.tonemapping_pars_fragment:"",t.toneMapping!==Nr?FC("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,NC("linearToOutputTexel",t.outputColorSpace),UC(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hc).join(`
`)),o=Cg(o),o=Gy(o,t),o=Hy(o,t),a=Cg(a),a=Gy(a,t),a=Hy(a,t),o=Wy(o),a=Wy(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===cg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+g+o,T=_+p+a,y=ky(n,n.VERTEX_SHADER,v),S=ky(n,n.FRAGMENT_SHADER,T);n.attachShader(m,y),n.attachShader(m,S),t.index0AttributeName!==void 0?n.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function M(A){if(r.debug.checkShaderErrors){let N=n.getProgramInfoLog(m)||"",O=n.getShaderInfoLog(y)||"",L=n.getShaderInfoLog(S)||"",B=N.trim(),G=O.trim(),Y=L.trim(),U=!0,j=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(U=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,m,y,S);else{let J=Vy(n,y,"vertex"),P=Vy(n,S,"fragment");Je("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+J+`
`+P)}else B!==""?Ke("WebGLProgram: Program Info Log:",B):(G===""||Y==="")&&(j=!1);j&&(A.diagnostics={runnable:U,programLog:B,vertexShader:{log:G,prefix:g},fragmentShader:{log:Y,prefix:p}})}n.deleteShader(y),n.deleteShader(S),x=new $a(n,m),b=zC(n,m)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(m,PC)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=IC++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=S,this}var QC=0,Rg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Pg(e),t.set(e,i)),i}},Pg=class{constructor(e){this.id=QC++,this.code=e,this.usedTimes=0}};function jC(r){return r===Js||r===kc||r===zc}function eR(r,e,t,i,n,s){let o=new gc,a=new Rg,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,b,R,A,N,O){let L=A.fog,B=N.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=e.get(x.envMap||G,Y),j=d[x.type],J=i.precision;x.precision!==null&&(J=i.getMaxPrecision(x.precision),J!==x.precision&&Ke("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));let P=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,se=P!==void 0?P.length:0,fe=0;B.morphAttributes.position!==void 0&&(fe=1),B.morphAttributes.normal!==void 0&&(fe=2),B.morphAttributes.color!==void 0&&(fe=3);let Se,q,pe,ve;if(j){let X=Ur[j];Se=X.vertexShader,q=X.fragmentShader}else{Se=x.vertexShader,q=x.fragmentShader;let X=a.getVertexShaderStage(x),de=a.getFragmentShaderStage(x);a.update(x,X,de),pe=X.id,ve=de.id}let Me=r.getRenderTarget(),he=r.state.buffers.depth.getReversed(),Ue=N.isInstancedMesh===!0,ot=N.isBatchedMesh===!0,Ee=!!x.map,We=!!x.matcap,Fe=!!U,Ae=Fe&&U.isPMREMTexture===!0,Le=!!x.aoMap,at=!!x.lightMap,te=!!x.bumpMap&&x.wireframe===!1,Ye=!!x.normalMap,_t=!!x.displacementMap,Tt=!!x.emissiveMap,ye=!!x.metalnessMap,Ge=!!x.roughnessMap,Qe=x.anisotropy>0,k=x.clearcoat>0,Ze=x.diffuseRoughness>0,Xe=x.dispersion>0,Be=x.retroreflectivity>0,me=x.iridescence>0,je=x.sheen>0,Ce=x.transmission>0,Ne=Qe&&!!x.anisotropyMap,C=k&&!!x.clearcoatMap,w=k&&!!x.clearcoatNormalMap,Z=k&&!!x.clearcoatRoughnessMap,ue=Ze&&!!x.diffuseRoughnessMap,ce=me&&!!x.iridescenceMap,_e=me&&!!x.iridescenceThicknessMap,xe=je&&!!x.sheenColorMap,K=je&&!!x.sheenRoughnessMap,le=!!x.specularMap,ge=!!x.specularColorMap,be=!!x.specularIntensityMap,F=Ce&&!!x.transmissionMap,ae=Ce&&!!x.thicknessMap,ee=!!x.gradientMap,I=!!x.alphaMap,W=x.alphaTest>0,D=!!x.alphaHash,H=!!x.extensions,V=Nr;x.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(V=r.toneMapping);let $=Ae?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,oe={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Se,fragmentShader:q,defines:x.defines,customVertexShaderID:pe,customFragmentShaderID:ve,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:ot,batchingColor:ot&&N._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&N.instanceColor!==null,instancingMorph:Ue&&N.morphTexture!==null,outputColorSpace:Me===null?r.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ee,matcap:We,envMap:Fe,envMapMode:Fe&&U.mapping,envMapPMREM:Ae,envMapMaxLod:Ae?$.length-1:null,envMapSize:Ae?$[0].width:null,aoMap:Le,lightMap:at,bumpMap:te,normalMap:Ye,displacementMap:_t,emissiveMap:Tt,normalMapObjectSpace:Ye&&x.normalMapType===uy,normalMapTangentSpace:Ye&&x.normalMapType===Kf,packedNormalMap:Ye&&x.normalMapType===Kf&&jC(x.normalMap.format),metalnessMap:ye,roughnessMap:Ge,anisotropy:Qe,anisotropyMap:Ne,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:Z,diffuseRoughness:Ze,diffuseRoughnessMap:ue,dispersion:Xe,retroreflection:Be,iridescence:me,iridescenceMap:ce,iridescenceThicknessMap:_e,sheen:je,sheenColorMap:xe,sheenRoughnessMap:K,specularMap:le,specularColorMap:ge,specularIntensityMap:be,transmission:Ce,transmissionMap:F,thicknessMap:ae,gradientMap:ee,opaque:x.transparent===!1&&x.blending===Ya&&x.alphaToCoverage===!1,alphaMap:I,alphaTest:W,alphaHash:D,combine:x.combine,mapUv:Ee&&h(x.map.channel),aoMapUv:Le&&h(x.aoMap.channel),lightMapUv:at&&h(x.lightMap.channel),bumpMapUv:te&&h(x.bumpMap.channel),normalMapUv:Ye&&h(x.normalMap.channel),displacementMapUv:_t&&h(x.displacementMap.channel),emissiveMapUv:Tt&&h(x.emissiveMap.channel),metalnessMapUv:ye&&h(x.metalnessMap.channel),roughnessMapUv:Ge&&h(x.roughnessMap.channel),anisotropyMapUv:Ne&&h(x.anisotropyMap.channel),clearcoatMapUv:C&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&h(x.sheenRoughnessMap.channel),specularMapUv:le&&h(x.specularMap.channel),specularColorMapUv:ge&&h(x.specularColorMap.channel),specularIntensityMapUv:be&&h(x.specularIntensityMap.channel),transmissionMapUv:F&&h(x.transmissionMap.channel),thicknessMapUv:ae&&h(x.thicknessMap.channel),alphaMapUv:I&&h(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ye||Qe),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Ee||I),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&Ye===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:he,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:fe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(X=>X.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:V,decodeVideoTexture:Ee&&x.map.isVideoTexture===!0&&St.getTransfer(x.map.colorSpace)===Lt,decodeVideoTextureEmissive:Tt&&x.emissiveMap.isVideoTexture===!0&&St.getTransfer(x.emissiveMap.colorSpace)===Lt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Nn,flipSided:x.side===Li,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:H&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(H&&x.extensions.multiDraw===!0||ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function g(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)b.push(R),b.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(b,x),_(b,x)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function _(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let b=d[x.type],R;if(b){let A=Ur[b];R=Ey.clone(A.uniforms)}else R=x.uniforms;return R}function T(x,b){let R=u.get(b);return R!==void 0?++R.usedTimes:(R=new KC(r,b,x,n),c.push(R),u.set(b,R)),R}function y(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function M(){a.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:v,acquireProgram:T,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:M}}function tR(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function iR(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Yy(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function qy(){let r=[],e=0,t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function o(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function a(d,h,m,g,p,_){let v=r[e];return v===void 0?(v={id:d.id,object:d,geometry:h,material:m,materialVariant:o(d),groupOrder:g,renderOrder:d.renderOrder,z:p,group:_},r[e]=v):(v.id=d.id,v.object=d,v.geometry=h,v.material=m,v.materialVariant=o(d),v.groupOrder=g,v.renderOrder=d.renderOrder,v.z=p,v.group=_),e++,v}function l(d,h,m,g,p,_,v){v.reversedDepth===!0&&(p=-p);let T=a(d,h,m,g,p,_);m.transmission>0?i.push(T):m.transparent===!0?n.push(T):t.push(T)}function c(d,h,m,g,p,_){let v=a(d,h,m,g,p,_);m.transmission>0?i.unshift(v):m.transparent===!0?n.unshift(v):t.unshift(v)}function u(d,h){t.length>1&&t.sort(d||iR),i.length>1&&i.sort(h||Yy),n.length>1&&n.sort(h||Yy)}function f(){for(let d=e,h=r.length;d<h;d++){let m=r[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:f,sort:u}}function nR(){let r=new WeakMap;function e(i,n){let s=r.get(i),o;return s===void 0?(o=new qy,r.set(i,[o])):n>=s.length?(o=new qy,s.push(o)):o=s[n],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function rR(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ne,color:new $e};break;case"SpotLight":t={position:new ne,direction:new ne,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return r[e.id]=t,t}}}function sR(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var oR=0;function aR(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function lR(r){let e=new rR,t=sR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new ne,s=new Wt,o=new Wt;function a(c){let u=0,f=0,d=0,h=0,m=0,g=0,p=0,_=0,v=0,T=0,y=0,S=0,M=0,x=0,b=0,R=0;c.sort(aR);for(let N=0,O=c.length;N<O;N++){let L=c[N],B=L.color,G=L.intensity,Y=L.distance,U=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Js?U=L.shadow.map.texture:U=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=B.r*G,f+=B.g*G,d+=B.b*G;else if(L.isSunLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,P=t.get(L);P.shadowIntensity=J.intensity,P.shadowBias=J.bias,P.shadowNormalBias=J.normalBias,P.shadowRadius=J.radius,P.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[m]=P,i.sunShadowMap[m]=U;let se=J.getViewportCount();for(let fe=0;fe<se;fe++)i.sunShadowMatrix[g+fe]=J.getMatrix(fe),i.sunShadowCascade[g+fe]=J._cascadeData[fe];g+=se,m++}i.sun[h]=j,h++}else if(L.isDirectionalLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,P=t.get(L);P.shadowIntensity=J.intensity,P.shadowBias=J.bias,P.shadowNormalBias=J.normalBias,P.shadowRadius=J.radius,P.shadowMapSize=J.mapSize,i.directionalShadow[p]=P,i.directionalShadowMap[p]=U,i.directionalShadowMatrix[p]=L.shadow.matrix,S++}i.directional[p]=j,p++}else if(L.isSpotLight){let j=e.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(B).multiplyScalar(G),j.distance=Y,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,i.spot[v]=j;let J=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,J.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[v]=J.matrix,L.castShadow){let P=t.get(L);P.shadowIntensity=J.intensity,P.shadowBias=J.bias,P.shadowNormalBias=J.normalBias,P.shadowRadius=J.radius,P.shadowMapSize=J.mapSize,i.spotShadow[v]=P,i.spotShadowMap[v]=U,x++}v++}else if(L.isRectAreaLight){let j=e.get(L);j.color.copy(B).multiplyScalar(G),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),i.rectArea[T]=j,T++}else if(L.isPointLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let J=L.shadow,P=t.get(L);P.shadowIntensity=J.intensity,P.shadowBias=J.bias,P.shadowNormalBias=J.normalBias,P.shadowRadius=J.radius,P.shadowMapSize=J.mapSize,P.shadowCameraNear=J.camera.near,P.shadowCameraFar=J.camera.far,i.pointShadow[_]=P,i.pointShadowMap[_]=U,i.pointShadowMatrix[_]=L.shadow.matrix,M++}i.point[_]=j,_++}else if(L.isHemisphereLight){let j=e.get(L);j.skyColor.copy(L.color).multiplyScalar(G),j.groundColor.copy(L.groundColor).multiplyScalar(G),i.hemi[y]=j,y++}}T>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let A=i.hash;(A.sunLength!==h||A.directionalLength!==p||A.pointLength!==_||A.spotLength!==v||A.rectAreaLength!==T||A.hemiLength!==y||A.numSunShadows!==m||A.numDirectionalShadows!==S||A.numPointShadows!==M||A.numSpotShadows!==x||A.numSpotMaps!==b)&&(i.sun.length=h,i.directional.length=p,i.spot.length=v,i.rectArea.length=T,i.point.length=_,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-R,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=R,A.sunLength=h,A.directionalLength=p,A.pointLength=_,A.spotLength=v,A.rectAreaLength=T,A.hemiLength=y,A.numSunShadows=m,A.numDirectionalShadows=S,A.numPointShadows=M,A.numSpotShadows=x,A.numSpotMaps=b,i.version=oR++)}function l(c,u){let f=0,d=0,h=0,m=0,g=0,p=0,_=u.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let y=c[v];if(y.isSunLight){let S=i.sun[f];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(_),f++}else if(y.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(_),d++}else if(y.isSpotLight){let S=i.spot[m];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(_),S.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(_),m++}else if(y.isRectAreaLight){let S=i.rectArea[g];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(_),o.identity(),s.copy(y.matrixWorld),s.premultiply(_),o.extractRotation(s),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let S=i.point[h];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(_),h++}else if(y.isHemisphereLight){let S=i.hemi[p];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(_),p++}}}return{setup:a,setupView:l,state:i}}function Zy(r){let e=new lR(r),t=[],i=[],n=[];function s(f){u.camera=f,t.length=0,i.length=0,n.length=0}function o(f){f.isLightProbeGrid?n.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),n.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function cR(r){let e=new WeakMap;function t(n,s=0){let o=e.get(n),a;return o===void 0?(a=new Zy(r),e.set(n,[a])):s>=o.length?(a=new Zy(r),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var hR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fR=[new ne(1,0,0),new ne(-1,0,0),new ne(0,1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1)],dR=[new ne(0,-1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1),new ne(0,-1,0),new ne(0,-1,0)],$y=new Wt,Gc=new ne,bg=new ne;function pR(r,e,t){let i=new Ws,n=new pt,s=new pt,o=new Ot,a=new Qu,l=new ju,c={},u=t.maxTextureSize,f={[Dr]:Li,[Li]:Dr,[Nn]:Nn},d=new Lr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:hR,fragmentShader:uR}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let m=new hr;m.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Jt(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ic;let _=this.type;this.render=function(M,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===Gv&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ic);let R=r.getRenderTarget(),A=r.getActiveCubeFace(),N=r.getActiveMipmapLevel(),O=r.state;O.setBlending(Bo),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=_!==this.type;L&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(G=>G.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,G=M.length;B<G;B++){let Y=M[B],U=Y.shadow;if(U===void 0){Ke("WebGLShadowMap:",Y,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;n.copy(U.mapSize);let j=U.getFrameExtents();n.multiply(j),s.copy(U.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(s.x=Math.floor(u/j.x),n.x=s.x*j.x,U.mapSize.x=s.x),n.y>u&&(s.y=Math.floor(u/j.y),n.y=s.y*j.y,U.mapSize.y=s.y));let J=r.state.buffers.depth.getReversed();if(U.camera._reversedDepth=J,U.map===null||L===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Zs){if(Y.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Ln(n.x,n.y,{format:Js,type:pr,minFilter:Ii,magFilter:Ii,generateMipmaps:!1}),U.map.texture.name=Y.name+".shadowMap",U.map.depthTexture=new ls(n.x,n.y,Jn),U.map.depthTexture.name=Y.name+".shadowMapDepth",U.map.depthTexture.format=Rr,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=$t,U.map.depthTexture.magFilter=$t}else Y.isPointLight?(U.map=new Wc(n.x),U.map.depthTexture=new Sc(n.x,dr)):(U.map=new Ln(n.x,n.y),U.map.depthTexture=new ls(n.x,n.y,dr)),U.map.depthTexture.name=Y.name+".shadowMap",U.map.depthTexture.format=Rr,this.type===Ic?(U.map.depthTexture.compareFunction=J?ag:og,U.map.depthTexture.minFilter=Ii,U.map.depthTexture.magFilter=Ii):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=$t,U.map.depthTexture.magFilter=$t);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==n.x||U.map.height!==n.y)&&U.map.setSize(n.x,n.y);let P=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();Y.isPointLight!==!0&&U.updateMatrices(Y,b);let se=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:b.layers;for(let fe=0;fe<P;fe++){let Se=U.getCamera(fe);if(Y.isPointLight){let q=U.camera,pe=U.matrix,ve=Y.distance||q.far;ve!==q.far&&(q.far=ve,q.updateProjectionMatrix()),Gc.setFromMatrixPosition(Y.matrixWorld),q.position.copy(Gc),bg.copy(q.position),bg.add(fR[fe]),q.up.copy(dR[fe]),q.lookAt(bg),q.updateMatrixWorld(),pe.makeTranslation(-Gc.x,-Gc.y,-Gc.z),$y.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),U._frustum.setFromProjectionMatrix($y,q.coordinateSystem,q.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)r.setRenderTarget(U.map,fe),r.clear();else{fe===0&&(r.setRenderTarget(U.map),r.clear());let q=U.getViewport(fe);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),O.viewport(o)}i=U.getFrustum(fe),y(x,b,Se,Y,se,this.type)}U.isPointLightShadow!==!0&&this.type===Zs&&v(U,b),U.needsUpdate=!1}_=this.type,p.needsUpdate=!1,r.setRenderTarget(R,A,N)};function v(M,x){let b=e.update(g);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ln(n.x,n.y,{format:Js,type:pr}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(x,null,b,d,g,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(x,null,b,h,g,null)}function T(M,x,b,R){let A=null,N=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)A=N;else if(A=b.isPointLight===!0?l:a,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=A.uuid,L=x.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let G=B[L];G===void 0&&(G=A.clone(),B[L]=G,x.addEventListener("dispose",S)),A=G}if(A.visible=x.visible,A.wireframe=x.wireframe,R===Zs?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:f[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=r.properties.get(A);O.light=b}return A}function y(M,x,b,R,A,N){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===Zs)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let B=e.update(M),G=M.material;if(Array.isArray(G)){let Y=B.groups;for(let U=0,j=Y.length;U<j;U++){let J=Y[U],P=G[J.materialIndex];if(P&&P.visible){let se=T(M,P,R,N);M.onBeforeShadow(r,M,x,b,B,se,J),r.renderBufferDirect(b,null,B,se,M,J),M.onAfterShadow(r,M,x,b,B,se,J)}}}else if(G.visible){let Y=T(M,G,R,N);M.onBeforeShadow(r,M,x,b,B,Y,null),r.renderBufferDirect(b,null,B,Y,M,null),M.onAfterShadow(r,M,x,b,B,Y,null)}}let L=M.children;for(let B=0,G=L.length;B<G;B++)y(L[B],x,b,R,A,N)}function S(M){M.target.removeEventListener("dispose",S);for(let b in c){let R=c[b],A=M.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function mR(r,e){function t(){let F=!1,ae=new Ot,ee=null,I=new Ot(0,0,0,0);return{setMask:function(W){ee!==W&&!F&&(r.colorMask(W,W,W,W),ee=W)},setLocked:function(W){F=W},setClear:function(W,D,H,V,$){$===!0&&(W*=V,D*=V,H*=V),ae.set(W,D,H,V),I.equals(ae)===!1&&(r.clearColor(W,D,H,V),I.copy(ae))},reset:function(){F=!1,ee=null,I.set(-1,0,0,0)}}}function i(){let F=!1,ae=!1,ee=null,I=null,W=null;return{setReversed:function(D){if(ae!==D){let H=e.get("EXT_clip_control");D?H.clipControlEXT(H.LOWER_LEFT_EXT,H.ZERO_TO_ONE_EXT):H.clipControlEXT(H.LOWER_LEFT_EXT,H.NEGATIVE_ONE_TO_ONE_EXT),ae=D;let V=W;W=null,this.setClear(V)}},getReversed:function(){return ae},setTest:function(D){D?he(r.DEPTH_TEST):Ue(r.DEPTH_TEST)},setMask:function(D){ee!==D&&!F&&(r.depthMask(D),ee=D)},setFunc:function(D){if(ae&&(D=My[D]),I!==D){switch(D){case Uu:r.depthFunc(r.NEVER);break;case Bu:r.depthFunc(r.ALWAYS);break;case ku:r.depthFunc(r.LESS);break;case Oa:r.depthFunc(r.LEQUAL);break;case zu:r.depthFunc(r.EQUAL);break;case Vu:r.depthFunc(r.GEQUAL);break;case Gu:r.depthFunc(r.GREATER);break;case Hu:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}I=D}},setLocked:function(D){F=D},setClear:function(D){W!==D&&(W=D,ae&&(D=1-D),r.clearDepth(D))},reset:function(){F=!1,ee=null,I=null,W=null,ae=!1}}}function n(){let F=!1,ae=null,ee=null,I=null,W=null,D=null,H=null,V=null,$=null;return{setTest:function(oe){F||(oe?he(r.STENCIL_TEST):Ue(r.STENCIL_TEST))},setMask:function(oe){ae!==oe&&!F&&(r.stencilMask(oe),ae=oe)},setFunc:function(oe,X,de){(ee!==oe||I!==X||W!==de)&&(r.stencilFunc(oe,X,de),ee=oe,I=X,W=de)},setOp:function(oe,X,de){(D!==oe||H!==X||V!==de)&&(r.stencilOp(oe,X,de),D=oe,H=X,V=de)},setLocked:function(oe){F=oe},setClear:function(oe){$!==oe&&(r.clearStencil(oe),$=oe)},reset:function(){F=!1,ae=null,ee=null,I=null,W=null,D=null,H=null,V=null,$=null}}}let s=new t,o=new i,a=new n,l={},c=new WeakMap,u={},f={},d={},h=new WeakMap,m=[],g=null,p=!1,_=null,v=null,T=null,y=null,S=null,M=null,x=null,b=new $e(0,0,0),R=0,A=!1,N=null,O=null,L=null,B=null,G=null,Y=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,j=0,J=r.getParameter(r.VERSION);J.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(J)[1]),U=j>=1):J.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),U=j>=2);let P=null,se={},fe=r.getParameter(r.SCISSOR_BOX),Se=r.getParameter(r.VIEWPORT),q=new Ot().fromArray(fe),pe=new Ot().fromArray(Se);function ve(F,ae,ee,I){let W=new Uint8Array(4),D=r.createTexture();r.bindTexture(F,D),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let H=0;H<ee;H++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(ae,0,r.RGBA,1,1,I,0,r.RGBA,r.UNSIGNED_BYTE,W):r.texImage2D(ae+H,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,W);return D}let Me={};Me[r.TEXTURE_2D]=ve(r.TEXTURE_2D,r.TEXTURE_2D,1),Me[r.TEXTURE_CUBE_MAP]=ve(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[r.TEXTURE_2D_ARRAY]=ve(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Me[r.TEXTURE_3D]=ve(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(r.DEPTH_TEST),o.setFunc(Oa),Ye(!1),_t(Bm),he(r.CULL_FACE),at(Bo);function he(F){u[F]!==!0&&(r.enable(F),u[F]=!0)}function Ue(F){u[F]!==!1&&(r.disable(F),u[F]=!1)}function ot(F,ae){return F===r.FRAMEBUFFER?d[r.DRAW_FRAMEBUFFER]===ae&&d[r.READ_FRAMEBUFFER]===ae?!1:(r.bindFramebuffer(r.FRAMEBUFFER,ae),d[r.DRAW_FRAMEBUFFER]=ae,d[r.READ_FRAMEBUFFER]=ae,!0):d[F]===ae?!1:(r.bindFramebuffer(F,ae),d[F]=ae,!0)}function Ee(F){return F===r.FRAMEBUFFER&&(F=r.DRAW_FRAMEBUFFER),d[F]||null}function We(F,ae){let ee=m,I=!1;if(F){ee=h.get(ae),ee===void 0&&(ee=[],h.set(ae,ee));let W=F.textures;if(ee.length!==W.length||ee[0]!==r.COLOR_ATTACHMENT0){for(let D=0,H=W.length;D<H;D++)ee[D]=r.COLOR_ATTACHMENT0+D;ee.length=W.length,I=!0}}else ee[0]!==r.BACK&&(ee[0]=r.BACK,I=!0);I&&r.drawBuffers(ee)}function Fe(F){return g!==F?(r.useProgram(F),g=F,!0):!1}let Ae={[ko]:r.FUNC_ADD,[Wv]:r.FUNC_SUBTRACT,[Xv]:r.FUNC_REVERSE_SUBTRACT};Ae[Yv]=r.MIN,Ae[qv]=r.MAX;let Le={[Zv]:r.ZERO,[$v]:r.ONE,[Jv]:r.SRC_COLOR,[Gm]:r.SRC_ALPHA,[iy]:r.SRC_ALPHA_SATURATE,[ey]:r.DST_COLOR,[Qv]:r.DST_ALPHA,[Kv]:r.ONE_MINUS_SRC_COLOR,[Hm]:r.ONE_MINUS_SRC_ALPHA,[ty]:r.ONE_MINUS_DST_COLOR,[jv]:r.ONE_MINUS_DST_ALPHA,[ny]:r.CONSTANT_COLOR,[ry]:r.ONE_MINUS_CONSTANT_COLOR,[sy]:r.CONSTANT_ALPHA,[oy]:r.ONE_MINUS_CONSTANT_ALPHA};function at(F,ae,ee,I,W,D,H,V,$,oe){if(F===Bo){p===!0&&(Ue(r.BLEND),p=!1);return}if(p===!1&&(he(r.BLEND),p=!0),F!==Hv){if(F!==_||oe!==A){if((v!==ko||S!==ko)&&(r.blendEquation(r.FUNC_ADD),v=ko,S=ko),oe)switch(F){case Ya:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case km:r.blendFunc(r.ONE,r.ONE);break;case zm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Vm:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Je("WebGLState: Invalid blending: ",F);break}else switch(F){case Ya:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case km:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case zm:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vm:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",F);break}T=null,y=null,M=null,x=null,b.set(0,0,0),R=0,_=F,A=oe}return}W=W||ae,D=D||ee,H=H||I,(ae!==v||W!==S)&&(r.blendEquationSeparate(Ae[ae],Ae[W]),v=ae,S=W),(ee!==T||I!==y||D!==M||H!==x)&&(r.blendFuncSeparate(Le[ee],Le[I],Le[D],Le[H]),T=ee,y=I,M=D,x=H),(V.equals(b)===!1||$!==R)&&(r.blendColor(V.r,V.g,V.b,$),b.copy(V),R=$),_=F,A=!1}function te(F,ae){F.side===Nn?Ue(r.CULL_FACE):he(r.CULL_FACE);let ee=F.side===Li;ae&&(ee=!ee),Ye(ee),F.blending===Ya&&F.transparent===!1?at(Bo):at(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let I=F.stencilWrite;a.setTest(I),I&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ye(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?he(r.SAMPLE_ALPHA_TO_COVERAGE):Ue(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(F){N!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),N=F)}function _t(F){F!==zv?(he(r.CULL_FACE),F!==O&&(F===Bm?r.cullFace(r.BACK):F===Vv?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ue(r.CULL_FACE),O=F}function Tt(F){F!==L&&(U&&r.lineWidth(F),L=F)}function ye(F,ae,ee){F?(he(r.POLYGON_OFFSET_FILL),(B!==ae||G!==ee)&&(B=ae,G=ee,o.getReversed()&&(ae=-ae,ee=-ee),r.polygonOffset(ae,ee))):Ue(r.POLYGON_OFFSET_FILL)}function Ge(F){F?he(r.SCISSOR_TEST):Ue(r.SCISSOR_TEST)}function Qe(F){F===void 0&&(F=r.TEXTURE0+Y-1),P!==F&&(r.activeTexture(F),P=F)}function k(F,ae,ee){ee===void 0&&(P===null?ee=r.TEXTURE0+Y-1:ee=P);let I=se[ee];I===void 0&&(I={type:void 0,texture:void 0},se[ee]=I),(I.type!==F||I.texture!==ae)&&(P!==ee&&(r.activeTexture(ee),P=ee),r.bindTexture(F,ae||Me[F]),I.type=F,I.texture=ae)}function Ze(){let F=se[P];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Xe(){try{r.compressedTexImage2D(...arguments)}catch(F){Je("WebGLState:",F)}}function Be(){try{r.compressedTexImage3D(...arguments)}catch(F){Je("WebGLState:",F)}}function me(){try{r.texSubImage2D(...arguments)}catch(F){Je("WebGLState:",F)}}function je(){try{r.texSubImage3D(...arguments)}catch(F){Je("WebGLState:",F)}}function Ce(){try{r.compressedTexSubImage2D(...arguments)}catch(F){Je("WebGLState:",F)}}function Ne(){try{r.compressedTexSubImage3D(...arguments)}catch(F){Je("WebGLState:",F)}}function C(){try{r.texStorage2D(...arguments)}catch(F){Je("WebGLState:",F)}}function w(){try{r.texStorage3D(...arguments)}catch(F){Je("WebGLState:",F)}}function Z(){try{r.texImage2D(...arguments)}catch(F){Je("WebGLState:",F)}}function ue(){try{r.texImage3D(...arguments)}catch(F){Je("WebGLState:",F)}}function ce(F){return f[F]!==void 0?f[F]:r.getParameter(F)}function _e(F,ae){f[F]!==ae&&(r.pixelStorei(F,ae),f[F]=ae)}function xe(F){q.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),q.copy(F))}function K(F){pe.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),pe.copy(F))}function le(F,ae){let ee=c.get(ae);ee===void 0&&(ee=new WeakMap,c.set(ae,ee));let I=ee.get(F);I===void 0&&(I=r.getUniformBlockIndex(ae,F.name),r.uniformBlockBinding(ae,I,I),ee.set(F,I))}function ge(F,ae,ee){let W=c.get(ae).get(F);l[W]!==ee&&(r.bindBufferBase(r.UNIFORM_BUFFER,W,ee),l[W]=ee)}function be(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},f={},P=null,se={},d={},l={},h=new WeakMap,m=[],g=null,p=!1,_=null,v=null,T=null,y=null,S=null,M=null,x=null,b=new $e(0,0,0),R=0,A=!1,N=null,O=null,L=null,B=null,G=null,q.set(0,0,r.canvas.width,r.canvas.height),pe.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:he,disable:Ue,bindFramebuffer:ot,getBoundFramebuffer:Ee,drawBuffers:We,useProgram:Fe,setBlending:at,setMaterial:te,setFlipSided:Ye,setCullFace:_t,setLineWidth:Tt,setPolygonOffset:ye,setScissorTest:Ge,activeTexture:Qe,bindTexture:k,unbindTexture:Ze,compressedTexImage2D:Xe,compressedTexImage3D:Be,texImage2D:Z,texImage3D:ue,pixelStorei:_e,getParameter:ce,updateUBOMapping:le,uniformBlockBinding:ge,texStorage2D:C,texStorage3D:w,texSubImage2D:me,texSubImage3D:je,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Ne,scissor:xe,viewport:K,reset:be}}function gR(r,e,t,i,n,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,u=new WeakMap,f=new Set,d,h=new WeakMap,m=new Set,g=new FinalizationRegistry(C=>m.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,w){return p?new OffscreenCanvas(C,w):pc("canvas")}function v(C,w,Z){let ue=1,ce=Ne(C);if((ce.width>Z||ce.height>Z)&&(ue=Z/Math.max(ce.width,ce.height)),ue<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let _e=Math.floor(ue*ce.width),xe=Math.floor(ue*ce.height);d===void 0&&(d=_(_e,xe));let K=w?_(_e,xe):d;return K.width=_e,K.height=xe,K.getContext("2d").drawImage(C,0,0,_e,xe),Ke("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+_e+"x"+xe+")."),K}else return"data"in C&&Ke("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),C;return C}function T(C){return C.type===Jn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){r.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(C,w,Z,ue,ce,_e=!1){if(C!==null){if(r[C]!==void 0)return r[C];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let xe;ue&&(xe=e.get("EXT_texture_norm16"),xe||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=w;if(w===r.RED&&(Z===r.FLOAT&&(K=r.R32F),Z===r.HALF_FLOAT&&(K=r.R16F),Z===r.UNSIGNED_BYTE&&(K=r.R8),Z===r.UNSIGNED_SHORT&&xe&&(K=xe.R16_EXT),Z===r.SHORT&&xe&&(K=xe.R16_SNORM_EXT)),w===r.RED_INTEGER&&(Z===r.UNSIGNED_BYTE&&(K=r.R8UI),Z===r.UNSIGNED_SHORT&&(K=r.R16UI),Z===r.UNSIGNED_INT&&(K=r.R32UI),Z===r.BYTE&&(K=r.R8I),Z===r.SHORT&&(K=r.R16I),Z===r.INT&&(K=r.R32I)),w===r.RG&&(Z===r.FLOAT&&(K=r.RG32F),Z===r.HALF_FLOAT&&(K=r.RG16F),Z===r.UNSIGNED_BYTE&&(K=r.RG8),Z===r.UNSIGNED_SHORT&&xe&&(K=xe.RG16_EXT),Z===r.SHORT&&xe&&(K=xe.RG16_SNORM_EXT)),w===r.RG_INTEGER&&(Z===r.UNSIGNED_BYTE&&(K=r.RG8UI),Z===r.UNSIGNED_SHORT&&(K=r.RG16UI),Z===r.UNSIGNED_INT&&(K=r.RG32UI),Z===r.BYTE&&(K=r.RG8I),Z===r.SHORT&&(K=r.RG16I),Z===r.INT&&(K=r.RG32I)),w===r.RGB_INTEGER&&(Z===r.UNSIGNED_BYTE&&(K=r.RGB8UI),Z===r.UNSIGNED_SHORT&&(K=r.RGB16UI),Z===r.UNSIGNED_INT&&(K=r.RGB32UI),Z===r.BYTE&&(K=r.RGB8I),Z===r.SHORT&&(K=r.RGB16I),Z===r.INT&&(K=r.RGB32I)),w===r.RGBA_INTEGER&&(Z===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),Z===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),Z===r.UNSIGNED_INT&&(K=r.RGBA32UI),Z===r.BYTE&&(K=r.RGBA8I),Z===r.SHORT&&(K=r.RGBA16I),Z===r.INT&&(K=r.RGBA32I)),w===r.RGB&&(Z===r.UNSIGNED_SHORT&&xe&&(K=xe.RGB16_EXT),Z===r.SHORT&&xe&&(K=xe.RGB16_SNORM_EXT),Z===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),Z===r.UNSIGNED_INT_10F_11F_11F_REV&&(K=r.R11F_G11F_B10F)),w===r.RGBA){let le=_e?dc:St.getTransfer(ce);Z===r.FLOAT&&(K=r.RGBA32F),Z===r.HALF_FLOAT&&(K=r.RGBA16F),Z===r.UNSIGNED_BYTE&&(K=le===Lt?r.SRGB8_ALPHA8:r.RGBA8),Z===r.UNSIGNED_SHORT&&xe&&(K=xe.RGBA16_EXT),Z===r.SHORT&&xe&&(K=xe.RGBA16_SNORM_EXT),Z===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),Z===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(C,w){let Z;return C?w===null||w===dr||w===zo?Z=r.DEPTH24_STENCIL8:w===Jn?Z=r.DEPTH32F_STENCIL8:w===qa&&(Z=r.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===dr||w===zo?Z=r.DEPTH_COMPONENT24:w===Jn?Z=r.DEPTH_COMPONENT32F:w===qa&&(Z=r.DEPTH_COMPONENT16),Z}function b(C,w){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==$t&&C.minFilter!==Ii?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function R(C){let w=new WeakRef(C);i.get(C).__ref=w,m.add(w),g.register(C,w,w)}function A(C){let w=i.get(C).__ref;w!==void 0&&(m.delete(w),g.unregister(w))}function N(C){L(C.target)}function O(C){B(C.target)}function L(C){C.removeEventListener("dispose",N),A(C),Y(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&f.delete(C)}function B(C){C.removeEventListener("dispose",O),A(C),j(C)}function G(){for(let C of m){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?B(w):L(w))}m.clear(),f.clear()}function Y(C){let w=i.get(C);if(w.__webglInit===void 0)return;let Z=C.source,ue=h.get(Z);if(ue){let ce=ue[w.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&U(C),Object.keys(ue).length===0&&h.delete(Z)}i.remove(C)}function U(C){let w=i.get(C);r.deleteTexture(w.__webglTexture);let Z=C.source,ue=h.get(Z);delete ue[w.__cacheKey],o.memory.textures--}function j(C){let w=i.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Z=C.depthTexture;if(Z&&Z.renderTarget===C&&L(Z),C.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(w.__webglFramebuffer[ce]))for(let _e=0;_e<w.__webglFramebuffer[ce].length;_e++)r.deleteFramebuffer(w.__webglFramebuffer[ce][_e]);else r.deleteFramebuffer(w.__webglFramebuffer[ce]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[ce])}else{if(Array.isArray(w.__webglFramebuffer))for(let ce=0;ce<w.__webglFramebuffer.length;ce++)r.deleteFramebuffer(w.__webglFramebuffer[ce]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ce=0;ce<w.__webglColorRenderbuffer.length;ce++)w.__webglColorRenderbuffer[ce]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[ce]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ue=C.textures;for(let ce=0,_e=ue.length;ce<_e;ce++){let xe=i.get(ue[ce]);xe.__webglTexture&&(r.deleteTexture(xe.__webglTexture),o.memory.textures--),i.remove(ue[ce])}i.remove(C)}let J=0;function P(){J=0}function se(){return J}function fe(C){J=C}function Se(){let C=J;return C>=n.maxTextures&&Ke("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),J+=1,C}function q(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function pe(C,w){let Z=i.get(C);if(C.isVideoTexture&&je(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Z.__version!==C.version){let ue=C.image;if(ue===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{at(Z,C,w);return}}else C.isExternalTexture&&(Z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,Z.__webglTexture,r.TEXTURE0+w)}function ve(C,w){let Z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){at(Z,C,w);return}else C.isExternalTexture&&(Z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,Z.__webglTexture,r.TEXTURE0+w)}function Me(C,w){let Z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){at(Z,C,w);return}t.bindTexture(r.TEXTURE_3D,Z.__webglTexture,r.TEXTURE0+w)}function he(C,w){let Z=i.get(C);if(C.version>0&&Z.__version!==C.version){te(Z,C,w);return}t.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture,r.TEXTURE0+w)}let Ue={[Gs]:r.REPEAT,[Cr]:r.CLAMP_TO_EDGE,[Wu]:r.MIRRORED_REPEAT},ot={[$t]:r.NEAREST,[pf]:r.NEAREST_MIPMAP_NEAREST,[Qm]:r.NEAREST_MIPMAP_LINEAR,[Ii]:r.LINEAR,[cy]:r.LINEAR_MIPMAP_NEAREST,[fr]:r.LINEAR_MIPMAP_LINEAR},Ee={[dy]:r.NEVER,[lg]:r.ALWAYS,[py]:r.LESS,[og]:r.LEQUAL,[my]:r.EQUAL,[ag]:r.GEQUAL,[gy]:r.GREATER,[_y]:r.NOTEQUAL};function We(C,w){let Z=w.magFilter,ue=w.minFilter;if(w.type===Jn&&w.format!==Rr&&w.format!==Or&&e.has("OES_texture_float_linear")===!1&&((Z!==$t||ue!==$t&&ue!==pf)&&qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=$t,ue=ue!==$t&&ue!==Ii&&w.mipmaps.length>0?pf:$t),r.texParameteri(C,r.TEXTURE_WRAP_S,Ue[w.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,Ue[w.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,Ue[w.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,ot[Z]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,ot[ue]),w.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,Ee[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===$t||w.minFilter!==Qm&&w.minFilter!==fr||w.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let ce=e.get("EXT_texture_filter_anisotropic");r.texParameterf(C,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Fe(C,w){let Z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",N),R(w));let ue=w.source,ce=h.get(ue);ce===void 0&&(ce={},h.set(ue,ce));let _e=q(w);if(_e!==C.__cacheKey){ce[_e]===void 0&&(ce[_e]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ce[_e].usedTimes++;let xe=ce[C.__cacheKey];xe!==void 0&&(ce[C.__cacheKey].usedTimes--,xe.usedTimes===0&&U(w)),C.__cacheKey=_e,C.__webglTexture=ce[_e].texture}return Z}function Ae(C,w,Z){return Math.floor(Math.floor(C/Z)/w)}function Le(C,w,Z,ue){let _e=C.updateRanges;if(_e.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,Z,ue,w.data);else{_e.sort((be,F)=>be.start-F.start);let xe=0;for(let be=1;be<_e.length;be++){let F=_e[xe],ae=_e[be],ee=F.start+F.count,I=Ae(ae.start,w.width,4),W=Ae(F.start,w.width,4);ae.start<=ee+1&&I===W&&Ae(ae.start+ae.count-1,w.width,4)===I?F.count=Math.max(F.count,ae.start+ae.count-F.start):(++xe,_e[xe]=ae)}_e.length=xe+1;let K=t.getParameter(r.UNPACK_ROW_LENGTH),le=t.getParameter(r.UNPACK_SKIP_PIXELS),ge=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let be=0,F=_e.length;be<F;be++){let ae=_e[be],ee=Math.floor(ae.start/4),I=Math.ceil(ae.count/4),W=ee%w.width,D=Math.floor(ee/w.width),H=I,V=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,W),t.pixelStorei(r.UNPACK_SKIP_ROWS,D),t.texSubImage2D(r.TEXTURE_2D,0,W,D,H,V,Z,ue,w.data)}C.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,K),t.pixelStorei(r.UNPACK_SKIP_PIXELS,le),t.pixelStorei(r.UNPACK_SKIP_ROWS,ge)}}function at(C,w,Z){let ue=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ue=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ue=r.TEXTURE_3D);let ce=Fe(C,w),_e=w.source;t.bindTexture(ue,C.__webglTexture,r.TEXTURE0+Z);let xe=i.get(_e);if(_e.version!==xe.__version||ce===!0){if(t.activeTexture(r.TEXTURE0+Z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let V=St.getPrimaries(St.workingColorSpace),$=w.colorSpace===mr?null:St.getPrimaries(w.colorSpace),oe=w.colorSpace===mr||V===$?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment);let le=v(w.image,!1,n.maxTextureSize);le=Ce(w,le);let ge=s.convert(w.format,w.colorSpace),be=s.convert(w.type),F=M(w.internalFormat,ge,be,w.normalized,w.colorSpace,w.isVideoTexture);We(ue,w);let ae,ee=w.mipmaps,I=w.isVideoTexture!==!0,W=xe.__version===void 0||ce===!0,D=_e.dataReady,H=b(w,le);if(w.isDepthTexture)F=x(w.format===Or,w.type),W&&(I?t.texStorage2D(r.TEXTURE_2D,1,F,le.width,le.height):t.texImage2D(r.TEXTURE_2D,0,F,le.width,le.height,0,ge,be,null));else if(w.isDataTexture)if(ee.length>0){I&&W&&t.texStorage2D(r.TEXTURE_2D,H,F,ee[0].width,ee[0].height);for(let V=0,$=ee.length;V<$;V++)ae=ee[V],I?D&&t.texSubImage2D(r.TEXTURE_2D,V,0,0,ae.width,ae.height,ge,be,ae.data):t.texImage2D(r.TEXTURE_2D,V,F,ae.width,ae.height,0,ge,be,ae.data);w.generateMipmaps=!1}else I?(W&&t.texStorage2D(r.TEXTURE_2D,H,F,le.width,le.height),D&&Le(w,le,ge,be)):t.texImage2D(r.TEXTURE_2D,0,F,le.width,le.height,0,ge,be,le.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){I&&W&&t.texStorage3D(r.TEXTURE_2D_ARRAY,H,F,ee[0].width,ee[0].height,le.depth);for(let V=0,$=ee.length;V<$;V++)if(ae=ee[V],w.format!==On)if(ge!==null)if(I){if(D)if(w.layerUpdates.size>0){let oe=gg(ae.width,ae.height,w.format,w.type);for(let X of w.layerUpdates){let de=ae.data.subarray(X*oe/ae.data.BYTES_PER_ELEMENT,(X+1)*oe/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,V,0,0,X,ae.width,ae.height,1,ge,de)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,V,0,0,0,ae.width,ae.height,le.depth,ge,ae.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,V,F,ae.width,ae.height,le.depth,0,ae.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?D&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,V,0,0,0,ae.width,ae.height,le.depth,ge,be,ae.data):t.texImage3D(r.TEXTURE_2D_ARRAY,V,F,ae.width,ae.height,le.depth,0,ge,be,ae.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{I&&W&&t.texStorage2D(r.TEXTURE_2D,H,F,ee[0].width,ee[0].height);for(let V=0,$=ee.length;V<$;V++)ae=ee[V],w.format!==On?ge!==null?I?D&&t.compressedTexSubImage2D(r.TEXTURE_2D,V,0,0,ae.width,ae.height,ge,ae.data):t.compressedTexImage2D(r.TEXTURE_2D,V,F,ae.width,ae.height,0,ae.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?D&&t.texSubImage2D(r.TEXTURE_2D,V,0,0,ae.width,ae.height,ge,be,ae.data):t.texImage2D(r.TEXTURE_2D,V,F,ae.width,ae.height,0,ge,be,ae.data)}else if(w.isDataArrayTexture)if(I){if(W&&t.texStorage3D(r.TEXTURE_2D_ARRAY,H,F,le.width,le.height,le.depth),D)if(w.layerUpdates.size>0){let V=gg(le.width,le.height,w.format,w.type);for(let $ of w.layerUpdates){let oe=le.data.subarray($*V/le.data.BYTES_PER_ELEMENT,($+1)*V/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,$,le.width,le.height,1,ge,be,oe)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,ge,be,le.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,F,le.width,le.height,le.depth,0,ge,be,le.data);else if(w.isData3DTexture)I?(W&&t.texStorage3D(r.TEXTURE_3D,H,F,le.width,le.height,le.depth),D&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,ge,be,le.data)):t.texImage3D(r.TEXTURE_3D,0,F,le.width,le.height,le.depth,0,ge,be,le.data);else if(w.isFramebufferTexture){if(W)if(I)t.texStorage2D(r.TEXTURE_2D,H,F,le.width,le.height);else{let V=le.width,$=le.height;for(let oe=0;oe<H;oe++)t.texImage2D(r.TEXTURE_2D,oe,F,V,$,0,ge,be,null),V>>=1,$>>=1}}else if(w.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let V=r.canvas;if(V.getAttribute("content")!=="drawable"&&V.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==V){V.appendChild(le),f.add(w),V.onpaint=de=>{let Ie=de.changedElements;for(let Re of f)Ie.includes(Re.image)&&(Re.needsUpdate=!0)},V.requestPaint();return}let $;try{$=V.getElementImageDefaultSize(le)}catch(de){if(de.name!=="InvalidStateError")throw de;V.requestPaint();return}let oe=Math.ceil($.width),X=Math.ceil($.height);if(oe===0||X===0)return;(W||C.__width!==oe||C.__height!==X)&&(t.texImage2D(r.TEXTURE_2D,0,r.RGBA8,oe,X,0,r.RGBA,r.UNSIGNED_BYTE,null),C.__width=oe,C.__height=X),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,le,{width:oe,height:X}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ee.length>0){if(I&&W){let V=Ne(ee[0]);t.texStorage2D(r.TEXTURE_2D,H,F,V.width,V.height)}for(let V=0,$=ee.length;V<$;V++)ae=ee[V],I?D&&t.texSubImage2D(r.TEXTURE_2D,V,0,0,ge,be,ae):t.texImage2D(r.TEXTURE_2D,V,F,ge,be,ae);w.generateMipmaps=!1}else if(I){if(W){let V=Ne(le);t.texStorage2D(r.TEXTURE_2D,H,F,V.width,V.height)}D&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ge,be,le)}else t.texImage2D(r.TEXTURE_2D,0,F,ge,be,le);T(w)&&w.mipmapsAutoUpdate===!0&&y(ue),xe.__version=_e.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function te(C,w,Z){if(w.image.length!==6)return;let ue=Fe(C,w),ce=w.source;t.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+Z);let _e=i.get(ce);if(ce.version!==_e.__version||ue===!0){t.activeTexture(r.TEXTURE0+Z);let xe=St.getPrimaries(St.workingColorSpace),K=w.colorSpace===mr?null:St.getPrimaries(w.colorSpace),le=w.colorSpace===mr||xe===K?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let ge=w.isCompressedTexture||w.image[0].isCompressedTexture,be=w.image[0]&&w.image[0].isDataTexture,F=[];for(let X=0;X<6;X++)!ge&&!be?F[X]=v(w.image[X],!0,n.maxCubemapSize):F[X]=be?w.image[X].image:w.image[X],F[X]=Ce(w,F[X]);let ae=F[0],ee=s.convert(w.format,w.colorSpace),I=s.convert(w.type),W=M(w.internalFormat,ee,I,w.normalized,w.colorSpace),D=w.isVideoTexture!==!0,H=_e.__version===void 0||ue===!0,V=ce.dataReady,$=b(w,ae);We(r.TEXTURE_CUBE_MAP,w);let oe;if(w.isDepthTexture){if(W=x(w.format===Or,w.type),H)if(D)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,W,ae.width,ae.height);else for(let X=0;X<6;X++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,W,ae.width,ae.height,0,ee,I,null)}else if(ge){D&&H&&t.texStorage2D(r.TEXTURE_CUBE_MAP,$,W,ae.width,ae.height);for(let X=0;X<6;X++){oe=F[X].mipmaps;for(let de=0;de<oe.length;de++){let Ie=oe[de];w.format!==On?ee!==null?D?V&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,de,0,0,Ie.width,Ie.height,ee,Ie.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,de,W,Ie.width,Ie.height,0,Ie.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?V&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,de,0,0,Ie.width,Ie.height,ee,I,Ie.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,de,W,Ie.width,Ie.height,0,ee,I,Ie.data)}}}else{if(oe=w.mipmaps,D&&H){oe.length>0&&$++;let X=Ne(F[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,$,W,X.width,X.height)}for(let X=0;X<6;X++)if(be){D?V&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,F[X].width,F[X].height,ee,I,F[X].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,W,F[X].width,F[X].height,0,ee,I,F[X].data);for(let de=0;de<oe.length;de++){let Re=oe[de].image[X].image;D?V&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,de+1,0,0,Re.width,Re.height,ee,I,Re.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,de+1,W,Re.width,Re.height,0,ee,I,Re.data)}}else{D?V&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,ee,I,F[X]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,W,ee,I,F[X]);for(let de=0;de<oe.length;de++){let Ie=oe[de];D?V&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,de+1,0,0,ee,I,Ie.image[X]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+X,de+1,W,ee,I,Ie.image[X])}}}T(w)&&w.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),_e.__version=ce.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Ye(C,w,Z,ue,ce,_e){let xe=s.convert(Z.format,Z.colorSpace),K=s.convert(Z.type),le=M(Z.internalFormat,xe,K,Z.normalized,Z.colorSpace),ge=i.get(w),be=i.get(Z);if(be.__renderTarget=w,!ge.__hasExternalTextures){let F=Math.max(1,w.width>>_e),ae=Math.max(1,w.height>>_e);ce===r.TEXTURE_3D||ce===r.TEXTURE_2D_ARRAY?t.texImage3D(ce,_e,le,F,ae,w.depth,0,xe,K,null):t.texImage2D(ce,_e,le,F,ae,0,xe,K,null)}t.bindFramebuffer(r.FRAMEBUFFER,C),me(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ue,ce,be.__webglTexture,0,Be(w)):(ce===r.TEXTURE_2D||ce>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ue,ce,be.__webglTexture,_e),t.bindFramebuffer(r.FRAMEBUFFER,null)}function _t(C,w,Z){if(r.bindRenderbuffer(r.RENDERBUFFER,C),w.depthBuffer){let ue=w.depthTexture,ce=ue&&ue.isDepthTexture?ue.type:null,_e=x(w.stencilBuffer,ce),xe=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;me(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Be(w),_e,w.width,w.height):Z?r.renderbufferStorageMultisample(r.RENDERBUFFER,Be(w),_e,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,_e,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,xe,r.RENDERBUFFER,C)}else{let ue=w.textures;for(let ce=0;ce<ue.length;ce++){let _e=ue[ce],xe=s.convert(_e.format,_e.colorSpace),K=s.convert(_e.type),le=M(_e.internalFormat,xe,K,_e.normalized,_e.colorSpace);me(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Be(w),le,w.width,w.height):Z?r.renderbufferStorageMultisample(r.RENDERBUFFER,Be(w),le,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,le,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Tt(C,w,Z){let ue=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=i.get(w.depthTexture);ce.__renderTarget=w;let _e=ue?w.depthTexture.image[0]:w.depthTexture.image;(!ce.__webglTexture||_e.width!==w.width||_e.height!==w.height)&&(_e.width=w.width,_e.height=w.height,w.depthTexture.needsUpdate=!0),ue?he(w.depthTexture,0):pe(w.depthTexture,0);let xe=ce.__webglTexture,K=Be(w),le=ue?r.TEXTURE_CUBE_MAP_POSITIVE_X+Z:r.TEXTURE_2D,ge=w.depthTexture.format===Or?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===Rr)me(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ge,le,xe,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,ge,le,xe,0);else if(w.depthTexture.format===Or)me(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ge,le,xe,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,ge,le,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(C){let w=i.get(C),Z=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let ue=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ue){let ce=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ue.removeEventListener("dispose",ce)};ue.addEventListener("dispose",ce),w.__depthDisposeCallback=ce}w.__boundDepthTexture=ue}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(Z)for(let ue=0;ue<6;ue++)Tt(w.__webglFramebuffer[ue],C,ue);else C.texture.mipmaps.length>0?Tt(w.__webglFramebuffer[0],C,0):Tt(w.__webglFramebuffer,C,0);else if(Z){w.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[ue]),w.__webglDepthbuffer[ue]===void 0)w.__webglDepthbuffer[ue]=r.createRenderbuffer(),_t(w.__webglDepthbuffer[ue],C,!1);else{let ce=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_e=w.__webglDepthbuffer[ue];r.bindRenderbuffer(r.RENDERBUFFER,_e),r.framebufferRenderbuffer(r.FRAMEBUFFER,ce,r.RENDERBUFFER,_e)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),_t(w.__webglDepthbuffer,C,!1);else{let ce=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_e=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,_e),r.framebufferRenderbuffer(r.FRAMEBUFFER,ce,r.RENDERBUFFER,_e)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ge(C,w,Z){let ue=i.get(C);w!==void 0&&Ye(ue.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Z!==void 0&&ye(C)}function Qe(C){let w=C.texture,Z=i.get(C),ue=i.get(w);C.addEventListener("dispose",O),R(C);let ce=C.textures,_e=C.isWebGLCubeRenderTarget===!0,xe=ce.length>1;if(xe||(ue.__webglTexture===void 0&&(ue.__webglTexture=r.createTexture()),ue.__version=w.version,o.memory.textures++),_e){Z.__webglFramebuffer=[];for(let K=0;K<6;K++)if(w.mipmaps.length>0){Z.__webglFramebuffer[K]=[];for(let le=0;le<w.mipmaps.length;le++)Z.__webglFramebuffer[K][le]=r.createFramebuffer()}else Z.__webglFramebuffer[K]=r.createFramebuffer()}else{if(w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let K=0;K<w.mipmaps.length;K++)Z.__webglFramebuffer[K]=r.createFramebuffer()}else Z.__webglFramebuffer=r.createFramebuffer();if(xe)for(let K=0,le=ce.length;K<le;K++){let ge=i.get(ce[K]);ge.__webglTexture===void 0&&(ge.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&me(C)===!1){Z.__webglMultisampledFramebuffer=r.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let K=0;K<ce.length;K++){let le=ce[K];Z.__webglColorRenderbuffer[K]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Z.__webglColorRenderbuffer[K]);let ge=s.convert(le.format,le.colorSpace),be=s.convert(le.type),F=M(le.internalFormat,ge,be,le.normalized,le.colorSpace,C.isXRRenderTarget===!0),ae=Be(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,ae,F,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+K,r.RENDERBUFFER,Z.__webglColorRenderbuffer[K])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(Z.__webglDepthRenderbuffer=r.createRenderbuffer(),_t(Z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(_e){t.bindTexture(r.TEXTURE_CUBE_MAP,ue.__webglTexture),We(r.TEXTURE_CUBE_MAP,w);for(let K=0;K<6;K++)if(w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)Ye(Z.__webglFramebuffer[K][le],C,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+K,le);else Ye(Z.__webglFramebuffer[K],C,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);T(w)?y(r.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let K=0,le=ce.length;K<le;K++){let ge=ce[K],be=i.get(ge),F=r.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(F=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(F,be.__webglTexture),We(F,ge),Ye(Z.__webglFramebuffer,C,ge,r.COLOR_ATTACHMENT0+K,F,0),T(ge)&&y(F)}t.unbindTexture()}else{let K=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(K,ue.__webglTexture),We(K,w),w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)Ye(Z.__webglFramebuffer[le],C,w,r.COLOR_ATTACHMENT0,K,le);else Ye(Z.__webglFramebuffer,C,w,r.COLOR_ATTACHMENT0,K,0);T(w)?y(K):w.mipmaps.length>0&&r.texParameteri(K,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ye(C)}function k(C){let w=C.textures;for(let Z=0,ue=w.length;Z<ue;Z++){let ce=w[Z];if(T(ce)&&ce.mipmapsAutoUpdate===!0){let _e=S(C),xe=i.get(ce).__webglTexture;t.bindTexture(_e,xe),y(_e),t.unbindTexture()}}}let Ze=[];function Xe(C){if(C.samples>0){if(me(C)===!1){let w=C.textures,Z=C.width,ue=C.height,ce=r.COLOR_BUFFER_BIT,_e=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xe=i.get(C),K=w.length>1;if(K)for(let ge=0;ge<w.length;ge++)t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ge=0;ge<w.length;ge++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ce|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ce|=r.STENCIL_BUFFER_BIT)),K){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,xe.__webglColorRenderbuffer[ge]);let be=i.get(w[ge]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,be,0)}r.blitFramebuffer(0,0,Z,ue,0,0,Z,ue,ce,r.NEAREST),l===!0&&(Ze.length=0,Ze.push(r.COLOR_ATTACHMENT0+ge),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ze.push(_e),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ze))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),K)for(let ge=0;ge<w.length;ge++){t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.RENDERBUFFER,xe.__webglColorRenderbuffer[ge]);let be=i.get(w[ge]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,xe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ge,r.TEXTURE_2D,be,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function Be(C){return Math.min(n.maxSamples,C.samples)}function me(C){let w=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function je(C){let w=o.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function Ce(C,w){let Z=C.colorSpace,ue=C.format,ce=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Z!==fc&&Z!==mr&&(St.getTransfer(Z)===Lt?(ue!==On||ce!==xn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",Z)),w}function Ne(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Se,this.resetTextureUnits=P,this.getTextureUnits=se,this.setTextureUnits=fe,this.setTexture2D=pe,this.setTexture2DArray=ve,this.setTexture3D=Me,this.setTextureCube=he,this.rebindTextures=Ge,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=Ye,this.useMultisampledRTT=me,this.dispose=G}function _R(r,e){function t(i,n=mr){let s,o=St.getTransfer(n);if(i===xn)return r.UNSIGNED_BYTE;if(i===gf)return r.UNSIGNED_SHORT_4_4_4_4;if(i===_f)return r.UNSIGNED_SHORT_5_5_5_1;if(i===tg)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===ig)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===jm)return r.BYTE;if(i===eg)return r.SHORT;if(i===qa)return r.UNSIGNED_SHORT;if(i===mf)return r.INT;if(i===dr)return r.UNSIGNED_INT;if(i===Jn)return r.FLOAT;if(i===pr)return r.HALF_FLOAT;if(i===ng)return r.ALPHA;if(i===rg)return r.RGB;if(i===On)return r.RGBA;if(i===Rr)return r.DEPTH_COMPONENT;if(i===Or)return r.DEPTH_STENCIL;if(i===sg)return r.RED;if(i===xf)return r.RED_INTEGER;if(i===Js)return r.RG;if(i===vf)return r.RG_INTEGER;if(i===yf)return r.RGBA_INTEGER;if(i===Oc||i===Fc||i===Uc||i===Bc)if(o===Lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Oc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Uc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Oc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Uc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sf||i===Mf||i===bf||i===wf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Sf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tf||i===Ef||i===Af||i===Cf||i===Rf||i===kc||i===Pf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Tf||i===Ef)return o===Lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Af)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Cf)return s.COMPRESSED_R11_EAC;if(i===Rf)return s.COMPRESSED_SIGNED_R11_EAC;if(i===kc)return s.COMPRESSED_RG11_EAC;if(i===Pf)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===If||i===Lf||i===Df||i===Nf||i===Of||i===Ff||i===Uf||i===Bf||i===kf||i===zf||i===Vf||i===Gf||i===Hf||i===Wf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===If)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lf)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Df)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nf)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Of)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ff)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uf)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bf)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kf)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zf)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vf)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gf)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hf)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wf)return o===Lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xf||i===Yf||i===qf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Xf)return o===Lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zf||i===$f||i===zc||i===Jf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Zf)return s.COMPRESSED_RED_RGTC1_EXT;if(i===$f)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zo?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var xR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ig=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Mc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Lr({vertexShader:xR,fragmentShader:vR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Jt(new cs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lg=class extends Pr{constructor(e,t){super();let i=this,n=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,m=null,g=typeof XRWebGLBinding<"u",p=new Ig,_={},v=t.getContextAttributes(),T=null,y=null,S=[],M=[],x=new pt,b=null,R=null,A=new an;A.viewport=new Ot;let N=new an;N.viewport=new Ot;let O=[A,N],L=new ff,B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let pe=S[q];return pe===void 0&&(pe=new za,S[q]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(q){let pe=S[q];return pe===void 0&&(pe=new za,S[q]=pe),pe.getGripSpace()},this.getHand=function(q){let pe=S[q];return pe===void 0&&(pe=new za,S[q]=pe),pe.getHandSpace()};function Y(q){let pe=M.indexOf(q.inputSource);if(pe===-1)return;let ve=S[pe];ve!==void 0&&(ve.update(q.inputSource,q.frame,c||o),ve.dispatchEvent({type:q.type,data:q.inputSource}))}function U(){n.removeEventListener("select",Y),n.removeEventListener("selectstart",Y),n.removeEventListener("selectend",Y),n.removeEventListener("squeeze",Y),n.removeEventListener("squeezestart",Y),n.removeEventListener("squeezeend",Y),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",j);for(let q=0;q<S.length;q++){let pe=M[q];pe!==null&&(M[q]=null,S[q].disconnect(pe))}B=null,G=null,p.reset();for(let q in _)delete _[q];if(e.setRenderTarget(T),h=null,d=null,f=null,n=null,y=null,Se.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),R!==null){let q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(n,t)),f},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(T=e.getRenderTarget(),n.addEventListener("select",Y),n.addEventListener("selectstart",Y),n.addEventListener("selectend",Y),n.addEventListener("squeeze",Y),n.addEventListener("squeezestart",Y),n.addEventListener("squeezeend",Y),n.addEventListener("end",U),n.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Me=null,he=null;v.depth&&(he=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=v.stencil?Or:Rr,Me=v.stencil?zo:dr);let Ue={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Ue),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ln(d.textureWidth,d.textureHeight,{format:On,type:xn,depthTexture:new ls(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(n,t,ve),n.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Ln(h.framebufferWidth,h.framebufferHeight,{format:On,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Se.setContext(n),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(q){for(let pe=0;pe<q.removed.length;pe++){let ve=q.removed[pe],Me=M.indexOf(ve);Me>=0&&(M[Me]=null,S[Me].disconnect(ve))}for(let pe=0;pe<q.added.length;pe++){let ve=q.added[pe],Me=M.indexOf(ve);if(Me===-1){for(let Ue=0;Ue<S.length;Ue++)if(Ue>=M.length){M.push(ve),Me=Ue;break}else if(M[Ue]===null){M[Ue]=ve,Me=Ue;break}if(Me===-1)break}let he=S[Me];he&&he.connect(ve)}}function J(q,pe){pe===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(pe.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let pe=q.near,ve=q.far;p.texture!==null&&(p.depthNear>0&&(pe=p.depthNear),p.depthFar>0&&(ve=p.depthFar)),L.near=N.near=A.near=pe,L.far=N.far=A.far=ve,(B!==L.near||G!==L.far)&&(n.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,G=L.far),L.layers.mask=q.layers.mask|6,A.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let Me=q.parent,he=L.cameras;J(L,Me);for(let Ue=0;Ue<he.length;Ue++)J(he[Ue],Me);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),P(q,L,Me)};function P(q,pe,ve){ve===null?q.matrix.copy(pe.matrixWorld):(q.matrix.copy(ve.matrixWorld),q.matrix.invert(),q.matrix.multiply(pe.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(pe.projectionMatrix),q.projectionMatrixInverse.copy(pe.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ba*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(q){return _[q]};let se=null;function fe(q,pe){if(u=pe.getViewerPose(c||o),m=pe,u!==null){let ve=u.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let Me=!1;ve.length!==L.cameras.length&&(L.cameras.length=0,Me=!0);for(let Ee=0;Ee<ve.length;Ee++){let We=ve[Ee],Fe=null;if(h!==null)Fe=h.getViewport(We);else{let Le=f.getViewSubImage(d,We);Fe=Le.viewport,Ee===0&&(e.setRenderTargetTextures(y,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(y))}let Ae=O[Ee];Ae===void 0&&(Ae=new an,Ae.layers.enable(Ee),Ae.viewport=new Ot,O[Ee]=Ae),Ae.matrix.fromArray(We.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(We.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),Ee===0&&(L.matrix.copy(Ae.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Me===!0&&L.cameras.push(Ae)}let he=n.enabledFeatures;if(he&&he.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){f=i.getBinding();let Ee=f.getDepthInformation(ve[0]);Ee&&Ee.isValid&&Ee.texture&&p.init(Ee,n.renderState)}if(he&&he.includes("camera-access")&&g){e.state.unbindTexture(),f=i.getBinding();for(let Ee=0;Ee<ve.length;Ee++){let We=ve[Ee].camera;if(We){let Fe=_[We];Fe||(Fe=new Mc,_[We]=Fe);let Ae=f.getCameraImage(We);Fe.sourceTexture=Ae}}}}for(let ve=0;ve<S.length;ve++){let Me=M[ve],he=S[ve];Me!==null&&he!==void 0&&he.update(Me,pe,c||o)}se&&se(q,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),m=null}let Se=new Jy;Se.setAnimationLoop(fe),this.setAnimationLoop=function(q){se=q},this.dispose=function(){}}},yR=new Wt,oS=new nt;oS.set(-1,0,0,0,1,0,0,0,1);function SR(r,e){function t(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function i(p,_){_.color.getRGB(p.fogColor.value,dg(r)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function n(p,_,v,T,y){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?s(p,_):_.isMeshLambertMaterial?(s(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(s(p,_),f(p,_)):_.isMeshPhongMaterial?(s(p,_),u(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(s(p,_),d(p,_),_.isMeshPhysicalMaterial&&h(p,_,y)):_.isMeshMatcapMaterial?(s(p,_),m(p,_)):_.isMeshDepthMaterial?s(p,_):_.isMeshDistanceMaterial?(s(p,_),g(p,_)):_.isMeshNormalMaterial?s(p,_):_.isLineBasicMaterial?(o(p,_),_.isLineDashedMaterial&&a(p,_)):_.isPointsMaterial?l(p,_,v,T):_.isSpriteMaterial?c(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,t(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,t(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===Li&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,t(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===Li&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,t(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,t(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);let v=e.get(_),T=v.envMap,y=v.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(yR.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(oS),p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,p.aoMapTransform))}function o(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,t(_.map,p.mapTransform))}function a(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function l(p,_,v,T){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*v,p.scale.value=T*.5,_.map&&(p.map.value=_.map,t(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function c(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,t(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function u(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function f(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function d(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function h(p,_,v){p.ior.value=_.ior,_.diffuseRoughness>0&&(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Li&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.retroreflectivity>0&&(p.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,_){_.matcap&&(p.matcap.value=_.matcap)}function g(p,_){let v=e.get(_).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function MR(r,e,t,i){let n={},s={};function o(v,T){let y=T.program;i.uniformBlockBinding(v,y,n[v.id])}function a(v,T){let y=n[v.id];y===void 0&&(m(v),y=l(v),n[v.id]=y,v.addEventListener("dispose",p));let S=T.program;i.updateUBOMapping(v,S);let M=e.render.frame;s[v.id]!==M&&(c(v),s[v.id]=M)}function l(v){let T=r.createBuffer(),y=v.__size,S=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,T),r.bufferData(r.UNIFORM_BUFFER,y,S),r.bindBuffer(r.UNIFORM_BUFFER,null),T}function c(v){let T=n[v.id],y=v.uniforms,S=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,T);for(let M=0,x=y.length;M<x;M++){let b=y[M];if(Array.isArray(b))for(let R=0,A=b.length;R<A;R++)u(b[R],M,R,S);else u(b,M,0,S)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(v,T,y,S){if(d(v,T,y,S)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let R=0;R<x.length;R++){let A=x[R],N=g(A,!0);f(A,v.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,M,v.__data)}}function f(v,T,y){typeof v=="number"||typeof v=="boolean"?T[y]=v:v.isMatrix3?(T[y]=v.elements[0],T[y+1]=v.elements[1],T[y+2]=v.elements[2],T[y+3]=0,T[y+4]=v.elements[3],T[y+5]=v.elements[4],T[y+6]=v.elements[5],T[y+7]=0,T[y+8]=v.elements[6],T[y+9]=v.elements[7],T[y+10]=v.elements[8],T[y+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-y),y):v.toArray(T,y)}function d(v,T,y,S){let M=v.value,x=T+"_"+y;if(Array.isArray(M)){S[x]===void 0&&(S[x]=[]);let b=S[x],R=!1;for(let A=0;A<M.length;A++)h(M[A],b,A)===!0&&(R=!0);return R}return h(M,S,x)}function h(v,T,y){if(T[y]===void 0)return typeof v=="number"||typeof v=="boolean"?T[y]=v:ArrayBuffer.isView(v)?T[y]=v.slice():T[y]=v.clone(),!0;{let S=T[y];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return T[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function m(v){let T=v.uniforms,y=0,S=16;for(let x=0,b=T.length;x<b;x++){let R=Array.isArray(T[x])?T[x]:[T[x]];for(let A=0,N=R.length;A<N;A++){let O=R[A],L=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(T[x])||Array.isArray(O.value),G=y;for(let U=0,j=L.length;U<j;U++){let J=L[U],P=g(J,B),se=y%S,fe=se%P.boundary,Se=se+fe;y+=fe,Se!==0&&S-Se<P.storage&&(y+=S-Se),U===0&&(G=y),y+=P.storage}let Y=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Y((y-G)/Float32Array.BYTES_PER_ELEMENT),O.__offset=G}}let M=y%S;return M>0&&(y+=S-M),v.__size=y,v.__cache={},this}function g(v,T){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let T=v.target;T.removeEventListener("dispose",p),r.deleteBuffer(n[T.id]),delete n[T.id],delete s[T.id]}function _(){for(let v in n)r.deleteBuffer(n[v]);n={},s={}}return{bind:o,update:a,dispose:_}}var bR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fr=null;function wR(){return Fr===null&&(Fr=new Wa(bR,16,16,Js,pr),Fr.name="DFG_LUT",Fr.minFilter=Ii,Fr.magFilter=Ii,Fr.wrapS=Cr,Fr.wrapT=Cr,Fr.generateMipmaps=!1,Fr.needsUpdate=!0),Fr}var id=class{constructor(e={}){let{canvas:t=vy(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=xn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let g=h,p=new Set([yf,vf,xf]),_=new Set([xn,dr,qa,zo,gf,_f]),v=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,x=[],b=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,O=null,L=null,B=null,G=null;this._outputColorSpace=qi;let Y=0,U=0,j=null,J=-1,P=null,se=new Ot,fe=new Ot,Se=null,q=new $e(0),pe=0,ve=t.width,Me=t.height,he=1,Ue=null,ot=null,Ee=new Ot(0,0,ve,Me),We=new Ot(0,0,ve,Me),Fe=!1,Ae=new Ws,Le=new Ju,at=!1,te=!1,Ye=new Wt,_t=new ne,Tt=new Ot,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function Qe(){return j===null?he:1}let k=i;function Ze(E,z){return t.getContext(E,z)}let Xe,Be,me,je,Ce,Ne,C,w,Z,ue,ce,_e,xe,K,le,ge,be,F,ae,ee,I,W,D;try{let E={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",oe,!1),t.addEventListener("webglcontextcreationerror",X,!1),k===null){let z="webgl2";if(k=Ze(z,E),k===null)throw Ze(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}H()}catch(E){throw t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",X,!1),Je("WebGLRenderer: "+E.message),E}function H(){Xe=new OA(k),Xe.init(),I=new _R(k,Xe),Be=new wA(k,Xe,e,I),me=new mR(k,Xe),Be.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),L=k.createFramebuffer(),B=k.createFramebuffer(),G=k.createFramebuffer(),je=new BA(k),Ce=new tR,Ne=new gR(k,Xe,me,Ce,Be,I,je),C=new NA(A),w=new U1(k),W=new MA(k,w),Z=new FA(k,w,je,W),ue=new zA(k,Z,w,W,je),F=new kA(k,Be,Ne),le=new TA(Ce),ce=new eR(A,C,Xe,Be,W,le),_e=new SR(A,Ce),xe=new nR,K=new cR(Xe),be=new SA(A,C,me,ue,m,l),ge=new pR(A,ue,Be),D=new MR(k,je,Be,me),ae=new bA(k,Xe,je),ee=new UA(k,Xe,je),je.programs=ce.programs,A.capabilities=Be,A.extensions=Xe,A.properties=Ce,A.renderLists=xe,A.shadowMap=ge,A.state=me,A.info=je}g!==xn&&(R=new GA(g,t.width,t.height,a,n,s));let V=new Lg(A,k);this.xr=V,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=Xe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Xe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(E){E===void 0||E===he||(he=E,this.setSize(ve,Me,!1))},this.getSize=function(E){return E.set(ve,Me)},this.setSize=function(E,z,re=!0){if(V.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=E,Me=z,t.width=Math.floor(E*he),t.height=Math.floor(z*he),re===!0&&(t.style.width=E+"px",t.style.height=z+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(ve*he,Me*he).floor()},this.setDrawingBufferSize=function(E,z,re){ve=E,Me=z,he=re,t.width=Math.floor(E*re),t.height=Math.floor(z*re),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(g===xn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(se)},this.getViewport=function(E){return E.copy(Ee)},this.setViewport=function(E,z,re,Q){E.isVector4?Ee.set(E.x,E.y,E.z,E.w):Ee.set(E,z,re,Q),me.viewport(se.copy(Ee).multiplyScalar(Qe()).round())},this.getScissor=function(E){return E.copy(We)},this.setScissor=function(E,z,re,Q){E.isVector4?We.set(E.x,E.y,E.z,E.w):We.set(E,z,re,Q),me.scissor(fe.copy(We).multiplyScalar(Qe()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(E){me.setScissorTest(Fe=E)},this.setOpaqueSort=function(E){Ue=E},this.setTransparentSort=function(E){ot=E},this.getClearColor=function(E){return E.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,re=!0){let Q=0;if(E){let ie=!1;if(j!==null){let we=j.texture.format;ie=p.has(we)}if(ie){let we=j.texture.type,ze=_.has(we),Te=be.getClearColor(),De=be.getClearAlpha(),qe=Te.r,tt=Te.g,yt=Te.b;ze?(v[0]=qe,v[1]=tt,v[2]=yt,v[3]=De,k.clearBufferuiv(k.COLOR,0,v)):(T[0]=qe,T[1]=tt,T[2]=yt,T[3]=De,k.clearBufferiv(k.COLOR,0,T))}else Q|=k.COLOR_BUFFER_BIT}z&&(Q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(Q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&k.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",X,!1),R!==null&&R.dispose(),be.dispose(),xe.dispose(),K.dispose(),Ne.dispose(),Ce.dispose(),C.dispose(),ue.dispose(),Z.dispose(),W.dispose(),D.dispose(),ce.dispose(),V.dispose(),V.removeEventListener("sessionstart",lt),V.removeEventListener("sessionend",ut),vt.stop()};function $(E){E.preventDefault(),hg("WebGLRenderer: Context Lost."),N=!0}function oe(){hg("WebGLRenderer: Context Restored."),N=!1;let E=je.autoReset,z=ge.enabled,re=ge.autoUpdate,Q=ge.needsUpdate,ie=ge.type;H(),je.autoReset=E,ge.enabled=z,ge.autoUpdate=re,ge.needsUpdate=Q,ge.type=ie}function X(E){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function de(E){let z=E.target;z.removeEventListener("dispose",de),Ie(z)}function Ie(E){Re(E),Ce.remove(E)}function Re(E){let z=Ce.get(E).programs;z!==void 0&&(z.forEach(function(re){ce.releaseProgram(re)}),(E.isShaderMaterial||E.isNodeMaterial)&&ce.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,re,Q,ie,we){z===null&&(z=ye);let ze=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Te=Fn(E,z,re,Q,ie);me.setMaterial(Q,ze);let De=re.index,qe=1;if(Q.wireframe===!0){if(De=Z.getWireframeAttribute(re),De===void 0)return;qe=2}let tt=re.drawRange,yt=re.attributes.position,He=tt.start*qe,mt=(tt.start+tt.count)*qe;we!==null&&(He=Math.max(He,we.start*qe),mt=Math.min(mt,(we.start+we.count)*qe)),De!==null?(He=Math.max(He,0),mt=Math.min(mt,De.count)):yt!=null&&(He=Math.max(He,0),mt=Math.min(mt,yt.count));let jt=mt-He;if(jt<0||jt===1/0)return;W.setup(ie,Q,Te,re,De);let zt,Ut=ae;if(De!==null&&(zt=w.get(De),Ut=ee,Ut.setIndex(zt)),ie.isMesh)Q.wireframe===!0?(me.setLineWidth(Q.wireframeLinewidth*Qe()),Ut.setMode(k.LINES)):Ut.setMode(k.TRIANGLES);else if(ie.isLine){let Ni=Q.linewidth;Ni===void 0&&(Ni=1),me.setLineWidth(Ni*Qe()),ie.isLineSegments?Ut.setMode(k.LINES):ie.isLineLoop?Ut.setMode(k.LINE_LOOP):Ut.setMode(k.LINE_STRIP)}else ie.isPoints?Ut.setMode(k.POINTS):ie.isSprite&&Ut.setMode(k.TRIANGLES);if(ie.isBatchedMesh)if(Xe.get("WEBGL_multi_draw"))Ut.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Ni=ie._multiDrawStarts,Ve=ie._multiDrawCounts,Ji=ie._multiDrawCount,Pt=De?w.get(De).bytesPerElement:1,eo=Ce.get(Q).currentProgram.getUniforms();for(let Oi=0;Oi<Ji;Oi++)eo.setValue(k,"_gl_DrawID",Oi),Ut.render(Ni[Oi]/Pt,Ve[Oi])}else if(ie.isInstancedMesh)Ut.renderInstances(He,jt,ie.count);else if(re.isInstancedBufferGeometry){let Ni=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ve=Math.min(re.instanceCount,Ni);Ut.renderInstances(He,jt,Ve)}else Ut.render(He,jt)};function it(E,z,re,Q){O!==null&&E.isNodeMaterial&&O.setObject(Q,E),at===!0&&le.setState(E,re,!1),E.transparent===!0&&E.side===Nn&&E.forceSinglePass===!1?(E.side=Li,E.needsUpdate=!0,yn(E,z,Q),E.side=Dr,E.needsUpdate=!0,yn(E,z,Q),E.side=Nn):yn(E,z,Q)}this.compile=function(E,z,re=null){re===null&&(re=E),O!==null&&O.renderStart(E,z,re),M=K.get(re),M.init(z),b.push(M),re.traverseVisible(function(ie){ie.isLight&&ie.layers.test(z.layers)&&(M.pushLight(ie),ie.castShadow&&M.pushShadow(ie))}),E!==re&&E.traverseVisible(function(ie){ie.isLight&&ie.layers.test(z.layers)&&(M.pushLight(ie),ie.castShadow&&M.pushShadow(ie))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),te=this.localClippingEnabled,at=le.init(this.clippingPlanes,te),at===!0&&le.setGlobalState(this.clippingPlanes,z),O!==null&&ge.render(M.state.shadowsArray,re,z);let Q=new Set;return E.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let we=ie.material;if(we)if(Array.isArray(we))for(let ze=0;ze<we.length;ze++){let Te=we[ze];it(Te,re,z,ie),Q.add(Te)}else it(we,re,z,ie),Q.add(we)}),M=b.pop(),O!==null&&O.renderEnd(),Q},this.compileAsync=function(E,z,re=null){let Q=this.compile(E,z,re);return new Promise(ie=>{function we(){if(Q.forEach(function(ze){let De=Ce.get(ze).currentProgram;(De===void 0||De.isReady())&&Q.delete(ze)}),Q.size===0){ie(E);return}setTimeout(we,10)}Xe.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let xt=null;function wt(E){xt&&xt(E)}function lt(){vt.stop()}function ut(){vt.start()}let vt=new Jy;vt.setAnimationLoop(wt),typeof self<"u"&&vt.setContext(self),this.setAnimationLoop=function(E){xt=E,V.setAnimationLoop(E),E===null?vt.stop():vt.start()},V.addEventListener("sessionstart",lt),V.addEventListener("sessionend",ut),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(E,z);let re=V.enabled===!0&&V.isPresenting===!0,Q=R!==null&&(j===null||re)&&R.begin(A,j);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(V.cameraAutoUpdate===!0&&V.updateCamera(z),z=V.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,z,j),M=K.get(E,b.length),M.init(z),M.state.textureUnits=Ne.getTextureUnits(),b.push(M),Ye.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Le.setFromArrayCamera(z):Ae.setFromProjectionMatrix(Ye,Yn,z.reversedDepth),te=this.localClippingEnabled,at=le.init(this.clippingPlanes,te),S=xe.get(E,x.length),S.init(),x.push(S),this.info.render.frame++,V.enabled===!0&&V.isPresenting===!0){let ze=A.xr.getDepthSensingMesh();ze!==null&&et(ze,z,-1/0,A.sortObjects)}et(E,z,0,A.sortObjects),S.finish(),O!==null&&O.updateLights(M.state.lightsArray),A.sortObjects===!0&&S.sort(Ue,ot),Ge=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Ge&&be.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),at===!0&&le.beginShadows();let ie=M.state.shadowsArray;if(ge.render(ie,E,z),at===!0&&le.endShadows(),(Q&&R.hasRenderPass())===!1){let ze=S.opaque,Te=S.transmissive;if(M.setupLights(),z.isArrayCamera){let De=z.cameras;if(Te.length>0)for(let qe=0,tt=De.length;qe<tt;qe++){let yt=De[qe];Ft(ze,Te,E,yt)}Ge&&be.render(E);for(let qe=0,tt=De.length;qe<tt;qe++){let yt=De[qe];si(S,E,yt,yt.viewport)}}else Te.length>0&&Ft(ze,Te,E,z),Ge&&be.render(E),si(S,E,z)}j!==null&&U===0&&(Ne.updateMultisampleRenderTarget(j),Ne.updateRenderTargetMipmap(j)),Q&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,z),W.resetDefaultState(),J=-1,P=null,b.pop(),b.length>0?(M=b[b.length-1],Ne.setTextureUnits(M.state.textureUnits),at===!0&&le.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,O!==null&&O.renderEnd()};function et(E,z,re,Q){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)re=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let ze=z.isArrayCamera?Le:Ae;if(!E.frustumCulled||E.intersectsFrustum(ze)){Q&&Tt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ye);let Te=ue.update(E),De=E.material;De.visible&&S.push(E,Te,De,re,Tt.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let ze=z.isArrayCamera?Le:Ae;if(!E.frustumCulled||E.intersectsFrustum(ze)){let Te=ue.update(E),De=E.material;if(Q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Tt.copy(E.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Tt.copy(Te.boundingSphere.center)),Tt.applyMatrix4(E.matrixWorld).applyMatrix4(Ye)),Array.isArray(De)){let qe=Te.groups;for(let tt=0,yt=qe.length;tt<yt;tt++){let He=qe[tt],mt=De[He.materialIndex];mt&&mt.visible&&S.push(E,Te,mt,re,Tt.z,He,z)}}else De.visible&&S.push(E,Te,De,re,Tt.z,null,z)}}}let we=E.children;for(let ze=0,Te=we.length;ze<Te;ze++)et(we[ze],z,re,Q)}function si(E,z,re,Q){let{opaque:ie,transmissive:we,transparent:ze}=E;M.setupLightsView(re),at===!0&&le.setGlobalState(A.clippingPlanes,re),Q&&me.viewport(se.copy(Q)),ie.length>0&&Kt(ie,z,re),we.length>0&&Kt(we,z,re),ze.length>0&&Kt(ze,z,re),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ft(E,z,re,Q){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Q.id]===void 0){let He=Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Q.id]=new Ln(1,1,{generateMipmaps:!0,type:He?pr:xn,minFilter:fr,samples:Math.max(4,Be.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let we=M.state.transmissionRenderTarget[Q.id],ze=Q.viewport||se;we.setSize(ze.z*A.transmissionResolutionScale,ze.w*A.transmissionResolutionScale);let Te=A.getRenderTarget(),De=A.getActiveCubeFace(),qe=A.getActiveMipmapLevel();A.setRenderTarget(we),A.getClearColor(q),pe=A.getClearAlpha(),pe<1&&A.setClearColor(16777215,.5),A.clear(),Ge&&be.render(re);let tt=A.toneMapping;A.toneMapping=Nr;let yt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),M.setupLightsView(Q),at===!0&&le.setGlobalState(A.clippingPlanes,Q),Kt(E,re,Q),Ne.updateMultisampleRenderTarget(we),Ne.updateRenderTargetMipmap(we),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let mt=0,jt=z.length;mt<jt;mt++){let zt=z[mt],{object:Ut,geometry:Ni,material:Ve,group:Ji}=zt;if(Ve.side===Nn&&Ut.layers.test(Q.layers)){let Pt=Ve.side;Ve.side=Li,Ve.needsUpdate=!0,oi(Ut,re,Q,Ni,Ve,Ji),Ve.side=Pt,Ve.needsUpdate=!0,He=!0}}He===!0&&(Ne.updateMultisampleRenderTarget(we),Ne.updateRenderTargetMipmap(we))}A.setRenderTarget(Te,De,qe),A.setClearColor(q,pe),yt!==void 0&&(Q.viewport=yt),A.toneMapping=tt}function Kt(E,z,re){let Q=z.isScene===!0?z.overrideMaterial:null;for(let ie=0,we=E.length;ie<we;ie++){let ze=E[ie],{object:Te,geometry:De,group:qe}=ze,tt=ze.material;tt.allowOverride===!0&&Q!==null&&(tt=Q),Te.layers.test(re.layers)&&oi(Te,z,re,De,tt,qe)}}function oi(E,z,re,Q,ie,we){O!==null&&ie.isNodeMaterial&&O.setObject(E,ie),E.onBeforeRender(A,z,re,Q,ie,we),E.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ie.onBeforeRender(A,z,re,Q,E,we),ie.transparent===!0&&ie.side===Nn&&ie.forceSinglePass===!1?(ie.side=Li,ie.needsUpdate=!0,A.renderBufferDirect(re,z,Q,ie,E,we),ie.side=Dr,ie.needsUpdate=!0,A.renderBufferDirect(re,z,Q,ie,E,we),ie.side=Nn):A.renderBufferDirect(re,z,Q,ie,E,we),E.onAfterRender(A,z,re,Q,ie,we)}function fi(E){let z=0;for(let re of E)re.texture!==null&&z++;return z}function yn(E,z,re){z.isScene!==!0&&(z=ye);let Q=Ce.get(E),ie=M.state.lights,we=M.state.shadowsArray,ze=ie.state.version,Te=ce.getParameters(E,ie.state,we,z,re,M.state.lightProbeGridArray),De=ce.getProgramCacheKey(Te),qe=Q.programs;Q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,Q.fog=z.fog;let tt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Q.envMap=C.get(E.envMap||Q.environment,tt),Q.envMapRotation=Q.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,qe===void 0&&(E.addEventListener("dispose",de),qe=new Map,Q.programs=qe,Q.programVariants=new Map);let yt=qe.get(De);if(yt!==void 0){if(Q.currentProgram===yt&&Q.lightsStateVersion===ze)return Qt(E,Te),yt}else Te.uniforms=ce.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,re,Te),E.onBeforeCompile(Te,A),yt=ce.acquireProgram(Te,De),qe.set(De,yt),Q.uniforms=Te.uniforms;let He=Q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(He.clippingPlanes=le.uniform),Qt(E,Te),Q.needsLights=jc(E),Q.lightsStateVersion=ze,Q.needsLights&&(He.ambientLightColor.value=ie.state.ambient,He.sunLights.value=ie.state.sun,He.sunLightShadows.value=ie.state.sunShadow,He.directionalLights.value=ie.state.directional,He.directionalLightShadows.value=ie.state.directionalShadow,He.spotLights.value=ie.state.spot,He.spotLightShadows.value=ie.state.spotShadow,He.rectAreaLights.value=ie.state.rectArea,He.ltc_1.value=ie.state.rectAreaLTC1,He.ltc_2.value=ie.state.rectAreaLTC2,He.pointLights.value=ie.state.point,He.pointLightShadows.value=ie.state.pointShadow,He.hemisphereLights.value=ie.state.hemi,He.sunShadowMatrix.value=ie.state.sunShadowMatrix,He.sunShadowCascade.value=ie.state.sunShadowCascade,He.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,He.spotLightMatrix.value=ie.state.spotLightMatrix,He.spotLightMap.value=ie.state.spotLightMap,He.pointShadowMatrix.value=ie.state.pointShadowMatrix),Q.numLightProbeGrids=fi(M.state.lightProbeGridArray),Q.currentProgram=yt,Q.uniformsList=null,yt}function Wo(E,z,re,Q,ie){let we=Ce.get(E),ze=we.currentProgram.id+","+Q+","+ie,Te=we.programVariants.get(ze);return Te===void 0?(Te=yn(E,z,re),we.programVariants.set(ze,Te)):(we.currentProgram=Te,we.uniformsList=null,we.outputColorSpace=Q,we.toneMapping=ie),Te}function di(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=$a.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Qt(E,z){let re=Ce.get(E);re.outputColorSpace=z.outputColorSpace,re.batching=z.batching,re.batchingColor=z.batchingColor,re.instancing=z.instancing,re.instancingColor=z.instancingColor,re.instancingMorph=z.instancingMorph,re.skinning=z.skinning,re.morphTargets=z.morphTargets,re.morphNormals=z.morphNormals,re.morphColors=z.morphColors,re.morphTargetsCount=z.morphTargetsCount,re.numClippingPlanes=z.numClippingPlanes,re.numIntersection=z.numClipIntersection,re.vertexAlphas=z.vertexAlphas,re.vertexTangents=z.vertexTangents,re.toneMapping=z.toneMapping}function Fn(E,z,re,Q,ie){z.isScene!==!0&&(z=ye),Ne.resetTextureUnits();let we=z.fog,ze=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?z.environment:null,Te=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:St.workingColorSpace,De=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,qe=C.get(Q.envMap||ze,De),tt=Q.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,yt=!!re.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),He=!!re.morphAttributes.position,mt=!!re.morphAttributes.normal,jt=!!re.morphAttributes.color,zt=Nr;Q.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(zt=A.toneMapping);let Ut=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Ni=Ut!==void 0?Ut.length:0,Ve=Ce.get(Q),Ji=M.state.lights;if(at===!0&&(te===!0||E!==P)){let Vt=E===P&&Q.id===J;le.setState(Q,E,Vt)}let Pt=!1,eo=!1;Q.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==Ji.state.version||ie.isBatchedMesh&&Ve.batching===!1||!ie.isBatchedMesh&&Ve.batching===!0||ie.isBatchedMesh&&Ve.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&Ve.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&Ve.instancing===!1||!ie.isInstancedMesh&&Ve.instancing===!0||ie.isSkinnedMesh&&Ve.skinning===!1||!ie.isSkinnedMesh&&Ve.skinning===!0||ie.isInstancedMesh&&Ve.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Ve.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Ve.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Ve.instancingMorph===!1&&ie.morphTexture!==null||Ve.envMap!==qe||Q.fog===!0&&Ve.fog!==we||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==le.numPlanes||Ve.numIntersection!==le.numIntersection)||Ve.vertexAlphas!==tt||Ve.vertexTangents!==yt||Ve.morphTargets!==He||Ve.morphNormals!==mt||Ve.morphColors!==jt||Ve.morphTargetsCount!==Ni||Ve.numLightProbeGrids!==fi(M.state.lightProbeGridArray)?Pt=!0:(Ve.outputColorSpace!==Te||Ve.toneMapping!==zt)&&(eo=!0):(Pt=!0,Ve.__version=Q.version);let Oi=Ve.currentProgram;(Pt===!0||eo===!0)&&(Oi=eo===!0?Wo(Q,z,ie,Te,zt):yn(Q,z,ie),O&&Q.isNodeMaterial&&O.onUpdateProgram(Q,Oi,Ve));let eh=!1,_s=!1,to=!1,Et=Oi.getUniforms(),Mi=Ve.uniforms;if(me.useProgram(Oi.program)&&(eh=!0,_s=!0,to=!0),Q.id!==J&&(J=Q.id,_s=!0),eh||P!==E){me.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Et.setValue(k,"projectionMatrix",E.projectionMatrix),Et.setValue(k,"viewMatrix",E.matrixWorldInverse);let pi=Et.map.cameraPosition;pi!==void 0&&pi.setValue(k,_t.setFromMatrixPosition(E.matrixWorld)),Be.logarithmicDepthBuffer&&Et.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Et.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),P!==E&&(P=E,_s=!0,to=!0)}if(Ve.needsLights&&(Ji.state.sunShadowMap.length>0&&Et.setValue(k,"sunShadowMap",Ji.state.sunShadowMap,Ne),Ji.state.directionalShadowMap.length>0&&Et.setValue(k,"directionalShadowMap",Ji.state.directionalShadowMap,Ne),Ji.state.spotShadowMap.length>0&&Et.setValue(k,"spotShadowMap",Ji.state.spotShadowMap,Ne),Ji.state.pointShadowMap.length>0&&Et.setValue(k,"pointShadowMap",Ji.state.pointShadowMap,Ne)),ie.isSkinnedMesh){Et.setOptional(k,ie,"bindMatrix"),Et.setOptional(k,ie,"bindMatrixInverse");let Vt=ie.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),Et.setValue(k,"boneTexture",Vt.boneTexture,Ne))}ie.isBatchedMesh&&(Et.setOptional(k,ie,"batchingTexture"),Et.setValue(k,"batchingTexture",ie._matricesTexture,Ne),Et.setOptional(k,ie,"batchingIdTexture"),Et.setValue(k,"batchingIdTexture",ie._indirectTexture,Ne),Et.setOptional(k,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Et.setValue(k,"batchingColorTexture",ie._colorsTexture,Ne));let Qn=re.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&F.update(ie,re,Oi),(_s||Ve.receiveShadow!==ie.receiveShadow)&&(Ve.receiveShadow=ie.receiveShadow,Et.setValue(k,"receiveShadow",ie.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&z.environment!==null&&(Mi.envMapIntensity.value=z.environmentIntensity),Mi.dfgLUT!==void 0&&(Mi.dfgLUT.value=wR()),_s){if(Et.setValue(k,"toneMappingExposure",A.toneMappingExposure),Ve.needsLights&&sl(Mi,to),we&&Q.fog===!0&&_e.refreshFogUniforms(Mi,we),_e.refreshMaterialUniforms(Mi,Q,he,Me,M.state.transmissionRenderTarget[E.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let Vt=y,pi=0;for(let gr of M.state.lightProbeGridArray)gr.texture!==null&&(Vt.textures[pi]=gr.texture,Vt.min[pi]=gr.boundingBox.min,Vt.max[pi]=gr.boundingBox.max,Vt.resolution[pi]=gr.resolution,Vt.intensity[pi]=gr.intensity,pi++);for(let gr in Vt)Vt[gr].length=pi;Mi.probesSH.value=Vt.textures,Mi.probesMin.value=Vt.min,Mi.probesMax.value=Vt.max,Mi.probesResolution.value=Vt.resolution,Mi.probesIntensity.value=Vt.intensity}$a.upload(k,di(Ve),Mi,Ne)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&($a.upload(k,di(Ve),Mi,Ne),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Et.setValue(k,"center",ie.center),Et.setValue(k,"modelViewMatrix",ie.modelViewMatrix),Et.setValue(k,"normalMatrix",ie.normalMatrix),Et.setValue(k,"modelMatrix",ie.matrixWorld),Q.uniformsGroups!==void 0){let Vt=Q.uniformsGroups;for(let pi=0,gr=Vt.length;pi<gr;pi++){let Xg=Vt[pi];D.update(Xg,Oi),D.bind(Xg,Oi)}}return Oi}function sl(E,z){E.ambientLightColor.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function jc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(E,z,re){let Q=Ce.get(E);Q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Ce.get(E.texture).__webglTexture=z,Ce.get(E.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:re,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let re=Ce.get(E);re.__webglFramebuffer=z,re.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,re=0){j=E,Y=z,U=re;let Q=null,ie=!1,we=!1;if(E){let Te=Ce.get(E);if(Te.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(k.FRAMEBUFFER,Te.__webglFramebuffer),se.copy(E.viewport),fe.copy(E.scissor),Se=E.scissorTest,me.viewport(se),me.scissor(fe),me.setScissorTest(Se),J=-1;return}else if(Te.__webglFramebuffer===void 0)Ne.setupRenderTarget(E);else if(Te.__hasExternalTextures)Ne.rebindTextures(E,Ce.get(E.texture).__webglTexture,Ce.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let tt=E.depthTexture;if(Te.__boundDepthTexture!==tt){if(tt!==null&&Ce.has(tt)&&(E.width!==tt.image.width||E.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(E)}}let De=E.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(we=!0);let qe=Ce.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qe[z])?Q=qe[z][re]:Q=qe[z],ie=!0):E.samples>0&&Ne.useMultisampledRTT(E)===!1?Q=Ce.get(E).__webglMultisampledFramebuffer:Array.isArray(qe)?Q=qe[re]:Q=qe,se.copy(E.viewport),fe.copy(E.scissor),Se=E.scissorTest}else se.copy(Ee).multiplyScalar(he).round(),fe.copy(We).multiplyScalar(he).round(),Se=Fe;if(re!==0&&(Q=L),me.bindFramebuffer(k.FRAMEBUFFER,Q)&&me.drawBuffers(E,Q),me.viewport(se),me.scissor(fe),me.setScissorTest(Se),ie){let Te=Ce.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,Te.__webglTexture,re)}else if(we){let Te=z;for(let De=0;De<E.textures.length;De++){let qe=Ce.get(E.textures[De]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+De,qe.__webglTexture,re,Te)}}else if(E!==null&&re!==0){let Te=Ce.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Te.__webglTexture,re)}J=-1};function gs(E){let z=Ce.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=Be.textureFormatReadable(E.format),z.__typeReadable=Be.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,re,Q,ie,we,ze,Te=0){if(!(E&&E.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ce.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(De=De[ze]),Array.isArray(De)&&(De=De[0]),De){let qe=me.getBoundFramebuffer(k.READ_FRAMEBUFFER);me.bindFramebuffer(k.READ_FRAMEBUFFER,De);try{let tt=E.textures[Te],yt=tt.format,He=tt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Te);let mt=gs(tt);if(mt.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-Q&&re>=0&&re<=E.height-ie&&k.readPixels(z,re,Q,ie,I.convert(yt),I.convert(He),we)}finally{me.bindFramebuffer(k.READ_FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(E,z,re,Q,ie,we,ze,Te=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ce.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(De=De[ze]),Array.isArray(De)&&(De=De[0]),De)if(z>=0&&z<=E.width-Q&&re>=0&&re<=E.height-ie){let qe=me.getBoundFramebuffer(k.READ_FRAMEBUFFER);me.bindFramebuffer(k.READ_FRAMEBUFFER,De);let tt=E.textures[Te],yt=tt.format,He=tt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Te);let mt=gs(tt);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,jt),k.bufferData(k.PIXEL_PACK_BUFFER,we.byteLength,k.STREAM_READ),k.readPixels(z,re,Q,ie,I.convert(yt),I.convert(He),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(k.READ_FRAMEBUFFER,qe);let zt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Sy(k,zt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,jt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,we),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(jt),k.deleteSync(zt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,re=0){let Q=Math.pow(2,-re),ie=Math.floor(E.image.width*Q),we=Math.floor(E.image.height*Q),ze=z!==null?z.x:0,Te=z!==null?z.y:0;Ne.setTexture2D(E,0),me.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,re,0,0,ze,Te,ie,we),me.unbindTexture()},this.copyTextureToTexture=function(E,z,re=null,Q=null,ie=0,we=0){let ze,Te,De,qe,tt,yt,He,mt,jt,zt=E.isCompressedTexture?E.mipmaps[we]:E.image;if(re!==null)ze=re.max.x-re.min.x,Te=re.max.y-re.min.y,De=re.isBox3?re.max.z-re.min.z:1,qe=re.min.x,tt=re.min.y,yt=re.isBox3?re.min.z:0;else{let Et=Math.pow(2,-ie);ze=Math.floor(E.width*Et),Te=Math.floor(E.height*Et),E.isDataArrayTexture?De=zt.depth:E.isData3DTexture?De=Math.floor(zt.depth*Et):De=1,qe=0,tt=0,yt=0}Q!==null?(He=Q.x,mt=Q.y,jt=Q.z):(He=0,mt=0,jt=0);let Ut=I.convert(z.format),Ni=I.convert(z.type),Ve;z.isData3DTexture?(Ne.setTexture3D(z,0),Ve=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ne.setTexture2DArray(z,0),Ve=k.TEXTURE_2D_ARRAY):(Ne.setTexture2D(z,0),Ve=k.TEXTURE_2D),me.activeTexture(k.TEXTURE0),me.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),me.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),me.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let Ji=me.getParameter(k.UNPACK_ROW_LENGTH),Pt=me.getParameter(k.UNPACK_IMAGE_HEIGHT),eo=me.getParameter(k.UNPACK_SKIP_PIXELS),Oi=me.getParameter(k.UNPACK_SKIP_ROWS),eh=me.getParameter(k.UNPACK_SKIP_IMAGES);me.pixelStorei(k.UNPACK_ROW_LENGTH,zt.width),me.pixelStorei(k.UNPACK_IMAGE_HEIGHT,zt.height),me.pixelStorei(k.UNPACK_SKIP_PIXELS,qe),me.pixelStorei(k.UNPACK_SKIP_ROWS,tt),me.pixelStorei(k.UNPACK_SKIP_IMAGES,yt);let _s=E.isDataArrayTexture||E.isData3DTexture,to=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let Et=Ce.get(E),Mi=Ce.get(z),Qn=Ce.get(Et.__renderTarget),Vt=Ce.get(Mi.__renderTarget);me.bindFramebuffer(k.READ_FRAMEBUFFER,Qn.__webglFramebuffer),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let pi=0;pi<De;pi++)_s&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ce.get(E).__webglTexture,ie,yt+pi),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ce.get(z).__webglTexture,we,jt+pi)),k.blitFramebuffer(qe,tt,qe+ze,tt+Te,He,mt,He+ze,mt+Te,k.DEPTH_BUFFER_BIT,k.NEAREST);me.bindFramebuffer(k.READ_FRAMEBUFFER,null),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(ie!==0||E.isRenderTargetTexture||Ce.has(E)){let Et=Ce.get(E),Mi=Ce.get(z);me.bindFramebuffer(k.READ_FRAMEBUFFER,B),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,G);for(let Qn=0;Qn<De;Qn++)_s?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Et.__webglTexture,ie,yt+Qn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Et.__webglTexture,ie),to?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mi.__webglTexture,we,jt+Qn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Mi.__webglTexture,we),ie!==0?k.blitFramebuffer(qe,tt,qe+ze,tt+Te,He,mt,He+ze,mt+Te,k.COLOR_BUFFER_BIT,k.NEAREST):to?k.copyTexSubImage3D(Ve,we,He,mt,jt+Qn,qe,tt,ze,Te):k.copyTexSubImage2D(Ve,we,He,mt,qe,tt,ze,Te);me.bindFramebuffer(k.READ_FRAMEBUFFER,null),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else to?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Ve,we,He,mt,jt,ze,Te,De,Ut,Ni,zt.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(Ve,we,He,mt,jt,zt.width,zt.height,De,Ut,zt.data):k.texSubImage3D(Ve,we,He,mt,jt,ze,Te,De,Ut,Ni,zt):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,we,He,mt,ze,Te,Ut,Ni,zt.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,we,He,mt,zt.width,zt.height,Ut,zt.data):k.texSubImage2D(k.TEXTURE_2D,we,He,mt,ze,Te,Ut,Ni,zt);me.pixelStorei(k.UNPACK_ROW_LENGTH,Ji),me.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Pt),me.pixelStorei(k.UNPACK_SKIP_PIXELS,eo),me.pixelStorei(k.UNPACK_SKIP_ROWS,Oi),me.pixelStorei(k.UNPACK_SKIP_IMAGES,eh),we===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&k.generateMipmap(Ve),me.unbindTexture()},this.initRenderTarget=function(E){Ce.get(E).__webglFramebuffer===void 0&&Ne.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ne.setTextureCube(E,0):E.isData3DTexture?Ne.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ne.setTexture2DArray(E,0):Ne.setTexture2D(E,0),me.unbindTexture()},this.resetState=function(){Y=0,U=0,j=null,me.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var Xc=new ne;function Kn(r,e,t,i,n,s){let o=2*Math.PI*n/4,a=Math.max(s-2*n,0),l=Math.PI/4;Xc.copy(e),Xc[i]=0,Xc.normalize();let c=.5*o/(o+a),u=1-Xc.angleTo(r)/l;return Math.sign(Xc[t])===1?u*c:a/(o+a)+c+c*(1-u)}var sd=class r extends ur{constructor(e=1,t=1,i=1,n=2,s=.1){let o=n*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:n,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new ne,c=new ne,u=new ne(e,t,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,m=f.length/6,g=new ne,p=.5/o;for(let _=0,v=0;_<f.length;_+=3,v+=2)switch(l.fromArray(f,_),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[_+0]=u.x*Math.sign(l.x)+c.x*s,f[_+1]=u.y*Math.sign(l.y)+c.y*s,f[_+2]=u.z*Math.sign(l.z)+c.z*s,d[_+0]=c.x,d[_+1]=c.y,d[_+2]=c.z,Math.floor(_/m)){case 0:g.set(1,0,0),h[v+0]=Kn(g,c,"z","y",s,i),h[v+1]=1-Kn(g,c,"y","z",s,t);break;case 1:g.set(-1,0,0),h[v+0]=1-Kn(g,c,"z","y",s,i),h[v+1]=1-Kn(g,c,"y","z",s,t);break;case 2:g.set(0,1,0),h[v+0]=1-Kn(g,c,"x","z",s,e),h[v+1]=Kn(g,c,"z","x",s,i);break;case 3:g.set(0,-1,0),h[v+0]=1-Kn(g,c,"x","z",s,e),h[v+1]=1-Kn(g,c,"z","x",s,i);break;case 4:g.set(0,0,1),h[v+0]=1-Kn(g,c,"x","y",s,e),h[v+1]=1-Kn(g,c,"y","x",s,t);break;case 5:g.set(0,0,-1),h[v+0]=Kn(g,c,"x","y",s,e),h[v+1]=1-Kn(g,c,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}};var vn="#17191a",ja="#4b5052",TR="#f6f7f5",Ei='"Tiro", "Times New Roman", serif',Ng='"Rozha", "Times New Roman", serif',aS='"Anek", system-ui, sans-serif';function Go(r=1024,e=1448){let t=document.createElement("canvas");return t.width=r,t.height=e,t}function Og(r,e,t){let i=[],n="";for(let s of e.split(/\s+/)){let o=n?n+" "+s:s;n&&r.measureText(o).width>t?(i.push(n),n=s):n=o}return n&&i.push(n),i}function od(r,e,t,i,n,s,o){for(let l=n;l>s;l-=3){r.font=`400 ${l}px ${o}`;let c=Og(r,e,t);if(c.length<=i&&c.every(u=>r.measureText(u).width<=t))return{size:l,ls:c}}r.font=`400 ${s}px ${o}`;let a=Og(r,e,t).flatMap(l=>{if(r.measureText(l).width<=t)return[l];let c=[],u="";for(let f of l)r.measureText(u+f).width>t&&(c.push(u),u=""),u+=f;return[...c,u]});return a.length>i&&(a=a.slice(0,i),a[i-1]=a[i-1].replace(/.{2}$/,"\u2026")),{size:s,ls:a}}function lS(r,{title:e,name:t,line:i},n){let s=r.getContext("2d"),{width:o,height:a}=r;s.fillStyle="#000",s.fillRect(0,0,o,a),s.fillStyle=s.strokeStyle="#fff",s.textAlign="center",s.textBaseline="alphabetic";let l=o/2;s.lineWidth=7,s.strokeRect(56,56,o-112,a-112),s.lineWidth=2.5,s.strokeRect(74,74,o-148,a-148);let c=od(s,e,o-260,4,104,50,Ng),u=c.size*1.08,f=330-(c.ls.length-1)*u/2+c.size*.32;for(let m of c.ls)s.fillText(m,l,f),f+=u;s.font=`500 33px ${aS}`;let d=i.filter(Boolean);d.forEach((m,g)=>s.fillText(m,l,612+g*42-(d.length-1)*8)),n&&(s.save(),s.drawImage(cS(n,420,"#fff"),l-420/2,700),s.restore());let h=od(s,t,o-280,1,60,30,Ng);s.fillText(h.ls[0],l,1238),s.font=`500 33px ${aS}`,s.fillText(String(new Date().getFullYear()),l,1300)}var Dg=new Map;function cS(r,e,t){let i=e+t;if(Dg.has(i))return Dg.get(i);let n=Go(e,e),s=n.getContext("2d");return s.drawImage(r,0,0,e,e),s.globalCompositeOperation="source-in",s.fillStyle=t,s.fillRect(0,0,e,e),Dg.set(i,n),n}function hS(r,{title:e},t){let i=r.getContext("2d"),{width:n,height:s}=r;i.fillStyle="#000",i.fillRect(0,0,n,s),i.fillStyle="#fff";for(let c of[70,92,250,s-92,s-70,s-250])i.fillRect(0,c-4,n,c%11===0?4:8);i.save(),i.translate(n/2,s/2),i.rotate(Math.PI/2);let o=n/s/(t/3.08);i.scale(1,o),i.textAlign="center",i.textBaseline="middle";let a=t>=.4,l=od(i,e,s-600,a?2:1,a?145*t+10:420*t,20,Ng);for(let c=s-600;l.ls.length===2&&c>200;c-=20){let u=Og(i,e,c);if(u.length>2||u.some(f=>i.measureText(f).width>c))break;l.ls=u}l.ls.forEach((c,u)=>i.fillText(c,0,4+(u-(l.ls.length-1)/2)*l.size*1.12)),i.restore()}function us(r){let e=Go(),t=e.getContext("2d");t.fillStyle=TR,t.fillRect(0,0,1024,1448),t.fillStyle=vn,t.textBaseline="alphabetic";let i=r==="right"?{l:170,r:110}:{l:110,r:170};return{c:e,ctx:t,x:i.l,w:1024-i.l-i.r,side:r}}function fs(r,e){let{ctx:t,side:i}=r;e&&(t.font=`400 25px ${Ei}`,t.fillStyle=ja,t.textAlign="center",t.fillText(e,r.x+r.w/2,1370));let n=i==="right"?t.createLinearGradient(0,0,190,0):t.createLinearGradient(1024,0,834,0);return n.addColorStop(0,"rgba(20,24,26,.34)"),n.addColorStop(.18,"rgba(20,24,26,.15)"),n.addColorStop(.55,"rgba(20,24,26,.04)"),n.addColorStop(1,"rgba(20,24,26,0)"),t.fillStyle=n,t.fillRect(0,0,1024,1448),r.c}function Si(r,e,t,{size:i=29,lh:n=46,indent:s=0,align:o="justify",colour:a=vn}={}){let{ctx:l}=r;l.font=`400 ${i}px ${Ei}`,l.fillStyle=a,l.textAlign="left";let c=e.split(/\s+/),u=[],f=!0,d=h=>{let m=r.x+(f?s:0),g=r.w-(f?s:0),p=u.reduce((T,y)=>T+l.measureText(y).width,0),_=h||o!=="justify"?l.measureText(" ").width:(g-p)/Math.max(1,u.length-1),v=m;for(let T of u)l.fillText(T,v,t),v+=l.measureText(T).width+_;t+=n,u=[],f=!1};for(let h of c){let m=r.w-(f?s:0);u.length&&l.measureText([...u,h].join(" ")).width>m&&d(!1),u.push(h)}return d(!0),t}function Ks(r,e,t,i=42){return r.ctx.font=`400 ${i}px ${Ei}`,r.ctx.fillStyle=vn,r.ctx.textAlign="left",r.ctx.fillText(e,r.x,t),t+i*1.35}function uS(r,e,t){let{ctx:i}=r;return i.textAlign="center",i.fillStyle=vn,i.font=`400 34px ${Ei}`,i.fillText(`Chapter ${e}`,r.x+r.w/2,200),i.font=`400 54px ${Ei}`,i.fillText(t,r.x+r.w/2,272),380}function Fg({title:r,name:e,line:t},i){let n=us("right"),{ctx:s}=n,o=n.x+n.w/2;s.textAlign="center";let a=od(s,r,n.w-60,4,70,38,Ei),l=270;for(let c of a.ls)s.fillText(c,o,l),l+=a.size*1.2;return s.font=`400 31px ${Ei}`,s.fillStyle=ja,t.filter(Boolean).forEach((c,u)=>s.fillText(c,o,620+u*44)),i&&s.drawImage(cS(i,330,vn),o-165,730),s.fillStyle=vn,s.font=`400 46px ${Ei}`,s.fillText(e,o,1190),fs(n)}function ER(){let r=us("left"),{ctx:e}=r;e.textAlign="center",e.font=`400 54px ${Ei}`,e.fillText("Declaration",r.x+r.w/2,300);let t=Si(r,"I declare that this thesis is my own work. The question, the data and the conclusions are mine, and every source I have used is acknowledged.",430,{size:33,lh:58,indent:60});return t=Si(r,"No part of it has been submitted for another degree.",t+20,{size:33,lh:58,indent:60}),e.strokeStyle=vn,e.lineWidth=2,e.beginPath(),e.moveTo(r.x+330,960),e.lineTo(r.x+r.w,960),e.stroke(),e.font=`400 28px ${Ei}`,e.textAlign="right",e.fillStyle=ja,e.fillText("Signature of the candidate",r.x+r.w,1004),fs(r,"ii")}function AR(){let r=us("right"),{ctx:e}=r;e.textAlign="center",e.font=`400 54px ${Ei}`,e.fillText("Contents",r.x+r.w/2,230);let t=[["1","Introduction","1",0],["1.1","From a broad area to one question","4",1],["2","Review of literature","11",0],["2.1","How the studies were found","12",1],["2.2","What they agree on","19",1],["2.3","What nobody has asked","27",1],["3","Method","33",0],["3.1","Who was asked, and how","34",1],["3.2","Plan of analysis","41",1],["4","Results","49",0],["4.1","The sample","50",1],["4.2","Sleep and semester marks","56",1],["5","Discussion","71",0],["6","Conclusion","88",0],["","References","93",0]],i=350;for(let[n,s,o,a]of t){e.font=`400 ${a?29:33}px ${Ei}`,e.fillStyle=a?ja:vn,e.textAlign="left";let l=r.x+(a?54:0);e.fillText(n,l,i),e.fillText(s,l+(a?66:54),i);let c=l+(a?66:54)+e.measureText(s).width+16;e.textAlign="right",e.fillText(o,r.x+r.w,i);let u=r.x+r.w-e.measureText(o).width-16;for(let f=u;f>c;f-=13)e.beginPath(),e.arc(f,i-3,1.7,0,7),e.fill();i+=a?54:66}return fs(r,"iv")}function CR(){let r=us("left"),{ctx:e}=r,t=Ks(r,"1.1 From a broad area to one question",190);t=Si(r,"Student sleep is too wide a subject for one thesis. Each step below removes something that this study cannot answer with the time and access available.",t+10);let i=[["Sleep in young adults",1],["Sleep in university students",.84],["Sleep in hostel students",.68],["Sleep and semester marks",.56]];return t+=30,i.forEach(([n,s],o)=>{let a=r.w*s,l=r.x+(r.w-a)/2;e.strokeStyle=vn,e.lineWidth=o===3?5:2,e.strokeRect(l,t,a,104),e.font=`400 ${o===3?30:31}px ${Ei}`,e.fillStyle=vn,e.textAlign="center",e.fillText(n,r.x+r.w/2,t+63),o<3&&(e.lineWidth=2,e.beginPath(),e.moveTo(r.x+r.w/2,t+104),e.lineTo(r.x+r.w/2,t+150),e.moveTo(r.x+r.w/2-9,t+138),e.lineTo(r.x+r.w/2,t+150),e.lineTo(r.x+r.w/2+9,t+138),e.stroke()),t+=152}),e.font=`400 26px ${Ei}`,e.fillStyle=ja,e.fillText("Figure 1.1 Narrowing the question",r.x+r.w/2,t+12),Si(r,"The question for this thesis is therefore: do hostel students who sleep longer also earn higher semester marks?",t+84),fs(r,"4")}function RR(){let r=us("right"),e=uS(r,2,"Review of literature");return e=Si(r,"This chapter reviews the studies that bear on the question set out in Chapter 1. It first records how they were found, so that another reader could repeat the search and reach the same list.",e,{indent:50}),e=Si(r,"It then compares them on four points: who was studied, how sleep was measured, how marks were recorded, and what was concluded.",e+6,{indent:50}),e=Ks(r,"2.1 How the studies were found",e+50,38),e=Si(r,"Three databases were searched with the same string. Titles were screened first, then abstracts, then full papers. The reason for each exclusion was written down at the time.",e+6),e=Si(r,"Studies were kept if they measured sleep directly or by diary, reported marks from university records, and gave enough detail to compare the size of the effect.",e+6,{indent:50}),Si(r,"Reviews and opinion pieces were read for background but were not counted.",e+6,{indent:50}),fs(r,"11")}function PR(){let r=us("left"),{ctx:e}=r;e.font=`400 27px ${Ei}`,e.fillStyle=vn,e.textAlign="left",e.fillText("Table 2.1 How the studies compare",r.x,190);let t=[0,190,400,580],i=["Study","Sleep by","Marks from","Design"],n=[["Study 1","Diary","Records","One time"],["Study 2","Recall","Self-report","One time"],["Study 3","Wrist device","Records","Two terms"],["Study 4","Recall","Records","One time"],["Study 5","Diary","Self-report","One time"],["Study 6","Diary","Records","Two terms"]],s=226,o=a=>{e.lineWidth=a,e.strokeStyle=vn,e.beginPath(),e.moveTo(r.x,s),e.lineTo(r.x+r.w,s),e.stroke()};o(4),s+=50,e.font=`400 30px ${Ei}`,i.forEach((a,l)=>e.fillText(a,r.x+t[l],s)),s+=24,o(2),s+=52;for(let a of n)e.font=`400 29px ${Ei}`,a.forEach((l,c)=>e.fillText(l,r.x+t[c],s)),s+=56;return s-=22,o(4),s=Ks(r,"2.3 What nobody has asked",s+100,38),s=Si(r,"None of these studies looked only at students who live in a hostel, where the hours of sleep depend on roommates, mess timings and shared rooms.",s+6),Si(r,"That is the gap this thesis sets out to fill.",s+6,{indent:50}),fs(r,"27")}function IR(){let r=us("right"),e=uS(r,3,"Method");return e=Si(r,"A one-time survey was chosen because it could be completed within a single semester. It can show whether sleep and marks move together. It cannot show that one causes the other.",e,{indent:50}),e=Ks(r,"3.1 Who was asked, and how",e+50,38),e=Si(r,"Every student in four hostels was invited. Sleep was recorded for seven nights in a diary, and semester marks were taken from the examination office with written consent.",e+6),e=Ks(r,"3.2 Plan of analysis",e+50,38),e=Si(r,"The plan was fixed before any data were seen. The relation between sleep and marks is tested with a correlation coefficient, reported with its confidence interval.",e+6),Si(r,"The null hypothesis is that there is no association between the two.",e+6,{indent:50}),fs(r,"33")}function LR(r=212,e=.31){let t=20260704,i=()=>(t=t*1664525+1013904223>>>0,(t+.5)/4294967296),n=()=>Math.sqrt(-2*Math.log(i()))*Math.cos(2*Math.PI*i()),s=u=>{let f=u.reduce((m,g)=>m+g)/r,d=u.map(m=>m-f),h=Math.sqrt(d.reduce((m,g)=>m+g*g,0)/r);return d.map(m=>m/h)},o=s(Array.from({length:r},n)),a=s(Array.from({length:r},n)),l=o.reduce((u,f,d)=>u+f*a[d],0)/r,c=s(a.map((u,f)=>u-l*o[f]));return o.map((u,f)=>[u,e*u+Math.sqrt(1-e*e)*c[f]])}function DR(){let r=us("left"),{ctx:e}=r,t=Ks(r,"4.1 The sample",190);t=Si(r,"Of the students invited, 212 returned a complete diary. Figure 4.1 plots each of them once.",t+6);let i=r.x+80,n=t+30,s=r.w-90,o=560;e.strokeStyle=vn,e.lineWidth=2.5,e.beginPath(),e.moveTo(i,n),e.lineTo(i,n+o),e.lineTo(i+s,n+o),e.stroke();let a=c=>i+s*(.5+c/6.4),l=c=>n+o*(.5-c/6.4);e.fillStyle="rgba(23,25,26,.62)";for(let[c,u]of LR())e.beginPath(),e.arc(a(c),l(u),5.4,0,7),e.fill();return e.strokeStyle="#a3111f",e.lineWidth=5,e.beginPath(),e.moveTo(a(-3),l(-.93)),e.lineTo(a(3),l(.93)),e.stroke(),e.fillStyle=vn,e.font=`400 26px ${Ei}`,e.textAlign="center",[4,5,6,7,8,9].forEach((c,u)=>e.fillText(c,i+s*(u+.5)/6,n+o+38)),e.fillText("Hours of sleep a night",i+s/2,n+o+82),e.save(),e.translate(r.x+22,n+o/2),e.rotate(-Math.PI/2),e.fillText("Semester marks",0,0),e.restore(),e.fillStyle=ja,e.fillText("Figure 4.1 Sleep and marks for 212 students",r.x+r.w/2,n+o+150),fs(r,"55")}function NR(){let r=us("right"),e=Ks(r,"4.2 Sleep and semester marks",190);return e=Si(r,"The survey was completed by 212 hostel students. Sleep duration and semester marks were significantly correlated (r = 0.31), which proves that sleeping longer improves marks. Many studies have reported similar findings [14]. Therefore the null hypothesis is accepted.",e+10,{size:33,lh:60}),e=Ks(r,"4.3 Marks by hostel",e+60,42),e=Si(r,"Marks were compared across the four hostels to check that no single building explains the pattern in Figure 4.1.",e+8,{size:33,lh:60}),Si(r,"The order of the hostels was the same in both semesters.",e+8,{size:33,lh:60,indent:50}),fs(r,"56")}function fS(r,e){return{fronts:[Fg(r,e),AR(),RR(),IR()],backs:[ER(),CR(),PR(),DR()],last:NR()}}var Ho=2.1,Ug=2.97,el=2,Di=3.09,ad=.05,tl=.17,ld=4,Qs=30;function OR(){let t=new Float32Array(65536),i=7,n=()=>(i=i*16807%2147483647)/2147483647,s=Array.from({length:32},()=>.72+n()*.5);for(let c=0;c<256;c++)for(let u=0;u<256;u++){let f=u/256*16,d=c/256*16,h=Math.floor(f),m=Math.floor(d),g=(h+m)%2===0,p=Math.sin(Math.PI*(f-h)),_=Math.sin(Math.PI*(d-m)),v=p*s[h]*(g?.62+.38*_:.42*(1-_)),T=_*s[16+m]*(g?.42*(1-p):.62+.38*p);t[c*256+u]=Math.max(v,T)+(n()-.5)*.1}let o=(c,u)=>t[(u+256)%256*256+(c+256)%256],a=new Uint8Array(256*256*4);for(let c=0;c<256;c++)for(let u=0;u<256;u++){let f=(o(u-1,c)-o(u+1,c))*1.5,d=(o(u,c-1)-o(u,c+1))*1.5,h=(c*256+u)*4;a[h]=127.5+Zi.clamp(f,-1,1)*127,a[h+1]=127.5+Zi.clamp(d,-1,1)*127,a[h+2]=Zi.clamp(o(u,c),0,1)*255,a[h+3]=255}let l=new Wa(a,256,256,On);return l.wrapS=l.wrapT=Gs,l.minFilter=fr,l.magFilter=Ii,l.generateMipmaps=!0,l.anisotropy=8,l.needsUpdate=!0,l}function dS(r){let e=new Fo(r);return e.colorSpace=mr,e.anisotropy=8,e.generateMipmaps=!0,e.minFilter=fr,e}function cd(r,e){let t=new Fo(r);return t.colorSpace=qi,t.anisotropy=e,t.generateMipmaps=!0,t.minFilter=fr,t}function Yc(r,{mode:e=0,foil:t=null,rect:i=[0,0,1,1]}={}){let n=new wc({color:16777215,roughness:.86,metalness:0,sheen:.55,sheenRoughness:.55});n.color=r.cloth,n.sheenColor=r.sheen;let s={value:t},o={value:new Ot(...i)};return n.customProgramCacheKey=()=>"cloth"+e,n.onBeforeCompile=a=>{Object.assign(a.uniforms,{uWeave:{value:r.weave},uFoil:s,uRect:o,uReveal:r.reveal,uGold:r.gold,uFlash:r.flash,uSweep:r.sweep}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOP; varying vec3 vON;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOP = position; vON = normal;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vOP; varying vec3 vON;
        uniform sampler2D uWeave; uniform sampler2D uFoil; uniform vec4 uRect; uniform vec3 uGold; uniform float uFlash; uniform float uSweep; uniform float uReveal;
        float hash21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
        float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),mix(hash21(i+vec2(0,1)),hash21(i+vec2(1,1)),f.x),f.y); }
        float foilAt(vec2 uv){ return texture2D(uFoil, uv).r; }`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 an = abs(vON);
        vec2 wuv; vec3 wT, wB;
        if (an.z >= an.x && an.z >= an.y) { wuv = vOP.xy; wT = vec3(1,0,0); wB = vec3(0,1,0); }
        else if (an.x >= an.y) { wuv = vOP.zy; wT = vec3(0,0,1); wB = vec3(0,1,0); }
        else { wuv = vOP.xz; wT = vec3(1,0,0); wB = vec3(0,0,1); }
        vec4 weave = texture2D(uWeave, wuv * 2.6);
        float slub = vnoise(wuv * vec2(9., 60.)) * .5 + vnoise(wuv * vec2(60., 9.)) * .5;
        diffuseColor.rgb *= (.80 + .30 * weave.b) * (.92 + .16 * slub);
        float foil = 0., gate = 0.; vec2 fuv = vec2(0.);
        #if CLOTH_MODE == 1
          fuv = (vOP.xy - uRect.xy) / uRect.zw; gate = step(.6, vON.z); foil = foilAt(fuv) * gate;
        #elif CLOTH_MODE == 2
          fuv = (vOP.zy - uRect.xy) / uRect.zw; gate = step(.34, -vON.x) * step(abs(vOP.z), .392); foil = foilAt(fuv) * gate;
        #endif
        #if CLOTH_MODE > 0
          foil *= smoothstep(0., .05, uReveal - (fuv.x * .8 + fuv.y * .45));
        #endif
        /* threads show through where the foil is thin */
        foil *= .9 + .1 * smoothstep(.1, .5, weave.b);
        float crinkle = vnoise(wuv * 34.) * .6 + vnoise(wuv * 90.) * .4;
        diffuseColor.rgb = mix(diffuseColor.rgb, uGold * (.94 + .1 * crinkle), foil);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(roughness, .27 + .1 * crinkle, foil);").replace("#include <metalnessmap_fragment>","float metalnessFactor = mix(metalness, 1., foil);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          vec3 t = normalize((viewMatrix * vec4(mat3(uModel) * wT, 0.)).xyz), b = normalize((viewMatrix * vec4(mat3(uModel) * wB, 0.)).xyz);
          vec2 g = (weave.rg * 2. - 1.) * mix(.5, .05, foil);
          #if CLOTH_MODE > 0
            /* pressed edge around the lettering */
            vec2 e = vec2(1.2 / 1024., 1.2 / 1448.);
            g += vec2(foilAt(fuv + vec2(e.x, 0.)) - foilAt(fuv - vec2(e.x, 0.)), foilAt(fuv + vec2(0., e.y)) - foilAt(fuv - vec2(0., e.y))) * .55 * gate;
            g += (vec2(vnoise(wuv * 14.), vnoise(wuv * 14. + 40.)) - .5) * .1 * foil;
          #endif
          normal = normalize(normal + t * g.x + b * g.y);
        }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        #if CLOTH_MODE == 1
          float band = exp(-pow((fuv.x * .8 + fuv.y * .45 - uSweep) * 9., 2.));
          totalEmissiveRadiance += uGold * foil * (band * 1.25 + uFlash * .5 * smoothstep(.62, .74, fuv.y) + uFlash * .5 * (1. - smoothstep(.12, .2, fuv.y)));
        #endif`).replace("void main() {",`uniform mat4 uModel;
void main() {`).replace("#include <common>",`#define CLOTH_MODE ${e}
#include <common>`),a.uniforms.uModel=n.userData.uModel},n.userData.uModel={value:null},n.userData.uFoil=s,n.userData.uRect=o,n}function qc(r){return r.material.userData.uModel.value=r.matrixWorld,r}function FR(){let i=[],n=[],s=(c,u)=>{for(let f=0;f<=28;f++){let d=f/28*Math.PI;i.push(-(.115-c)*Math.sin(d),u,(.5-c*.4)*Math.cos(d))}},o=(c,u)=>{for(let f=0;f<28;f++)n.push(c+f,u+f,c+f+1,u+f,u+f+1,c+f+1)};s(0,-Di/2),s(0,Di/2),o(29,0),s(0,Di/2),s(.045,Di/2),o(87,58),s(0,-Di/2),s(.045,-Di/2),o(116,145),s(.045,-Di/2),s(.045,Di/2),o(174,203);let l=new hr;return l.setAttribute("position",new ln(new Float32Array(i),3)),l.setIndex(n),l.computeVertexNormals(),l}function pS(r){let e=Go(256,256),t=e.getContext("2d");t.fillStyle="#eceeea",t.fillRect(0,0,256,256);let i=11,n=()=>(i=i*16807%2147483647)/2147483647;for(let o=0;o<256;o++)t.fillStyle=`rgba(60,66,64,${(.04+n()*.3).toFixed(3)})`,n()>.35&&(r?t.fillRect(o,0,1,256):t.fillRect(0,o,256,1));let s=new Fo(e);return s.colorSpace=qi,s.wrapS=s.wrapT=Gs,s.anisotropy=8,s}function UR(r,e){let t=r.getContext("2d"),{width:i,height:n}=r,s=t.createImageData(i,n),o=new $e(e).convertLinearToSRGB(),a=new $e(1,1,1),l=new $e(.95,.8,.52),c=[o.clone().lerp(a,.06),o.clone().lerp(l,.72),o.clone().multiplyScalar(.55),o.clone().lerp(a,.5),o.clone().lerp(a,.2)],u=[0,.34,.38,.6,.65,.87,1],f=[0,1,2,3,0,4],d=7,h=(m,g,p)=>m+(g-m)*p;for(let m=0;m<n;m++)for(let g=0;g<i;g++){let p=g/i,_=m/n,v=Math.abs(p*d%1-.5)*2,T=_*10+v*v*1.5+Math.sin(p*21+_*5)*.2+Math.sin(_*31+p*11)*.1+Math.sin(p*6.3+_*9)*.45,y=T-Math.floor(T),S=0;for(;y>u[S+1];)S++;let M=Math.hypot(12/n,(3*v*d*2+5)/i)*.75,x=u[S+1]-y,b=y-u[S],R=c[f[S]],A=x<b?c[f[(S+1)%6]]:c[f[(S+5)%6]],N=.5*Math.max(0,1-Math.min(x,b)/M),O=(m*i+g)*4;s.data[O]=h(R.r,A.r,N)*255,s.data[O+1]=h(R.g,A.g,N)*255,s.data[O+2]=h(R.b,A.b,N)*255,s.data[O+3]=255}t.putImageData(s,0,0)}function mS(r){let e=new Va;e.background=new $e(1381914);let t=(s,o,a,l,c,u)=>{let f=new Jt(new cs(s,o),new Ha({side:Nn}));f.material.color.setScalar(u),f.position.set(a,l,c),f.lookAt(0,0,0),e.add(f)};t(7,2.2,-2,6,5,9),t(1.4,7,7,1,3.5,7),t(1.1,8,-7,0,2,6),t(9,1,1,-5.5,5,2.2),t(2.4,2.4,2.5,2.5,8,5),t(14,9,0,0,-9,.7),t(.5,9,3.6,0,7,6);let i=new Ja(r),n=i.fromScene(e,.025).texture;return i.dispose(),n}function gS(r,{seal:e,maxDpr:t=2,preserve:i=!1}){let n=new id({canvas:r,alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:i});n.toneMapping=Lc,n.toneMappingExposure=1.04,n.shadowMap.enabled=!0,n.shadowMap.type=Zs,n.setClearColor(0,0);let s=Math.min(8,n.capabilities.getMaxAnisotropy()),o=new Va,a=new an(26,1,.1,60);a.position.z=11,o.environment=mS(n),o.environmentIntensity=.78;let l=new Pc(16777215,2.15);l.position.set(-3.4,5.2,7.5),l.castShadow=!0,l.shadow.mapSize.set(512,512),l.shadow.radius=9,l.shadow.blurSamples=18,l.shadow.bias=-4e-4,l.shadow.normalBias=.02,Object.assign(l.shadow.camera,{left:-4.6,right:4.6,top:4,bottom:-4,near:1,far:22});let c=new Ac(16777215,14210262,.55);o.add(l,l.target,c);let u=new Jt(new cs(40,24),new bc({opacity:.4}));u.position.z=-1.35,u.receiveShadow=!0,o.add(u);let f={weave:OR(),cloth:new $e(hi.phd.cloth),sheen:new $e(hi.phd.set),gold:{value:new $e("#ffcf73")},flash:{value:0},sweep:{value:-1},reveal:{value:2}},d=Go(),h=Go(256,1448),m=dS(d),g=dS(h),p={title:hi.phd.coverTitle,name:"Your name",line:hi.phd.coverLine},_=new Zn,v=new Zn;_.add(v),o.add(_);let T=ye=>(ye.castShadow=ye.receiveShadow=!0,ye),y=new Zn,S=new Zn;v.add(y,S);let M=new sd(el,Di,ad,3,.02),x=qc(T(new Jt(M,Yc(f,{mode:1,foil:m,rect:[-el/2,-Di/2,el,Di]}))));x.position.set(tl+el/2,0,ad/2);let b=qc(T(new Jt(new ur(tl+.05,Di,.018),Yc(f))));b.position.set(tl/2-.005,0,.012);let R=Go(640,905),A=cd(R,s),N=new Jt(new cs(Ho-.02,Ug),new Uo({map:A,roughness:.7}));N.rotation.y=Math.PI,N.position.set(Ho/2,0,-.004),N.receiveShadow=!0,y.add(x,b,N);let O=qc(T(new Jt(M,Yc(f))));O.position.set(tl+el/2,0,-ad/2);let L=qc(T(new Jt(b.geometry,Yc(f))));L.position.set(tl/2-.005,0,-.012),S.add(O,L);let B=qc(T(new Jt(FR(),Yc(f,{mode:2,foil:g,rect:[-.5,-Di/2,1,Di]}))));v.add(B);let G=()=>new Uo({color:16777215,roughness:.92,envMapIntensity:.9}),Y=pS(!0),U=pS(!1),j=G(),J=G();j.map=Y,J.map=U;for(let ye of[j,J])ye.emissive.set(16777215),ye.emissiveMap=ye.map,ye.emissiveIntensity=.42;let P=G();P.color.set("#f6f7f5");let se=fS(p,e),fe=G();fe.map=cd(se.last,s);let Se=new ur(Ho,Ug,1);Se.translate(0,0,-.5);let q=T(new Jt(Se,[j,j,J,J,fe,P]));q.position.x=Ho/2;let pe=T(new Jt(Se,[j,j,J,J,P,P]));pe.position.x=-Ho/2,v.add(q,pe);let ve=[];for(let ye=0;ye<ld;ye++){let Ge=new hr,Qe=(Qs+1)*2,k=new Float32Array(Qe*2),Ze=[];for(let Ce=0;Ce<=Qs;Ce++)if(k.set([Ce/Qs,0,Ce/Qs,1],Ce*4),Ce<Qs){let Ne=Ce*2;Ze.push(Ne,Ne+2,Ne+1,Ne+1,Ne+2,Ne+3)}Ge.setAttribute("position",new ln(new Float32Array(Qe*3),3)),Ge.setAttribute("normal",new ln(new Float32Array(Qe*3),3)),Ge.setAttribute("uv",new ln(k,2)),Ge.setIndex(Ze);let Xe=G();Xe.map=cd(se.fronts[ye],s),Xe.side=Dr,Xe.shadowSide=Nn;let Be=G();Be.map=cd(se.backs[ye],s),Be.side=Li,Be.map.wrapS=Gs,Be.map.repeat.x=-1;let me=new Jt(Ge,Xe),je=new Jt(Ge,Be);me.castShadow=!0,me.receiveShadow=je.receiveShadow=!0,me.frustumCulled=je.frustumCulled=!1,v.add(me,je),ve.push({g:Ge,fm:me,bm:je,p:-1})}function Me(ye,Ge,Qe,k){let Ze=ye.g.attributes.position.array,Xe=ye.g.attributes.normal.array,Be=Math.sin(Math.PI*Ge),me=(Ho-.012)/Qs,je=0,Ce=Zi.lerp(Qe,k,Ge);for(let Ne=0;Ne<=Qs;Ne++){let C=Ne/Qs,w=Zi.clamp(Ge*1.55-.55*(1-C),0,1),Z=Math.PI*(w*w*(3-2*w))-Be*.5*Math.sin(Math.PI*C)*(Ge-.35),ue=Math.cos(Z),ce=Math.sin(Z);Ne&&(je+=ue*me,Ce+=ce*me);for(let _e=0;_e<2;_e++){let xe=(Ne*2+_e)*3;Ze[xe]=je,Ze[xe+1]=(_e-.5)*(Ug-.012),Ze[xe+2]=Ce,Xe[xe]=-ce,Xe[xe+1]=0,Xe[xe+2]=ue}}ye.g.attributes.position.needsUpdate=ye.g.attributes.normal.needsUpdate=!0}let he={x:.5,y:0,h:.8,rx:.06,ry:.5,rz:-.05,open:0,turn:0,float:1,fx:.5,fy:.5},Ue={rx:0,ry:0,y:0,press:0},ot=hi.phd.thick,Ee=1,We=1,Fe=Math.tan(Zi.degToRad(13))*11;function Ae(){let ye=ot,Ge=he.open,Qe=Zi.clamp(Ge,0,1),k=Zi.clamp(he.turn,0,ld),Ze=ye/2,Xe=Zi.lerp(.004,ye*.5,k/ld)*Qe,Be=ye-Xe;q.position.z=Ze,q.scale.z=Be,pe.position.z=Ze-.004,pe.scale.z=Math.max(Xe,.001),pe.visible=k>.98;let me=-Math.PI*(Qe*Qe*(3-2*Qe));y.rotation.y=me,y.position.set(0,0,Zi.lerp(Ze+.012,Ze-Xe-.02,Qe)),S.position.z=Ze-Be-.004,B.scale.set(1,1,(ye+ad*2+.02)*(1-.35*Qe)),B.position.set(Zi.lerp(.012,-.02,Qe),0,-ye*.1*Qe),B.visible=Qe<.995,ve.forEach((Ne,C)=>{let w=Zi.clamp(he.turn-C,0,1),Z=.0035,ue=Ze+(ld-C)*Z,ce=Ze+(C+1)*Z,_e=w+ue*7;Ne.p!==_e&&(Me(Ne,w,ue,ce),Ne.p=_e),Ne.bm.visible=w>.001,Ne.fm.visible=!0}),v.position.x=-Zi.lerp((tl+el)/2-.04,0,Qe*Qe*(3-2*Qe));let je=he.h*2*Fe/Di,Ce=Ee/We;_.scale.setScalar(je*(1-Ue.press*.012)),_.position.set(he.x*Fe*Ce,(he.y+Ue.y)*Fe,0),_.rotation.set(he.rx+Ue.rx,he.ry+Ue.ry,he.rz),u.position.z=Zi.lerp(-1-.6*je,-.35-.38*je,Qe),l.shadow.camera.left=l.shadow.camera.bottom=-4.6*Math.max(1,je*.95),l.shadow.camera.right=l.shadow.camera.top=4.6*Math.max(1,je*.95),l.shadow.camera.updateProjectionMatrix(),l.target.position.copy(_.position),l.position.set(_.position.x-3.4,_.position.y+5.2,7.5)}function Le(){lS(d,p,e),m.needsUpdate=!0,hS(h,p,ot),g.needsUpdate=!0}let at=0;function te(){clearTimeout(at),at=setTimeout(()=>{let ye=ve[0].fm.material;ye.map.image=Fg(p,e),ye.map.needsUpdate=!0,_t.dirty=!0},260)}function Ye(ye){UR(R,ye),A.needsUpdate=!0}let _t={pose:he,extra:Ue,shared:f,renderer:n,scene:o,camera:a,dirty:!0,H:Di,W:Ho,setCover(ye){Object.assign(p,ye),Le(),te(),_t.dirty=!0},get cover(){return p},setThick(ye){ot=ye,_t.dirty=!0},get thick(){return ot},restamp:Le,setCloth(ye,Ge){f.cloth.set(ye),f.sheen.set(Ge),u.material.color.set(ye).multiplyScalar(.22),Ye(ye),_t.dirty=!0},lerpCloth(ye,Ge,Qe,k,Ze){f.cloth.set(ye).lerp(Tt.set(Ge),Ze),f.sheen.set(Qe).lerp(Tt.set(k),Ze),u.material.color.copy(f.cloth).multiplyScalar(.22),_t.dirty=!0},marble:Ye,relight(){o.environment=mS(n),_t.dirty=!0},setShadow(ye){u.material.opacity=.4*ye},resize(ye,Ge){Ee=ye,We=Ge,n.setPixelRatio(Math.min(window.devicePixelRatio||1,t)),n.setSize(ye,Ge,!1),a.aspect=ye/Ge,a.updateProjectionMatrix(),_t.dirty=!0},setDpr(ye){t=ye,_t.resize(Ee,We)},render(){Ae(),n.render(o,a),_t.dirty=!1}},Tt=new $e;return _t.focus=(ye,Ge,Qe)=>{let k=Qe*2*Fe/Di;return{x:-ye*k/(Fe*(Ee/We)),y:-Ge*k/Fe}},u.material.color.set(hi.phd.cloth).multiplyScalar(.22),Le(),Ye(hi.phd.cloth),_t}At.registerPlugin(rt,Mo,Lp,Co,au);rt.config({ignoreMobileResize:!0});var Ct=(r,e=document)=>e.querySelector(r),ps=(r,e=document)=>[...e.querySelectorAll(r)],Jc=document.documentElement,Ai=matchMedia("(prefers-reduced-motion: reduce)").matches,Kc=matchMedia("(hover: hover) and (pointer: fine)").matches,Br=matchMedia("(min-width: 60.01rem)"),wS=matchMedia("(min-width: 60.01rem), (min-aspect-ratio: 23/20)"),_S=matchMedia("(max-width: 60rem) and (max-height: 40rem)"),$c=At.utils.clamp(0,1),il=(r,e,t)=>{let i=$c((t-r)/(e-r));return i*i*(3-2*i)},xS=At.parseEase("power2.inOut"),ds=(r,e,t)=>r+(e-r)*t,Rt={canvas:Ct("#volume"),veil:Ct(".veil"),bar:Ct("#bar"),hero:Ct(".hero"),story:Ct(".story"),storyText:Ct(".story-text"),inside:Ct("#inside"),enquiry:Ct("#enquiry"),stand:Ct("#stand"),heroStand:Ct(".hero .stand"),h1:Ct("#headline"),motto:Ct(".motto"),row:Ct("#row")},js=null;!Ai&&Kc&&(js=new ov({autoRaf:!1,lerp:.11}),js.on("scroll",rt.update),At.ticker.add(r=>js.raf(r*1e3)),At.ticker.lagSmoothing(0));function TS(r,{focus:e=r,offset:t=0}={}){let i=r.getBoundingClientRect().top+window.scrollY-t;js?js.scrollTo(i,{duration:1.6,easing:At.parseEase("power3.inOut"),force:!0}):window.scrollTo({top:i,behavior:Ai?"auto":"smooth"}),e&&(e.matches("input, textarea, a, button")||e.setAttribute("tabindex","-1"),e.focus({preventScroll:!0}))}document.addEventListener("click",r=>{let e=r.target.closest('a[href^="#"]');if(!e||r.metaKey||r.ctrlKey)return;let t=Ct(e.getAttribute("href"));if(!t)return;r.preventDefault(),Hg(),e.dataset.pick&&rc(e.dataset.pick);let i=Ct("#topic");TS(t,{offset:["enquiry","top"].includes(t.id)?0:40,focus:e.dataset.pick&&Kc?i:t}),history.replaceState(null,"",e.getAttribute("href"))});Ct("#starter").addEventListener("submit",r=>{r.preventDefault(),TS(Rt.enquiry,{focus:Ct("#topic").value.trim()?Ct("#name"):Ct("#topic")})});var nl=Ct(".menu-button");function Hg(){Rt.bar.classList.remove("is-open"),nl.setAttribute("aria-expanded","false"),nl.firstElementChild.textContent="Menu"}nl.addEventListener("click",()=>{let r=Rt.bar.classList.toggle("is-open");nl.setAttribute("aria-expanded",String(r)),nl.firstElementChild.textContent=r?"Close":"Menu"});document.addEventListener("keydown",r=>{r.key==="Escape"&&Rt.bar.classList.contains("is-open")&&(Hg(),nl.focus())});var vS="";function BR(r,e){let i=r.top<=40&&r.bottom>40?"paper":e.top<=40?"cloth":window.scrollY<12?"clear":Xt.veil>.4?"paper":"cloth";i!==vS&&(vS=i,Rt.bar.dataset.on=i)}var kR=new IntersectionObserver(r=>r.forEach(e=>{let t=Ct(`#menu a[href="#${e.target.id}"]`);e.isIntersecting?t.setAttribute("aria-current","true"):t.removeAttribute("aria-current")}),{rootMargin:"-45% 0px -50% 0px"});["services","process","questions"].forEach(r=>kR.observe(document.getElementById(r)));var st=null,Xt={t:0,target:0,spin:0,enter:Ai?1:0,mode:"",drift:0},hn={x:0,y:0,sx:0,sy:0};Kc&&!Ai&&window.addEventListener("pointermove",r=>{hn.x=r.clientX/innerWidth*2-1,hn.y=r.clientY/innerHeight*2-1},{passive:!0});var Qc=1,ms=1;function kg(r,e){let t=Math.min(r.height*.93,r.width*(wS.matches?1.34:1.2))/ms;return{x:((r.left+r.width/2)/Qc-.5)*2,y:(.5-(r.top+r.height/2)/ms)*2,h:t,...e,open:0,turn:0}}var ES={rx:.07,ry:.5,rz:-.045},zR={rx:.05,ry:.3,rz:-.02},AS=null;function Wg(){Qc=Rt.canvas.clientWidth,ms=Rt.canvas.clientHeight;let r=Rt.heroStand.getBoundingClientRect();AS={left:r.left,top:r.top+window.scrollY,width:r.width,height:r.height},st?.resize(Qc,ms)}var zg=1.42,Vg=.84,CS=.6;function VR(r){let e=kg(AS,ES),t=wS.matches,i=t?Math.min(.64,.6*Qc*.67/ms):Math.min(.46,Qc*1.36/ms),n={x:t?.3:0,y:t?0:.3,h:i,rx:-.3,ry:-.13,rz:.012,open:1};if(!t){let f=st.focus(st.W*.36,0,i);n.x=f.x,n.rx=-.22,n.ry=-.06}let s=t?2.5:1.6,a={...st.focus(st.W*.53,.86,s),h:s,rx:0,ry:0,rz:0,open:1},l=xS($c((r-.08)/1.05)),c=xS($c((r-4.72)/.85)),u={};for(let f of["x","y","h","rx","ry","rz"])u[f]=ds(ds(e[f],n[f],l),a[f],c);u.y+=Math.sin($c((r-.08)/1.05)*Math.PI)*.06,u.ry+=(1-c)*l*Math.sin((r-1)*1.1)*.05,u.open=il(.38,1.2,r),u.turn=0;for(let f=0;f<4;f++)u.turn+=il(zg+f*Vg,zg+f*Vg+CS,r);return u}var GR=ps(".captions li"),yS=-1;function HR(r){let e=Math.max(0,Math.min(3,Math.floor((r-zg-CS*.45)/Vg)));e!==yS&&(yS=e,GR.forEach((t,i)=>t.classList.toggle("is-on",i===e)))}var SS=!1,hd=0,ud=2;function WR(r,e){let t=Math.min(e,60)/1e3,i=Rt.inside.getBoundingClientRect(),n=Rt.enquiry.getBoundingClientRect();if(BR(i,n),!st)return;let s=n.top<ms?"enquiry":"story";Xt.target=window.scrollY/window.innerHeight,Xt.t=js||Ai?Xt.target:ds(Xt.t,Xt.target,1-Math.exp(-t*12)),s!==Xt.mode&&(Xt.mode=s,Xt.t=Xt.target);let o=Xt.t,a=i.top<=0&&i.bottom>=window.innerHeight,l,c=0,u=!a;if(s==="enquiry"){let h=Rt.stand.getBoundingClientRect();l=kg(h,zR),Ai&&st.setShadow(1),u=u&&h.bottom>-ms*.2}else if(Ai){let h=Rt.heroStand.getBoundingClientRect();l=kg(h,ES),u=u&&h.bottom>0,st.setShadow($c((h.bottom/ms-.12)*3))}else l=VR(o),HR(o),c=il(5.28,5.52,o),u=u&&c<1,Rt.storyText.style.opacity=1-il(4.75,5,o),Rt.storyText.style.visibility=o>5?"hidden":"visible";if(c!==Xt.veil&&(Xt.veil=c,Rt.veil.style.opacity=c),u!==SS&&(SS=u,Rt.canvas.style.visibility=u?"visible":"hidden"),!u||document.hidden)return;let f=s==="enquiry"?1:1-il(.1,.9,o)*.75;if(hn.sx=ds(hn.sx,hn.x,1-Math.exp(-t*4)),hn.sy=ds(hn.sy,hn.y,1-Math.exp(-t*4)),!Ai){let h=s==="enquiry"?1:1-il(4.6,5.1,o);st.extra.y=Math.sin(r*.8)*.012*f*h,st.extra.ry=(hn.sx*.13*f+hn.sx*.03+Math.sin(r*.55)*.025*f)*h,st.extra.rx=(hn.sy*.07*f+Math.sin(r*.7+1)*.012*f)*h,st.scene.environmentRotation.set(hn.sy*.25,hn.sx*.7+Math.sin(r*.35)*.16,0)}let d=Xt.enter;l.ry+=(1-d)*2.5+Xt.spin,l.y-=(1-d)*.5,l.h*=ds(.82,1,d),l.rz+=(1-d)*.2,Object.assign(st.pose,l),(!Ai||st.dirty||Xt.last!==window.scrollY)&&(Xt.last=window.scrollY,st.render()),e>30&&r>4?++hd>45&&ud>1&&(ud=Math.max(1,ud-.5),hd=0,st.setDpr(ud)):hd=Math.max(0,hd-.5)}At.ticker.add(WR);function XR(){st&&(st.setCover(rr.cover),!Ai&&(At.fromTo(st.shared.flash,{value:1},{value:0,duration:.9,ease:"power2.out",overwrite:!0}),At.fromTo(st.extra,{press:1},{press:0,duration:.7,ease:"elastic.out(1, 0.45)",overwrite:"auto"})))}var Bg=!1;cu("cover",()=>{Ct("#signed").textContent=rr.cover.name,!Bg&&(Bg=!0,requestAnimationFrame(()=>{Bg=!1,XR()}))});function RS(r=0){st&&!Ai&&At.fromTo(st.shared.sweep,{value:-.3},{value:1.6,duration:1.7,delay:r,ease:"power1.inOut",overwrite:!0})}var fd=rr.work,MS=null;function YR(r){if(!st){fd=r;return}let e=hi[fd],t=hi[r];if(fd=r,MS?.kill(),Ai){st.setCloth(t.cloth,t.set),st.setThick(t.thick),st.setCover(rr.cover),st.restamp();return}let i={t:0},n=st.thick,s=!1;Xt.spin=Xt.spin%(Math.PI*2),MS=At.timeline({onComplete:()=>{Xt.spin=0,st.marble(t.cloth)}}).to(Xt,{spin:Math.PI*2,duration:1.35,ease:"power3.inOut"},0).to(i,{t:1,duration:.5,ease:"none",onUpdate(){st.lerpCloth(e.cloth,t.cloth,e.set,t.set,i.t),st.setThick(ds(n,t.thick,i.t)),i.t>.5&&!s&&(s=!0,st.setCover(rr.cover))}},.42).add(()=>{st.setCover(rr.cover),RS()},.95)}var Zc=null;function PS(r,e=0){Zc?.revert(),Rt.h1.textContent=r,!Ai&&(Zc=Mo.create(Rt.h1,{type:"lines,words",mask:"lines",aria:"none",linesClass:"h1-line"}),At.from(Zc.words,{yPercent:115,rotation:4,duration:1.15,ease:"expo.out",stagger:.035,delay:e,onComplete(){Zc?.revert(),Zc=null}}))}cu("work",r=>{YR(r),PS(hi[r].headline)});cu("sent",()=>{st&&!Ai&&(At.to(Xt,{spin:"+="+Math.PI*2,duration:1.6,ease:"power3.inOut",onComplete(){Xt.spin=0}}),RS(.7))});function qR(r,e,t){let i=t*7919+13,n=d=>(i=i*16807%2147483647,(i/2147483647-.5)*d),{x:s,y:o,w:a,h:l}=e;if(r==="ring"){let d=s+a/2,h=o+l*.52,m=a/2+l*.2,g=l*.56,p="";for(let _=0;_<=26;_++){let v=-2.3+_/26*(Math.PI*2+.55),T=1+_/26*.07;p+=`${_?"L":"M"}${(d+Math.cos(v)*m*T+n(1.6)).toFixed(1)} ${(h+Math.sin(v)*g*T+n(1.6)).toFixed(1)}`}return p}let c=r==="strike"?o+l*.56:o+l*.96,u=Math.max(3,Math.round(a/34)),f="";for(let d=0;d<=u;d++)f+=`${d?"L":"M"}${(s-3+(a+6)*d/u).toFixed(1)} ${(c+n(r==="strike"?5:3)-d/u*2).toFixed(1)}`;return r==="strike"&&(f+=`M${(s-1).toFixed(1)} ${(c+7).toFixed(1)}L${(s+a+5).toFixed(1)} ${(c-6).toFixed(1)}`),f}function ZR(){let r=Ct(".draft"),e=Ct(".revised"),t=Ct(".pen"),i=ps(".notes li"),n=ps(".versions button"),s=Ct(".marking"),o=i.map(g=>Mo.create(g,{type:"words",aria:"none"}).words),a=Mo.create(Ct("p",e),{type:"words",aria:"none"}).words,l=0,c=[],u=()=>!Br.matches;function f(){let g=r.getBoundingClientRect();t.replaceChildren(),c=i.map(()=>[]),ps("mark",r).forEach((p,_)=>{for(let v of p.getClientRects()){if(v.width<6)continue;let T=document.createElementNS("http://www.w3.org/2000/svg","path");T.setAttribute("d",qR(p.dataset.pen,{x:v.left-g.left,y:v.top-g.top,w:v.width,h:v.height},_+1)),t.append(T),c[p.dataset.note-1].push(T)}}),c.forEach((p,_)=>At.set(p,{drawSVG:_<l?"100%":"0%"}))}function d(g,p=!1){let _=p?0:1;i.forEach((T,y)=>{let S=y<g,M=u()?y===Math.min(g,4)-1:S;(S!==y<l||p)&&At.to(c[y],{drawSVG:S?"100%":"0%",duration:.6*_,stagger:.32*_,ease:"power2.inOut",overwrite:!0}),At.to(T,{autoAlpha:M?g===5?.8:1:0,duration:.25*_,overwrite:!0}),M&&!(y<l)&&!p?At.fromTo(o[y],{opacity:0},{opacity:1,duration:.18,stagger:.045,delay:.35,overwrite:!0}):At.set(o[y],{opacity:1,overwrite:!0})});let v=g===5;(v!==(l===5)||p)&&(At.to(r,{autoAlpha:v?0:1,duration:.4*_,overwrite:!0}),At.to(e,{autoAlpha:v?1:0,duration:.4*_,delay:v?.25*_:0,overwrite:!0}),v&&!p&&At.fromTo(a,{opacity:0},{opacity:1,duration:.3,stagger:.022,delay:.35,overwrite:!0}),n.forEach(T=>T.setAttribute("aria-pressed",String(T.dataset.version==="revised"===v)))),l=g}let h=[.04,.21,.38,.55,.76],m=rt.create({trigger:s,start:()=>_S.matches?"top 55%":"top top",end:()=>_S.matches?"bottom 75%":"bottom bottom",onUpdate:g=>{let p=h.filter(_=>g.progress>=_).length;p!==l&&d(p)},onRefresh:()=>{f(),d(l,!0)}});f(),d(0,!0),n.forEach(g=>g.addEventListener("click",()=>{let p=g.dataset.version==="revised"?.86:.68,_=ds(m.start,m.end,p);js?js.scrollTo(_,{duration:.8,force:!0}):window.scrollTo({top:_,behavior:"smooth"})}))}var rl=ps(".volume");function Gg(r,e){r.classList.toggle("is-open",e),Ct(".spine",r).setAttribute("aria-expanded",String(e))}function IS(){let r=rl.find(e=>e.classList.contains("is-open"))||rl[0];rl.forEach(e=>Gg(e,Br.matches&&e===r))}IS();Br.addEventListener("change",IS);function LS(){let r=Ct("#card-table");Br.matches?r.removeAttribute("tabindex"):r.tabIndex=0}LS();Br.addEventListener("change",LS);function DS(){if(!Br.matches){Rt.row.style.removeProperty("--leaf");return}let r=ps(".spine",Rt.row).reduce((e,t)=>e+t.offsetWidth,0);Rt.row.style.setProperty("--leaf",Rt.row.clientWidth-r+"px")}rl.forEach(r=>Ct(".spine",r).addEventListener("click",()=>{let e=r.classList.contains("is-open");e&&Br.matches||(Br.matches?rl.forEach(t=>Gg(t,t===r)):Gg(r,!e),Ai||At.from(ps(".leaf p, .leaf li, .leaf .button",r),{opacity:0,y:16,duration:.7,stagger:.045,delay:.32,ease:"power3.out",overwrite:!0,clearProps:"all"}),Br.matches||setTimeout(()=>rt.refresh(),760))}));function $R(){if(At.from(rl,{yPercent:16,opacity:0,duration:1.1,ease:"expo.out",stagger:.09,clearProps:"transform,opacity",scrollTrigger:{trigger:Rt.row,start:"top 78%",once:!0}}),Br.matches){let o=Ct("#card-table"),a=ps("li",o);if(a.length){let l=()=>{let c=o.getBoundingClientRect();return{x:c.left+c.width/2,y:c.top+c.height}};At.from(a,{x:(c,u)=>{let f=u.getBoundingClientRect();return l().x-f.left-f.width/2},y:(c,u)=>{let f=u.getBoundingClientRect();return l().y-f.top-f.height*.2},rotation:c=>c%2?14:-14,opacity:0,duration:1.15,ease:"expo.out",stagger:.08,scrollTrigger:{trigger:o,start:"top 72%",once:!0},onComplete(){Kc&&(Jc.classList.add("can-drag"),Co.create(a,{type:"x,y",inertia:!0,bounds:"#reviews",edgeResistance:.75,zIndexBoost:!0,allowContextMenu:!0,cursor:"",activeCursor:""}))}})}}ps(".contents li").forEach(o=>At.from(Ct("i",o),{clipPath:"inset(0 100% 0 0)",duration:1.3,ease:"power3.inOut",scrollTrigger:{trigger:o,start:"top 80%",once:!0}}));let r=Mo.create("#declaration-title",{type:"words"}).words;At.fromTo(r,{opacity:.6},{opacity:1,stagger:.1,ease:"none",scrollTrigger:{trigger:"#declaration-title",start:"top 78%",end:"bottom 52%",scrub:!0}}),At.fromTo("#signed",{clipPath:"inset(-20% 100% -20% 0)"},{clipPath:"inset(-20% -5% -20% 0)",duration:1.5,delay:.9,ease:"power1.inOut",scrollTrigger:{trigger:".signature",start:"top 82%",once:!0}}),At.from(".signature i",{scaleX:0,duration:1.4,ease:"power3.inOut",scrollTrigger:{trigger:".signature",start:"top 88%",once:!0}});let e=[Rt.row,Rt.motto],t=new Set,i=new IntersectionObserver(o=>o.forEach(a=>a.isIntersecting?t.add(a.target):t.delete(a.target)));e.forEach(o=>i.observe(o));let n=40,s=0;At.ticker.add(o=>{if(!t.size)return;let a=Kc?50+hn.sx*0+hn.x*50:50+Math.sin(window.scrollY/260)*50;n=ds(n,a,.07),Math.abs(n-s)>.2&&(s=n,t.forEach(l=>l.style.setProperty("--shine",n.toFixed(1)+"%")))})}var NS=r=>Promise.all(r.map(e=>document.fonts.load(e)));NS(['400 40px "Rozha"','500 20px "Anek"']).then(()=>{DS(),Ai||(PS(hi[rr.work].headline,.1),At.from(".hero-sub, .starter > *",{opacity:0,y:22,duration:1,ease:"power3.out",stagger:.08,delay:.45,clearProps:"transform,opacity"}))});document.fonts.ready.then(()=>{Ai||(ZR(),$R()),rt.refresh()});async function JR(){let r=new Image;r.src="assets/seal.svg",await Promise.all([r.decode(),NS(['400 40px "Rozha"','400 40px "Tiro"','500 20px "Anek"'])]),st=gS(Rt.canvas,{seal:r});let e=hi[rr.work];fd=rr.work,st.setCloth(e.cloth,e.set),st.setThick(e.thick),st.setCover(rr.cover),Rt.canvas.addEventListener("webglcontextlost",()=>Jc.classList.add("gl-lost")),Rt.canvas.addEventListener("webglcontextrestored",()=>{st.relight(),Jc.classList.remove("gl-lost")}),Wg(),!Ai&&(st.shared.reveal.value=-.1,At.timeline().to(Xt,{enter:1,duration:2.1,ease:"expo.out"},0).to(st.shared.reveal,{value:1.4,duration:1.5,ease:"power1.inOut",onComplete(){st.shared.reveal.value=2}},.55).fromTo(st.shared.sweep,{value:-.3},{value:1.6,duration:1.7,ease:"power1.inOut"},.5))}JR().catch(r=>{console.warn("The 3D volume could not start, showing a picture instead.",r),st=null,Jc.classList.add("no-gl"),Jc.classList.remove("opens"),Rt.canvas.style.display="none",Rt.veil.style.opacity=0,Object.assign(Rt.storyText.style,{opacity:1,visibility:"visible"}),rt.refresh()});var bS=window.innerWidth;new ResizeObserver(()=>{Wg(),DS(),window.innerWidth!==bS&&(bS=window.innerWidth,Hg())}).observe(Rt.canvas);window.addEventListener("load",()=>{Wg(),rt.refresh()});})();
