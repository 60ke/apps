export const css=`
*{box-sizing:border-box}
:root{--ink:#12362e;--sub:#5a746c;--stroke:#dce9e3;--green:#097552;--mint:#85d5b4;--pale:#eff7f3}
body{margin:0;background:linear-gradient(170deg,#eaf7f1,transparent 520px),#f5f9f7;color:var(--ink);font:14px/1.55 system-ui,"PingFang SC","Microsoft YaHei",sans-serif;font-variant-numeric:tabular-nums}
.wrap{width:min(1160px,92%);margin:auto}
header{background:white;border-bottom:1px solid var(--stroke)}
.line,strong,nav,.legend,.metrics article,.group{display:flex;align-items:center}
.line{justify-content:space-between;gap:8px;flex-wrap:wrap}
header .line{height:66px}
strong{font-size:21px;letter-spacing:-.6px;gap:11px}
strong i{width:10px;height:10px;border-radius:3px;background:var(--green);box-shadow:12px 0 #32ad81,0 12px #32ad81,12px 12px var(--green);margin:-12px 12px 0 0}
a{color:var(--green);text-decoration:none;font-weight:550}
header a:hover{text-decoration:underline}
.intro{margin:32px 0 22px;gap:16px}
h1,h2,p{margin:0}
h1{font-size:32px;letter-spacing:-1px;line-height:1.35;margin-bottom:5px}
h2{font-size:18px}
p,footer,.legend{color:var(--sub);font-size:13px}
nav{border:1px solid var(--stroke);border-radius:10px;background:#fff;padding:4px}
nav a{text-align:center;padding:7px 16px;border-radius:7px;color:var(--sub)}
nav a:hover,tbody tr:hover{background:var(--pale)}
nav a[aria-current]{color:white;background:var(--green)}
article{border:1px solid var(--stroke);background:white;border-radius:15px;padding:22px;min-width:0;box-shadow:0 3px 10px #173d2b04}
.metrics,.panels{display:grid;gap:16px;margin-bottom:16px}
.metrics{grid-template-columns:repeat(4,1fr)}
.metrics article{gap:16px;padding:22px 18px;font-weight:600;font-size:15px}
.metrics div{padding-left:16px;border-left:1px solid var(--stroke)}
.metrics svg{color:var(--green);flex-shrink:0}
.metrics b{display:block;font-size:36px;line-height:1.25;margin:4px 0;letter-spacing:-1px}
.metrics p{font-weight:400;font-size:12px}
.metrics article:first-child{background:linear-gradient(115deg,#075039,#08744e);color:white;border-color:transparent;--green:white;--sub:#cbefdf;--stroke:#ffffff55}
.panels{grid-template-columns:minmax(0,1.85fr) minmax(345px,1fr);align-items:start}
.panels article{min-height:326px}
.legend{gap:14px;font-size:12px}
.legend span:before{content:'';display:inline-block;width:9px;height:9px;border-radius:2px;background:var(--green);margin-right:6px}
.legend span+span:before,.group i+i{background:var(--mint)}
.plot{position:relative;display:flex;height:170px;margin:28px 5px 38px 36px}
.tick{position:absolute;left:0;right:0;border-top:1px solid var(--stroke)}
.tick span,.group small{position:absolute;color:var(--sub);font-size:12px}
.tick span{right:calc(100% + 10px);transform:translateY(-50%)}
.group{position:relative;flex:1;align-items:end;justify-content:center;gap:min(2px,4%)}
.group i{width:34%;max-width:30px;background:var(--green);border-radius:3px 3px 0 0}
.group small{bottom:-25px}
.group em{display:none;position:absolute;bottom:55%;background:var(--ink);color:white;border-radius:7px;white-space:nowrap;padding:7px 10px;font:12px system-ui;z-index:1;pointer-events:none}
.group:hover,.group:focus{background:#0781580a}
.group:is(:hover,:focus) em{display:block}
.group:nth-child(-n+10) em{left:0}
.group:nth-last-child(-n+5) em{right:0;left:auto}
details{border-top:1px solid var(--stroke);padding-top:12px}
summary{cursor:pointer;color:var(--green);font-size:13px;width:fit-content}
.rank{display:grid;align-items:center;grid-template-columns:7em 1fr auto 48px;gap:10px;margin-top:25px}
.rank div,.rank i{display:block;background:#e3f2ea;border-radius:6px;height:9px}
.rank i{background:#15946b}
.rank p{text-align:right}
.scroll{overflow-x:auto;margin-top:16px}
table{width:100%;border-collapse:collapse;text-align:left;white-space:nowrap}
th,td{padding:12px 16px}
th{color:#3d6256;background:var(--pale);font-size:13px}
th:first-child{border-radius:8px 0 0 8px}
th:last-child{border-radius:0 8px 8px 0}
tr:not(:last-child) td{border-bottom:1px solid var(--stroke)}
td:last-child,th:last-child{text-align:right;font-weight:650}
.badge{display:inline-block;background:var(--pale);color:var(--green);font-size:12px;padding:3px 9px;border-radius:6px}
.empty{text-align:center;padding:70px 0}
footer{text-align:center;margin:22px 0 36px}
@media(max-width:1020px){.metrics{grid-template-columns:repeat(2,1fr)}.panels{grid-template-columns:1fr}.panels article{min-height:0}.rank{margin-top:18px}}
@media(max-width:620px){
header .line{height:58px}strong{font-size:18px}.intro{margin:21px 0 14px}h1{font-size:26px}h2{font-size:16px}
nav{width:100%}nav a{flex:1;padding:6px 0}
article,.metrics article{padding:15px;border-radius:12px}
.metrics,.panels{gap:10px;margin-bottom:10px}
.metrics svg{position:absolute;right:12px;top:15px;width:17px;height:17px}
.metrics article{position:relative;font-size:13px;align-items:start}
.metrics div{border:0;padding:0}
.metrics b{font-size:28px}.metrics p{font-size:11px}
.plot{margin-left:25px;margin-right:10px;height:140px}
.group small,.tick span{font-size:10px}
.plot:has(.group:nth-last-child(30)) .group small{display:none}
.plot:has(.group:nth-last-child(30)) .group:is(:nth-last-child(30),:nth-last-child(16),:last-child) small{display:block}
.group:nth-child(-n+15) em{left:0;right:auto}
.group:nth-child(n+16) em{right:0;left:auto}
.group:nth-last-child(-n+4) em{left:auto;right:0}
.group em{font-size:11px;padding:6px}
.rank{grid-template-columns:6.5em 1fr auto 40px;gap:7px;font-size:13px}
td,th{padding:10px 6px;font-size:12px}.badge{padding:2px 5px}
footer{font-size:12px}
}
`;
