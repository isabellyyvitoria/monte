// Monte sua rede — missões, cabos, ping e certificado
(function(){
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var ICONS = {
    notebook:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4.5" width="16" height="11" rx="1.5"/><path d="M2.5 19.5h19l-1.6-4H4.1z"/></svg>',
    pc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3.5" width="18" height="12.5" rx="1.5"/><path d="M12 16v3.5M8.5 21h7"/></svg>',
    switch:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4.5 4.5 7 7 9.5M17 4.5 19.5 7 17 9.5M4.5 7h15"/><rect x="2.5" y="12" width="19" height="7.5" rx="2"/><path d="M6 15.75h.01M10 15.75h.01M14 15.75h.01M18 15.75h.01"/></svg>',
    router:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 13V5.5M17.5 13V5.5"/><circle cx="6.5" cy="4" r="1" fill="currentColor"/><circle cx="17.5" cy="4" r="1" fill="currentColor"/><path d="M9.5 9.5a3.6 3.6 0 0 1 5 0"/><rect x="3" y="13" width="18" height="6.5" rx="2"/><path d="M6.5 16.25h.01M10 16.25h.01"/></svg>',
    server:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="7.5" rx="1.5"/><rect x="4" y="13.5" width="16" height="7.5" rx="1.5"/><path d="M7.5 6.75h.01M7.5 17.25h.01M11 6.75h6M11 17.25h6"/></svg>',
    internet:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 18.5a4.5 4.5 0 0 0 .4-8.97A6.5 6.5 0 0 0 5.2 11 4 4 0 0 0 6.5 18.5z"/></svg>'
  };

  var DEFS = {
    notebook:{name:"Notebook", kind:"host"},
    pc:{name:"PC", kind:"host"},
    switch:{name:"Switch", kind:"net"},
    router:{name:"Roteador", kind:"net"},
    server:{name:"Servidor", kind:"server"},
    internet:{name:"Internet", kind:"wan"}
  };
  var ORDER = ["notebook","pc","switch","router","server","internet"];

  var MISSIONS = [
    {
      id:"m1", label:"Notebook online",
      title:"Missão 1 · Notebook online",
      goal:"Faça o notebook acessar a internet. Parte da rede já está montada, mas tem algo faltando.",
      concept:"Conceitos: caminho físico, switch, roteador, DHCP, IP e DNS.",
      learn:"Explicação técnica: o switch distribui a rede local, o roteador faz a saída para a internet, o DHCP entrega IP, máscara, gateway e DNS, e o DNS traduz o nome do site.",
      hintArea:"Observe o caminho completo e depois a configuração de endereçamento do notebook e do roteador.",
      win:"O notebook está na internet: o ping passou pelo switch e pelo roteador, recebeu resposta e o nome do site resolveu. Cabo, IP e DNS funcionando juntos.",
      checks:[{label:"Notebook acessa a internet", type:"internet", src:"notebook"}],
      setup:function(){
        return {
          pos:{notebook:[16,72],pc:[15,22],switch:[43,44],router:[62,64],server:[85,82],internet:[84,18]},
          cables:[["notebook","switch"],["router","internet"]],
          cfg:{notebook:{ip:"auto",dns:"auto"},pc:{ip:"auto",dns:"auto"},router:{dhcp:false}}
        };
      }
    },
    {
      id:"m2", label:"PC no servidor",
      title:"Missão 2 · PC no servidor",
      goal:"Faça o PC alcançar o servidor de arquivos da empresa. Aqui não precisa de internet, só da rede local funcionando.",
      concept:"Conceitos: rede local, switch, endereço IP e comunicação pelo número.",
      learn:"Explicação técnica: dentro da mesma rede, o switch encaminha o tráfego entre PC e servidor. Como o destino é um IP conhecido, DNS e internet não participam dessa comunicação.",
      hintArea:"Confira se PC, switch e servidor formam um caminho local contínuo e se o PC tem IP válido.",
      win:"O PC alcançou o servidor pelo endereço 192.168.0.50, só pela rede local. Para falar pelo número IP nem precisou de DNS: DNS só entra quando usamos o nome de um site.",
      checks:[{label:"PC acessa o servidor", type:"server", src:"pc"}],
      setup:function(){
        return {
          pos:{notebook:[15,78],pc:[16,26],switch:[45,50],router:[63,26],server:[84,70],internet:[86,12]},
          cables:[["pc","switch"]],
          cfg:{notebook:{ip:"auto",dns:"auto"},pc:{ip:"auto",dns:"auto"},router:{dhcp:true}}
        };
      }
    },
    {
      id:"m3", label:"Rede completa",
      title:"Missão 3 · Rede completa",
      goal:"Escritório inteiro funcionando: notebook e PC na internet, e o notebook também acessando o servidor.",
      concept:"Conceitos: rede local e internet ao mesmo tempo, DHCP, gateway e DNS em cada equipamento.",
      learn:"Explicação técnica: uma rede pode estar fisicamente ligada e ainda falhar por configuração. Cada equipamento precisa de caminho, IP compatível, gateway para sair e DNS para abrir sites pelo nome.",
      hintArea:"Compare notebook e PC: o que funciona em um pode revelar a configuração que falta no outro.",
      win:"Escritório inteiro no ar: notebook e PC navegando na internet, com o DNS resolvendo o nome dos sites nos dois, e o notebook também alcançando o servidor. Era o DNS do PC que estava faltando, e agora está configurado.",
      checks:[
        {label:"Notebook na internet", type:"internet", src:"notebook"},
        {label:"PC na internet", type:"internet", src:"pc"},
        {label:"Notebook no servidor", type:"server", src:"notebook"}
      ],
      setup:function(){
        return {
          pos:{notebook:[16,74],pc:[15,22],switch:[43,46],router:[62,64],server:[85,82],internet:[84,18]},
          cables:[["notebook","switch"],["pc","switch"],["switch","router"],["switch","server"]],
          cfg:{notebook:{ip:"auto",dns:"auto"},pc:{ip:"auto",dns:"none"},router:{dhcp:true}}
        };
      }
    },
    {
      id:"challenge", label:"Desafio final",
      title:"Desafio final · A rede caiu",
      goal:"Um incidente de verdade: vários problemas escondidos ao mesmo tempo. Encontre todos e faça notebook e PC voltarem à internet e ao servidor.",
      concept:"Conceitos: diagnóstico por camadas, cabos, IP, máscara, gateway, DHCP e DNS.",
      learn:"Explicação técnica: incidentes reais costumam combinar falhas físicas e de configuração. Testar um destino de cada vez separa problema local, saída para a internet e resolução de nomes.",
      hintArea:"Use os quatro testes como mapa: servidor mostra a rede local; internet mostra gateway e DNS.",
      checks:[
        {label:"Notebook na internet", type:"internet", src:"notebook"},
        {label:"PC na internet", type:"internet", src:"pc"},
        {label:"Notebook no servidor", type:"server", src:"notebook"},
        {label:"PC no servidor", type:"server", src:"pc"}
      ],
      setup:function(){ return challengeSetup(); }
    },
    {
      id:"free", label:"Modo livre",
      title:"Modo livre",
      goal:"Monte do seu jeito, experimente combinações e teste notebook e PC até a internet e o servidor. Quebre a rede de propósito e veja onde cada ping para.",
      concept:"Conceitos livres: cabos, IP, máscara, gateway, DHCP, DNS, rede local e internet.",
      learn:"Explicação técnica: no modo livre, cada teste mostra uma camada diferente. Servidor valida a rede local; internet valida também gateway e DNS.",
      hintArea:"Teste um destino de cada vez e compare o diagnóstico do servidor com o da internet.",
      win:"Rede livre funcionando: notebook e PC alcançam a internet e o servidor, com caminho, endereçamento, gateway e DNS coerentes.",
      checks:[{label:"Notebook na internet", type:"internet", src:"notebook"},{label:"PC na internet", type:"internet", src:"pc"},{label:"Notebook no servidor", type:"server", src:"notebook"},{label:"PC no servidor", type:"server", src:"pc"}],
      setup:function(){
        return {
          pos:{notebook:[16,74],pc:[15,22],switch:[43,46],router:[62,64],server:[85,82],internet:[84,18]},
          cables:[],
          cfg:{notebook:{ip:"auto",dns:"auto"},pc:{ip:"auto",dns:"auto"},router:{dhcp:true}}
        };
      }
    }
  ];

  /* Incidentes do desafio final: cada rodada traz um problema diferente,
     sempre com quatro falhas escondidas entre cabos e configuração. */
  var CHALLENGES = [
    {
      name:"Segunda-feira, 8h07",
      story:"Segunda-feira, 8h07. O escritório chegou, ligou tudo e nada funciona: nem internet, nem servidor. Quatro problemas estão escondidos entre cabos e configuração. O relógio está correndo.",
      cables:[["notebook","switch"],["pc","switch"],["switch","router"]],
      cfg:{notebook:{ip:"auto",dns:"auto"},pc:{ip:"auto",dns:"none"},router:{dhcp:false}}
    },
    {
      name:"Depois da mudança de mesa",
      story:"A equipe mudou de mesa no fim de semana e a rede nunca mais foi a mesma. Quatro problemas estão escondidos entre cabos e configuração. O relógio está correndo.",
      cables:[["pc","switch"],["switch","router"],["router","internet"]],
      cfg:{notebook:{ip:"none",dns:"auto"},pc:{ip:"manual",dns:"auto"},router:{dhcp:true}}
    },
    {
      name:"O técnico passou ontem",
      story:"Um técnico passou ontem, mexeu em tudo e foi embora dizendo que estava pronto. Não estava. Quatro problemas estão escondidos entre cabos e configuração. O relógio está correndo.",
      cables:[["notebook","switch"],["pc","switch"],["switch","server"],["router","internet"]],
      cfg:{notebook:{ip:"auto",dns:"none"},pc:{ip:"none",dns:"auto"},router:{dhcp:false}}
    }
  ];

  var state = {
    mission:0, pos:{}, cables:[], cfg:{},
    selected:null, configId:null, attempts:0, testing:false, checkResults:[],
    done:{}, stars:{},
    challengePlays:0, incident:null,
    challengeStart:null, challengeElapsed:0, challengeTicks:0, timerId:null, hintLevel:0
  };

  function isUnlocked(){
    return !!(state.done.m1 && state.done.m2 && state.done.m3);
  }
  function missionIndex(id){
    for(var i=0;i<MISSIONS.length;i++) if(MISSIONS[i].id === id) return i;
    return 0;
  }
  function totalStars(){
    var total = 0;
    MISSIONS.forEach(function(m){
      if(m.id !== "free") total += state.stars[m.id] || 0;
    });
    return total;
  }
  function fmtTime(ms){
    var s = Math.floor(ms/1000);
    var mm = Math.floor(s/60), ss = s % 60;
    return (mm < 10 ? "0" : "") + mm + ":" + (ss < 10 ? "0" : "") + ss;
  }
  function challengeSetup(){
    var variant = CHALLENGES[state.challengePlays % CHALLENGES.length];
    state.challengePlays++;
    state.incident = variant;
    return {
      pos:{notebook:[16,74],pc:[15,22],switch:[43,46],router:[62,64],server:[85,82],internet:[84,18]},
      cables:variant.cables.map(function(c){ return c.slice(); }),
      cfg:JSON.parse(JSON.stringify(variant.cfg))
    };
  }
  function elapsedNow(){
    if(!state.challengeStart) return state.challengeElapsed;
    return Math.max(performance.now() - state.challengeStart, state.challengeTicks * 250);
  }
  function updateTimer(){
    var el = document.getElementById("challengeTimer");
    if(!el) return;
    el.textContent = fmtTime(elapsedNow());
  }
  function startTimer(){
    stopTimer();
    state.challengeElapsed = 0;
    state.challengeTicks = 0;
    state.challengeStart = performance.now();
    updateTimer();
    state.timerId = setInterval(function(){
      state.challengeTicks++;
      updateTimer();
    }, 250);
  }
  function stopTimer(){
    if(state.timerId) clearInterval(state.timerId);
    state.timerId = null;
    if(state.challengeStart){
      state.challengeElapsed = elapsedNow();
      state.challengeStart = null;
    }
    updateTimer();
  }

  var board = document.getElementById("board");
  var svg = document.getElementById("cableSvg");
  var packet = document.getElementById("packet");
  var statusEl = document.getElementById("boardStatus");
  var terminal = document.getElementById("terminal");
  var resultEl = document.getElementById("result");
  var deviceEls = {};

  /* ---------- criação dos equipamentos ---------- */
  ORDER.forEach(function(id){
    var el = document.createElement("div");
    el.className = "device";
    el.dataset.id = id;
    el.setAttribute("role","button");
    el.setAttribute("tabindex","0");
    el.setAttribute("aria-label", DEFS[id].name + ". Toque para selecionar, toque em outro equipamento para ligar o cabo. Arraste para mover.");
    el.innerHTML = '<span class="badge" aria-hidden="true"></span><span class="led" aria-hidden="true"></span>' +
      ICONS[id] + '<div class="name">' + DEFS[id].name + '</div><div class="sub"></div>';
    board.appendChild(el);
    deviceEls[id] = el;
    attachDrag(el, id);
    el.addEventListener("keydown", function(ev){
      if(ev.key === "Enter" || ev.key === " "){ ev.preventDefault(); tapDevice(id); }
      var step = ev.shiftKey ? 4 : 1.5, p = state.pos[id], moved = true;
      if(ev.key === "ArrowLeft") p[0] -= step;
      else if(ev.key === "ArrowRight") p[0] += step;
      else if(ev.key === "ArrowUp") p[1] -= step;
      else if(ev.key === "ArrowDown") p[1] += step;
      else moved = false;
      if(moved){ ev.preventDefault(); clampPos(id); renderDevices(); renderCables(); }
    });
  });

  function clampPos(id){
    var p = state.pos[id];
    p[0] = Math.max(8, Math.min(92, p[0]));
    p[1] = Math.max(11, Math.min(89, p[1]));
  }

  function attachDrag(el, id){
    var startX, startY, origX, origY, dragging, moved;
    el.addEventListener("pointerdown", function(ev){
      if(state.testing) return;
      dragging = true; moved = false;
      startX = ev.clientX; startY = ev.clientY;
      origX = state.pos[id][0]; origY = state.pos[id][1];
      el.setPointerCapture(ev.pointerId);
    });
    el.addEventListener("pointermove", function(ev){
      if(!dragging) return;
      var dx = ev.clientX - startX, dy = ev.clientY - startY;
      if(!moved && Math.hypot(dx,dy) < 7) return;
      moved = true;
      var r = board.getBoundingClientRect();
      state.pos[id][0] = origX + dx / r.width * 100;
      state.pos[id][1] = origY + dy / r.height * 100;
      clampPos(id);
      renderDevices(); renderCables();
    });
    el.addEventListener("pointerup", function(){
      if(!dragging) return;
      dragging = false;
      if(!moved) tapDevice(id);
    });
    el.addEventListener("pointercancel", function(){ dragging = false; });
  }

  /* ---------- cabos ---------- */
  function pairKey(a,b){ return [a,b].sort().join("|"); }
  function hasCable(a,b){
    var k = pairKey(a,b);
    return state.cables.some(function(c){ return pairKey(c[0],c[1]) === k; });
  }
  function neighbors(id){
    var out = [];
    state.cables.forEach(function(c){
      if(c[0] === id) out.push(c[1]);
      if(c[1] === id) out.push(c[0]);
    });
    return out;
  }
  function bfsPath(src, dst){
    var prev = {}, seen = {}, queue = [src];
    seen[src] = true;
    while(queue.length){
      var cur = queue.shift();
      if(cur === dst) break;
      neighbors(cur).forEach(function(n){
        if(!seen[n]){ seen[n] = true; prev[n] = cur; queue.push(n); }
      });
    }
    if(!seen[dst]) return null;
    var path = [dst], c = dst;
    while(c !== src){ c = prev[c]; path.unshift(c); }
    return path;
  }
  function reachable(src){
    var seen = {}, queue = [src];
    seen[src] = true;
    while(queue.length){
      var cur = queue.shift();
      neighbors(cur).forEach(function(n){
        if(!seen[n]){ seen[n] = true; queue.push(n); }
      });
    }
    return seen;
  }

  function ensureFullyVisible(el){
    if(!el) return;
    requestAnimationFrame(function(){
      var r = el.getBoundingClientRect();
      if(r.top < 8 || r.bottom > window.innerHeight - 8){
        window.scrollTo({
          top: Math.max(0, r.top + window.scrollY - 12),
          behavior: reduced ? "auto" : "smooth"
        });
      }
    });
  }
  function ensureConfigVisible(){
    ensureFullyVisible(document.getElementById("configPanel"));
  }

  function tapDevice(id){
    if(state.testing) return;
    clearMarks();
    /* A configuração aberta é separada da seleção de cabo: ao ligar um
       cabo ninguém fica selecionado (para não criar cabo extra sem
       perceber), mas o painel do equipamento tocado continua aberto
       logo abaixo do quadro. */
    state.configId = id;
    if(state.selected && state.selected !== id){
      var a = state.selected;
      if(hasCable(a,id)){
        /* tocar de novo no mesmo par não remove o cabo: retirar é no × da lista */
        setStatus("Esse cabo já está ligado: <strong>" + DEFS[a].name + "</strong> ↔ <strong>" + DEFS[id].name + "</strong>. Para retirar, use o × na lista de cabos abaixo do quadro.");
      } else {
        state.cables.push([a,id]);
        invalidateChecks();
        setStatus("Cabo ligado: <strong>" + DEFS[a].name + "</strong> ↔ <strong>" + DEFS[id].name + "</strong>." +
          (id === "router"
            ? " O <strong>DHCP do roteador</strong> está no painel logo abaixo do quadro."
            : " Toque em dois equipamentos para ligar outro cabo, ou aperte testar."));
      }
      state.selected = null;
    } else if(state.selected === id){
      state.selected = null;
      setStatus(id === "router"
        ? "A configuração do <strong>roteador</strong>, com o <strong>DHCP</strong>, está no painel logo abaixo do quadro."
        : "A configuração de <strong>" + DEFS[id].name + "</strong> está no painel logo abaixo do quadro. Toque em dois equipamentos para ligar um cabo.");
    } else {
      state.selected = id;
      setStatus(id === "router"
        ? "<strong>Roteador</strong> selecionado. O <strong>DHCP</strong> está no painel logo abaixo do quadro; para ligar um cabo, toque em outro equipamento."
        : "<strong>" + DEFS[id].name + "</strong> selecionado. Toque em outro equipamento para ligar o cabo, ou ajuste a configuração no painel logo abaixo do quadro.");
    }
    renderAll();
    if(id === "router") ensureConfigVisible();
  }

  /* ---------- lógica de rede ---------- */
  function dhcpAvailable(src){
    var seen = reachable(src);
    return !!(seen.router && state.cfg.router.dhcp);
  }

  /* Endereçamento manual didático: IP, máscara e gateway têm efeito real
     na simulação. Os valores corretos da rede são 192.168.0.0/24,
     gateway 192.168.0.1 e servidor 192.168.0.50. */
  function parseIp(ip){
    return String(ip || "").split(".").map(function(part){ return parseInt(part,10); });
  }
  function networkOf(ip, mask){
    var a=parseIp(ip), m=parseIp(mask);
    return a.map(function(part,i){ return part & m[i]; }).join(".");
  }
  function hostAddress(id){
    var cfg=state.cfg[id];
    if(cfg.ip === "manual") return cfg.ipAddr;
    if(cfg.ip === "auto" && dhcpAvailable(id)) return id === "notebook" ? "192.168.0.10" : "192.168.0.11";
    return null;
  }
  function manualAddressProblem(src, destinationIp, destinationName){
    var cfg=state.cfg[src], name=DEFS[src].name;
    if(cfg.ip !== "manual") return null;
    if(networkOf(cfg.ipAddr,cfg.mask) !== networkOf(destinationIp,cfg.mask)){
      return {
        failAt:src, culprit:src, stage:"Endereçamento IP e máscara",
        condition:"O IP " + cfg.ipAddr + " com máscara " + cfg.mask + " coloca o " + name.toLowerCase() + " fora da rede do destino " + destinationIp + ".",
        review:name + " — IP manual e máscara de sub-rede",
        investigate:"Compare a rede calculada do equipamento com a rede do destino. Nesta rede, use um IP 192.168.0.x e máscara 255.255.255.0.",
        title:"O " + name.toLowerCase() + " está em outra sub-rede",
        explain:"O cabo pode estar certo, mas o IP manual e a máscara fazem o " + name.toLowerCase() + " enxergar " + destinationName + " como se estivesse em outra rede. Sem uma rota válida para essa rede, o ping não chega.",
        fix:"Toque no " + name.toLowerCase() + " e ajuste o IP manual para a rede 192.168.0.0 com máscara 255.255.255.0, ou volte para automático (DHCP).",
        log:"ping: destino em outra sub-rede — confira IP e máscara"
      };
    }
    return null;
  }
  function gatewayProblem(src){
    var cfg=state.cfg[src], name=DEFS[src].name;
    if(cfg.ip === "auto" && dhcpAvailable(src)) return null;
    if(cfg.ip === "manual" && cfg.gateway === "192.168.0.1") return null;
    var condition = cfg.gateway === "none"
      ? "Nenhum gateway foi configurado no " + name.toLowerCase() + "."
      : "O gateway configurado é " + cfg.gateway + ", mas a saída desta rede é o roteador em 192.168.0.1.";
    return {
      failAt:src, culprit:src, stage:"Gateway de saída",
      condition:condition,
      review:name + " — gateway manual",
      investigate:"Confira se o gateway aponta para o roteador da rede local. Servidor local pode responder mesmo quando a saída para a internet está errada.",
      title:"O " + name.toLowerCase() + " não sabe sair da rede local",
      explain:"Para destinos fora da rede local, o equipamento envia o pacote ao gateway. Se o gateway está ausente ou aponta para um endereço que não é o roteador, o ping não sai para a internet.",
      fix:"Toque no " + name.toLowerCase() + " e configure o gateway 192.168.0.1, ou use IP automático com DHCP.",
      log:"ping: gateway inválido ou ausente"
    };
  }
  function diagnosisFor(res){
    if(res.stage) return res;
    var culprit = DEFS[res.culprit || res.failAt] ? DEFS[res.culprit || res.failAt].name : "Rede";
    var stage = /DNS|nome/.test(res.title) ? "Resolução de nomes (DNS)" :
      /DHCP|IP|endereço/.test(res.title) ? "Endereçamento IP" :
      /roteador|internet|gateway/.test(res.title) ? "Saída para a internet" : "Caminho físico pelos cabos";
    res.stage = stage;
    res.condition = res.explain;
    res.review = culprit;
    res.investigate = res.fix;
    return res;
  }
  function ipProblem(src, destinationIp, destinationName){
    var cfg = state.cfg[src], name = DEFS[src].name;
    var manual = manualAddressProblem(src, destinationIp || "192.168.0.1", destinationName || "o roteador");
    if(manual) return manual;
    if(cfg.ip === "none") return {
      failAt:src, culprit:src,
      title:"O " + name.toLowerCase() + " está sem endereço IP",
      explain:"Sem IP, o equipamento não tem endereço na rede: ele até está com o cabo ligado, mas não consegue conversar com ninguém, igual a uma casa sem número na rua.",
      fix:"Toque no " + name.toLowerCase() + " e coloque o IP em automático (DHCP) ou manual.",
      log:"ping: rede inacessível — " + name.toLowerCase() + " sem endereço IP"
    };
    if(cfg.ip === "auto" && !dhcpAvailable(src)){
      var seen = reachable(src);
      if(seen.router) return {
        failAt:src, culprit:"router",
        title:"O DHCP do roteador está desligado",
        explain:"O " + name.toLowerCase() + " pediu um IP automático, mas ninguém respondeu: o serviço DHCP do roteador está desligado. Ele acabou com um endereço de emergência (169.254.x.x) que não leva a lugar nenhum.",
        fix:"Toque no roteador e ligue o DHCP no painel logo abaixo do quadro, ou coloque um IP manual no " + name.toLowerCase() + ".",
        log:"DHCP: nenhuma resposta do roteador — IP de emergência 169.254.10.7"
      };
      return {
        failAt:src, culprit:src,
        title:"Ninguém entregou um IP para o " + name.toLowerCase(),
        explain:"O IP está em automático, mas não há nenhum roteador com DHCP alcançável nesta rede para entregar o endereço. Sem IP, o ping nem sai do equipamento.",
        fix:"Ligue um roteador com DHCP nesta rede ou coloque um IP manual no " + name.toLowerCase() + ".",
        log:"DHCP: nenhum servidor encontrado nesta rede"
      };
    }
    return null;
  }
  function dnsProblem(src){
    var cfg = state.cfg[src], name = DEFS[src].name;
    if(cfg.dns === "manual") return null;
    if(cfg.dns === "auto" && cfg.ip === "auto" && dhcpAvailable(src)) return null;
    var why = cfg.dns === "none"
      ? "O " + name.toLowerCase() + " está sem servidor DNS configurado."
      : "O DNS está em automático, mas como o IP não veio do DHCP, nenhum servidor DNS foi aprendido no caminho.";
    return {
      failAt:src, culprit:src, afterPath:true, stage:"Resolução de nomes (DNS)", condition:why, review:name + " — configuração de DNS", investigate:"Teste pelo IP e pelo nome: se o IP responde e o nome não, o problema está no DNS, não no cabo.",
      title:"A internet responde, mas o nome não resolve (DNS)",
      explain:why + " O ping pelo número IP passa, mas o navegador não sabe transformar o nome do site em número, então nenhum site abre pelo nome.",
      fix:"Toque no " + name.toLowerCase() + " e configure o DNS: automático junto do IP automático, ou manual 8.8.8.8.",
      log:"ping pelo IP: ok · resolução de nome (DNS): falhou"
    };
  }
  function partialPath(src, seen, preference){
    for(var i=0;i<preference.length;i++){
      var t = preference[i];
      if(t !== src && seen[t]) return bfsPath(src,t) || [src];
    }
    return [src];
  }

  function evalInternet(src){
    var name = DEFS[src].name;
    var path = bfsPath(src,"internet");
    var cmd = "ping www.exemplo.com.br";
    if(!path){
      var seen = reachable(src);
      var partial = partialPath(src, seen, ["router","switch"]);
      var last = partial[partial.length-1];
      var title, explain, fix;
      if(neighbors(src).length === 0){
        title = "O " + name.toLowerCase() + " não está ligado a nada";
        explain = "O ping nem saiu do lugar: não há nenhum cabo saindo do " + name.toLowerCase() + ". Sem caminho físico, não existe conversa.";
        fix = "Toque no " + name.toLowerCase() + " e depois no switch (ou direto no roteador) para ligar o primeiro cabo.";
      } else if(seen.router){
        title = "O roteador não está ligado à internet";
        explain = "O ping chegou até o roteador, que é a porta de saída da rede, mas dali não há cabo para a internet. Parou na porta.";
        fix = "Ligue um cabo do roteador até a internet.";
      } else if(seen.switch){
        title = "Falta ligar o switch ao roteador";
        explain = "O ping chegou ao switch, que distribui a rede local, mas o switch não sabe sair para a internet. Quem faz essa ponte é o roteador.";
        fix = "Ligue um cabo do switch até o roteador e confira se o roteador está ligado à internet.";
      } else {
        title = "Não há caminho até a internet";
        explain = "O ping saiu do " + name.toLowerCase() + ", mas a rede montada não chega a um roteador ligado à internet.";
        fix = "Monte o caminho: " + name.toLowerCase() + " → switch → roteador → internet.";
      }
      return {ok:false, cmd:cmd, packetPath:partial, failAt:last, title:title, explain:explain, fix:fix,
        log:"ping: destino inacessível — parou em " + DEFS[last].name.toLowerCase()};
    }
    if(path.indexOf("router") === -1){
      return {ok:false, cmd:cmd, packetPath:path, failAt:"internet", culprit:path[path.length-2],
        title:"Falta o roteador no caminho",
        explain:"O cabo chega até a internet, mas quem conversa com ela é o roteador: é ele que faz a tradução de endereços (NAT) e funciona como porta de saída da rede. Switch e computador não fazem esse papel.",
        fix:"Passe o caminho pelo roteador: " + name.toLowerCase() + " → switch → roteador → internet.",
        log:"ping: sem gateway — nenhum roteador no caminho"};
    }
    var transit = path.slice(1,-1).filter(function(id){ return DEFS[id].kind === "host" || DEFS[id].kind === "server"; })[0];
    if(transit) return {ok:false, cmd:cmd, packetPath:path, failAt:transit, culprit:transit,
      stage:"Função dos equipamentos", condition:"O caminho passa pelo " + DEFS[transit].name.toLowerCase() + ", que é destino final e não encaminha tráfego de outros equipamentos.",
      review:DEFS[transit].name + " no meio do caminho", investigate:"Monte a passagem apenas por switch e roteador; computadores e servidor ficam nas pontas.",
      title:"O caminho passa por quem não encaminha rede",
      explain:"Computadores e servidor usam a rede, mas não fazem o papel de switch ou roteador para levar o ping de outro equipamento até a internet.",
      fix:"Refaça o caminho passando por switch e roteador, sem colocar computador ou servidor no meio.",
      log:"ping: equipamento final no meio do caminho"};
    var ip = ipProblem(src, "192.168.0.1", "o roteador");
    if(ip) return Object.assign({ok:false, cmd:cmd, packetPath:[src]}, ip);
    var gateway = gatewayProblem(src);
    if(gateway) return Object.assign({ok:false, cmd:cmd, packetPath:[src]}, gateway);
    var dns = dnsProblem(src);
    if(dns) return {ok:false, cmd:cmd, packetPath:path, failAt:dns.failAt, culprit:dns.culprit,
      title:dns.title, explain:dns.explain, fix:dns.fix, log:dns.log};
    return {ok:true, cmd:cmd, packetPath:path,
      title:"O " + name.toLowerCase() + " está na internet",
      explain:"O ping saiu do " + name.toLowerCase() + ", passou por " + path.slice(1,-1).map(function(id){return DEFS[id].name.toLowerCase();}).join(", ") + " e a internet respondeu. Cabo, IP e DNS: tudo no lugar.",
      log:"resposta da internet recebida"};
  }

  function evalServer(src){
    var name = DEFS[src].name;
    var path = bfsPath(src,"server");
    var cmd = "ping 192.168.0.50  (servidor)";
    if(!path){
      var seen = reachable(src);
      var partial = partialPath(src, seen, ["switch","router"]);
      var last = partial[partial.length-1];
      var title, explain, fix;
      if(neighbors(src).length === 0){
        title = "O " + name.toLowerCase() + " não está ligado a nada";
        explain = "Sem nenhum cabo, o ping não tem por onde sair do " + name.toLowerCase() + ".";
        fix = "Ligue o " + name.toLowerCase() + " ao switch.";
      } else if(seen.switch){
        title = "O servidor não está ligado à rede";
        explain = "O ping chegou ao switch e procurou o servidor, mas ele não está conectado: o switch só entrega para quem está ligado nele.";
        fix = "Ligue um cabo do servidor até o switch.";
      } else {
        title = "Não há caminho até o servidor";
        explain = "A rede montada não conecta o " + name.toLowerCase() + " ao servidor.";
        fix = "Monte o caminho: " + name.toLowerCase() + " → switch → servidor.";
      }
      return {ok:false, cmd:cmd, packetPath:partial, failAt:last, title:title, explain:explain, fix:fix,
        log:"ping: destino inacessível — parou em " + DEFS[last].name.toLowerCase()};
    }
    var badTransit = path.slice(1,-1).filter(function(id){ return DEFS[id].kind === "host" || DEFS[id].kind === "wan"; })[0];
    if(badTransit) return {ok:false, cmd:cmd, packetPath:path, failAt:badTransit, culprit:badTransit,
      stage:"Função dos equipamentos", condition:"O caminho até o servidor passa por " + DEFS[badTransit].name.toLowerCase() + ", que não distribui a rede local.",
      review:DEFS[badTransit].name + " no meio do caminho", investigate:"Para o servidor, monte a passagem pela rede local, normalmente pelo switch.",
      title:"O caminho até o servidor passa pelo lugar errado",
      explain:"O servidor fica na rede local. Passar por outro computador ou pela internet não cria uma rota local válida até ele.",
      fix:"Refaça o caminho: " + name.toLowerCase() + " → switch → servidor.",
      log:"ping: rota local inválida até o servidor"};
    var ip = ipProblem(src, "192.168.0.50", "o servidor");
    if(ip) return Object.assign({ok:false, cmd:cmd, packetPath:[src]}, ip);
    return {ok:true, cmd:cmd, packetPath:path,
      title:"O " + name.toLowerCase() + " alcançou o servidor",
      explain:"O ping chegou ao servidor pelo endereço 192.168.0.50. Repare: para falar pelo número IP, nem precisou de DNS — DNS só entra quando usamos nome.",
      log:"resposta do servidor (192.168.0.50) recebida"};
  }

  function evalCheck(check){
    var res = check.type === "internet" ? evalInternet(check.src) : evalServer(check.src);
    return res.ok ? res : diagnosisFor(res);
  }

  /* ---------- renderização ---------- */
  function setStatus(html){ statusEl.innerHTML = html; }

  function subLabel(id){
    var cfg = state.cfg[id];
    if(id === "notebook" || id === "pc"){
      if(cfg.ip === "none") return "sem IP";
      if(cfg.ip === "manual") return "IP " + cfg.ipAddr;
      return dhcpAvailable(id) ? "IP via DHCP" : "IP automático";
    }
    if(id === "router") return state.cfg.router.dhcp ? "com DHCP" : "sem DHCP";
    if(id === "server") return "192.168.0.50";
    if(id === "switch") return neighbors(id).length + (neighbors(id).length === 1 ? " cabo" : " cabos");
    return "www";
  }

  function renderDevices(){
    ORDER.forEach(function(id){
      var el = deviceEls[id], p = state.pos[id];
      el.style.left = p[0] + "%";
      el.style.top = p[1] + "%";
      el.querySelector(".sub").textContent = subLabel(id);
      el.classList.toggle("linked", neighbors(id).length > 0);
      el.classList.toggle("selected", state.selected === id);
      el.setAttribute("aria-pressed", state.selected === id ? "true" : "false");
      el.setAttribute("aria-label", DEFS[id].name + ", " + subLabel(id) + ". " +
        (state.selected === id ? "Selecionado para ligar cabo. " : "") +
        "Enter ou toque seleciona; toque em outro equipamento liga o cabo; setas movem.");
    });
  }

  function deviceCenter(id){
    var r = board.getBoundingClientRect(), p = state.pos[id];
    return [p[0]/100*r.width, p[1]/100*r.height];
  }

  function renderCables(hotPairs, skipChips){
    var r = board.getBoundingClientRect();
    svg.setAttribute("viewBox", "0 0 " + r.width + " " + r.height);
    svg.innerHTML = "";
    state.cables.forEach(function(c){
      var a = deviceCenter(c[0]), b = deviceCenter(c[1]);
      var hit = document.createElementNS("http://www.w3.org/2000/svg","line");
      hit.setAttribute("x1",a[0]); hit.setAttribute("y1",a[1]);
      hit.setAttribute("x2",b[0]); hit.setAttribute("y2",b[1]);
      hit.setAttribute("class","cable-hit");
      hit.addEventListener("click", function(){
        if(state.testing) return;
        state.cables = state.cables.filter(function(x){ return pairKey(x[0],x[1]) !== pairKey(c[0],c[1]); });
        state.selected = null;
        setStatus("Cabo retirado entre <strong>" + DEFS[c[0]].name + "</strong> e <strong>" + DEFS[c[1]].name + "</strong>.");
        invalidateChecks(); clearMarks(); renderAll();
      });
      var line = document.createElementNS("http://www.w3.org/2000/svg","line");
      line.setAttribute("x1",a[0]); line.setAttribute("y1",a[1]);
      line.setAttribute("x2",b[0]); line.setAttribute("y2",b[1]);
      line.setAttribute("class","cable-line" + (hotPairs && hotPairs[pairKey(c[0],c[1])] ? " hot" : ""));
      svg.appendChild(line);
      svg.appendChild(hit);
    });
    document.getElementById("clearCablesBtn").disabled = state.cables.length === 0;
    if(skipChips) return;
    var chips = document.getElementById("cableChips");
    if(state.cables.length === 0){
      chips.innerHTML = '<span class="empty">Nenhum cabo ligado ainda. Toque em dois equipamentos para ligar o primeiro.</span>';
    } else {
      chips.innerHTML = "";
      state.cables.forEach(function(c){
        var chip = document.createElement("span");
        chip.className = "chip";
        chip.innerHTML = DEFS[c[0]].name + " ↔ " + DEFS[c[1]].name +
          ' <button type="button" aria-label="Retirar cabo entre ' + DEFS[c[0]].name + ' e ' + DEFS[c[1]].name + '">×</button>';
        chip.querySelector("button").addEventListener("click", function(){
          if(state.testing) return;
          state.cables = state.cables.filter(function(x){ return pairKey(x[0],x[1]) !== pairKey(c[0],c[1]); });
          state.selected = null;
          setStatus("Cabo retirado entre <strong>" + DEFS[c[0]].name + "</strong> e <strong>" + DEFS[c[1]].name + "</strong>.");
          invalidateChecks(); clearMarks(); renderAll();
        });
        chips.appendChild(chip);
      });
    }
  }

  function renderMissions(){
    var box = document.getElementById("missions");
    box.innerHTML = "";
    var unlocked = isUnlocked();
    MISSIONS.forEach(function(m, i){
      var locked = m.id === "challenge" && !unlocked;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mission-btn" +
        (m.id === "challenge" ? " challenge" : "") +
        (m.id === "free" ? " free" : "") +
        (locked ? " locked" : "") +
        (m.id === "challenge" && unlocked ? " unlocked" : "") +
        (i === state.mission ? " active" : "") +
        (state.done[m.id] ? " done" : "");
      btn.setAttribute("role","tab");
      btn.setAttribute("aria-selected", i === state.mission ? "true" : "false");
      if(locked){
        btn.setAttribute("aria-label","Desafio final bloqueado. Conclua as 3 missões para desbloquear.");
      }
      var num = state.done[m.id] ? "✓" :
        locked ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>' :
        m.id === "challenge" ? "★" :
        m.id === "free" ? "∞" : (i+1);
      var tag = locked ? '<span class="tag">Bloqueado</span>' :
        (m.id === "challenge" && unlocked && !state.done.challenge ? '<span class="tag new">Novo</span>' : "");
      btn.innerHTML = '<span class="num">' + num + '</span>' + m.label + tag;
      btn.addEventListener("click", function(){
        if(locked) showLocked();
        else loadMission(i);
      });
      box.appendChild(btn);
    });
    var doneCount = 0;
    ["m1","m2","m3"].forEach(function(id){ if(state.done[id]) doneCount++; });
    var total = totalStars();
    var starsHtml = "";
    for(var s=0;s<12;s++) starsHtml += '<span class="' + (s < total ? "" : "off") + '">★</span>';
    document.getElementById("totalStars").innerHTML = starsHtml;
    document.getElementById("progressText").textContent =
      state.done.challenge ? "Desafio final vencido. Rede dominada." :
      unlocked ? "Desafio final desbloqueado" :
      doneCount === 0 ? "Nenhuma missão concluída ainda" :
      doneCount + (doneCount === 1 ? " missão concluída" : " missões concluídas") + " de 3 para desbloquear o desafio";
  }

  function showLocked(){
    if(state.testing) return;
    var remaining = MISSIONS.slice(0,3).filter(function(m){ return !state.done[m.id]; });
    resultEl.className = "result show";
    resultEl.innerHTML = "<h3>Desafio final bloqueado</h3>" +
      "<p>Ele abre sozinho quando as 3 missões estiverem concluídas. " +
      (remaining.length === 1
        ? "Falta só uma: <b>" + remaining[0].label + "</b>."
        : "Ainda faltam: <b>" + remaining.map(function(m){ return m.label; }).join("</b>, <b>") + "</b>.") +
      "</p>" +
      '<div class="btn-row"><button class="next-btn" type="button" id="lockedGoBtn">Ir para ' + remaining[0].label + "</button></div>";
    document.getElementById("lockedGoBtn").addEventListener("click", function(){
      loadMission(missionIndex(remaining[0].id));
    });
    setStatus("O <strong>desafio final</strong> está bloqueado. Conclua as 3 missões para abrir.");
    ensureFullyVisible(resultEl);
  }

  function renderObjective(){
    var m = MISSIONS[state.mission];
    document.getElementById("missionTitle").textContent = m.title;
    document.getElementById("missionGoal").textContent =
      (m.id === "challenge" && state.incident) ? state.incident.story : m.goal;
    document.getElementById("missionConcept").textContent = m.concept || "";
    var meta = document.getElementById("challengeMeta");
    meta.className = "challenge-meta" + (m.id === "challenge" ? " show" : "");
    if(m.id === "challenge" && state.incident){
      document.getElementById("incidentName").textContent = state.incident.name;
      updateTimer();
    }
    document.getElementById("resetBtn").textContent =
      m.id === "challenge" ? "Novo incidente" : "Recomeçar missão";
    var list = document.getElementById("checklist");
    list.innerHTML = "";
    m.checks.forEach(function(check, i){
      /* sem check antes de testar: só o resultado do último ping marca */
      var ok = state.checkResults[i] === true;
      var li = document.createElement("li");
      li.className = ok ? "ok" : "";
      li.innerHTML = '<span class="box">' + (ok ? "✓" : "") + '</span>' + check.label;
      list.appendChild(li);
    });
  }

  function segButton(label, on, fn){
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    if(on) b.className = "on";
    b.setAttribute("aria-pressed", on ? "true" : "false");
    b.addEventListener("click", fn);
    return b;
  }

  function renderConfig(){
    var panel = document.getElementById("configPanel");
    var id = state.configId;
    panel.innerHTML = "";
    panel.className = "panel" + (id ? " config-active" : "") + (id === "router" ? " config-router" : "");
    if(!id){
      panel.innerHTML = "<h3>Configuração</h3><p class='hint-text'>Toque em um equipamento no quadro e a configuração dele aparece aqui, logo abaixo do quadro. No roteador, por exemplo, você liga e desliga o DHCP.</p>";
      return;
    }
    var h = document.createElement("h3");
    h.textContent = "Configuração — " + DEFS[id].name;
    panel.appendChild(h);

    if(id === "notebook" || id === "pc"){
      var cfg = state.cfg[id];
      var g1 = document.createElement("div"); g1.className = "cfg-group";
      g1.innerHTML = '<div class="cfg-label">Endereço IP</div>';
      var seg1 = document.createElement("div"); seg1.className = "seg";
      [["auto","Automático (DHCP)"],["manual","Manual"],["none","Sem IP"]].forEach(function(opt){
        seg1.appendChild(segButton(opt[1], cfg.ip === opt[0], function(){
          cfg.ip = opt[0]; state.selected = null; invalidateChecks(); clearMarks(); renderAll();
        }));
      });
      g1.appendChild(seg1);
      var note1 = document.createElement("p"); note1.className = "cfg-note";
      note1.textContent = cfg.ip === "auto" ? "Pede o endereço para o DHCP do roteador ao entrar na rede." :
        cfg.ip === "manual" ? "Endereço fixo configurado abaixo. IP, máscara e gateway afetam o teste de verdade." :
        "Sem endereço, o equipamento não conversa com ninguém.";
      g1.appendChild(note1);

      if(cfg.ip === "manual"){
        var manualBox = document.createElement("div");
        manualBox.className = "manual-grid";
        [
          ["ipAddr","IP manual",[id === "notebook" ? "192.168.0.10" : "192.168.0.11", id === "notebook" ? "192.168.1.10" : "192.168.1.11"]],
          ["mask","Máscara",["255.255.255.0","255.255.255.240"]],
          ["gateway","Gateway",["192.168.0.1","192.168.0.254","none"]]
        ].forEach(function(field){
          var group = document.createElement("div");
          group.className = "cfg-group";
          group.innerHTML = '<div class="cfg-label">' + field[1] + '</div>';
          var seg = document.createElement("div"); seg.className = "seg";
          field[2].forEach(function(value){
            seg.appendChild(segButton(value === "none" ? "Sem gateway" : value, cfg[field[0]] === value, function(){
              cfg[field[0]] = value; state.selected = null; invalidateChecks(); clearMarks(); renderAll();
            }));
          });
          group.appendChild(seg);
          manualBox.appendChild(group);
        });
        var manualNote = document.createElement("p");
        manualNote.className = "cfg-note";
        manualNote.textContent = "Nesta rede: roteador/gateway 192.168.0.1, servidor 192.168.0.50 e máscara 255.255.255.0.";
        manualBox.appendChild(manualNote);
        g1.appendChild(manualBox);
      }
      var groups = document.createElement("div"); groups.className = "cfg-groups";
      groups.appendChild(g1);
      panel.appendChild(groups);

      var g2 = document.createElement("div"); g2.className = "cfg-group";
      g2.innerHTML = '<div class="cfg-label">DNS (nome dos sites)</div>';
      var seg2 = document.createElement("div"); seg2.className = "seg";
      [["auto","Automático"],["manual","8.8.8.8"],["none","Sem DNS"]].forEach(function(opt){
        seg2.appendChild(segButton(opt[1], cfg.dns === opt[0], function(){
          cfg.dns = opt[0]; state.selected = null; invalidateChecks(); clearMarks(); renderAll();
        }));
      });
      g2.appendChild(seg2);
      var note2 = document.createElement("p"); note2.className = "cfg-note";
      note2.textContent = cfg.dns === "auto" ? "Aprende o servidor DNS junto com o IP, quando o IP vem do DHCP." :
        cfg.dns === "manual" ? "Servidor DNS digitado na mão. Funciona mesmo com IP manual." :
        "Sem DNS, site nenhum abre pelo nome.";
      g2.appendChild(note2);
      groups.appendChild(g2);
    } else if(id === "router"){
      var row = document.createElement("div"); row.className = "switch-row";
      row.innerHTML = '<div class="txt"><b>DHCP do roteador</b><span>Entrega IP e DNS automaticamente para quem entra na rede.</span></div>' +
        '<span class="dhcp-state">' + (state.cfg.router.dhcp ? "Ligado" : "Desligado") + "</span>";
      var tgl = document.createElement("button");
      tgl.type = "button";
      tgl.className = "toggle" + (state.cfg.router.dhcp ? " on" : "");
      tgl.setAttribute("role","switch");
      tgl.setAttribute("aria-checked", state.cfg.router.dhcp ? "true" : "false");
      tgl.setAttribute("aria-label","DHCP do roteador");
      tgl.addEventListener("click", function(){
        state.cfg.router.dhcp = !state.cfg.router.dhcp;
        setStatus(state.cfg.router.dhcp
          ? "DHCP do roteador <strong>ligado</strong>: quem entrar na rede recebe IP e DNS automaticamente."
          : "DHCP do roteador <strong>desligado</strong>: IP automático não vai funcionar.");
        state.selected = null; invalidateChecks(); clearMarks(); renderAll();
      });
      row.appendChild(tgl);
      panel.appendChild(row);
      var p = document.createElement("p"); p.className = "cfg-note";
      p.textContent = "O roteador também é o gateway da rede (192.168.0.1): é por ele que tudo sai para a internet.";
      panel.appendChild(p);
    } else if(id === "switch"){
      panel.innerHTML += "<p class='hint-text'>O switch não precisa de configuração aqui: ligou o cabo, ele distribui a rede local entre os equipamentos conectados. O que ele não faz é sair para a internet, isso é trabalho do roteador.</p>";
    } else if(id === "server"){
      panel.innerHTML += "<p class='hint-text'>Servidor de arquivos com IP fixo <strong>192.168.0.50</strong>. Servidor costuma ter endereço fixo, para todo mundo sempre saber onde ele está.</p>";
    } else if(id === "internet"){
      panel.innerHTML += "<p class='hint-text'>A internet fica do lado de fora da rede. Quem faz a ponte entre a rede local e ela é o roteador.</p>";
    }
  }

  function renderAll(){
    renderDevices();
    renderCables();
    renderMissions();
    renderObjective();
    renderConfig();
  }

  function invalidateChecks(){ state.checkResults = []; }
  function clearMarks(){
    ORDER.forEach(function(id){
      var el = deviceEls[id];
      el.classList.remove("visiting","failed","passed","shake");
      el.querySelector(".badge").textContent = "";
    });
    packet.style.display = "none";
    resultEl.className = "result";
    resultEl.innerHTML = "";
  }

  /* ---------- terminal ---------- */
  function termReset(){
    terminal.innerHTML = '<span class="dim-t">terminal de rede — aperte testar para rodar o ping</span><br><span class="cmd">$</span> <span class="cursor"></span>';
  }
  function termLine(html){
    var cur = terminal.querySelector(".cursor");
    if(cur) cur.parentNode.removeChild(cur);
    var line = document.createElement("div");
    line.innerHTML = html;
    terminal.appendChild(line);
  }

  /* ---------- animação do pacote ---------- */
  function animatePacket(path, bad){
    return new Promise(function(resolve){
      if(path.length < 2 || reduced){
        if(path.length >= 1){
          var c = deviceCenter(path[path.length-1]);
          packet.style.left = c[0] + "px"; packet.style.top = c[1] + "px";
          packet.className = "packet" + (bad ? " bad" : "");
          packet.style.display = "block";
        }
        setTimeout(resolve, reduced ? 60 : 350);
        return;
      }
      var points = path.map(deviceCenter);
      var segLens = [], total = 0;
      for(var i=0;i<points.length-1;i++){
        var d = Math.hypot(points[i+1][0]-points[i][0], points[i+1][1]-points[i][1]);
        segLens.push(d); total += d;
      }
      var duration = Math.min(2400, 650 * (points.length-1) + total * 0.6);
      var start = null, visited = {};
      packet.className = "packet" + (bad ? " bad" : "");
      packet.style.display = "block";
      function frame(ts){
        if(!start) start = ts;
        var t = Math.min(1, (ts - start) / duration);
        var dist = t * total, acc = 0, seg = 0;
        while(seg < segLens.length-1 && acc + segLens[seg] < dist){ acc += segLens[seg]; seg++; }
        var local = segLens[seg] === 0 ? 0 : (dist - acc) / segLens[seg];
        var x = points[seg][0] + (points[seg+1][0]-points[seg][0]) * local;
        var y = points[seg][1] + (points[seg+1][1]-points[seg][1]) * local;
        packet.style.left = x + "px"; packet.style.top = y + "px";
        for(var k=0;k<=seg;k++){
          if(!visited[k]){ visited[k] = true; deviceEls[path[k]].classList.add("visiting"); }
        }
        var hot = {};
        for(var j=0;j<seg;j++) hot[pairKey(path[j],path[j+1])] = true;
        if(local > 0.05) hot[pairKey(path[seg],path[seg+1])] = true;
        renderCables(hot, true);
        if(t < 1) requestAnimationFrame(frame);
        else {
          deviceEls[path[path.length-1]].classList.add("visiting");
          setTimeout(resolve, 300);
        }
      }
      requestAnimationFrame(frame);
    });
  }

  function confetti(){
    if(reduced) return;
    var colors = ["#073642","#0b7a6e","#0e8388","#5eead4","#8fd8d2"];
    for(var i=0;i<44;i++){
      var piece = document.createElement("div");
      piece.className = "confetti";
      piece.style.background = colors[i % colors.length];
      piece.style.left = (8 + Math.random()*84) + "%";
      piece.style.top = "-16px";
      board.appendChild(piece);
      var fall = 260 + Math.random()*220;
      var drift = (Math.random()-0.5) * 130;
      var rot = (Math.random()-0.5) * 540;
      piece.animate([
        {transform:"translate(0,0) rotate(0deg)", opacity:1},
        {transform:"translate(" + drift + "px," + fall + "px) rotate(" + rot + "deg)", opacity:0}
      ], {duration:1300 + Math.random()*700, easing:"cubic-bezier(.2,.7,.4,1)"}).onfinish = (function(el){
        return function(){ el.remove(); };
      })(piece);
    }
  }

  /* ---------- certificado de conclusão ---------- */
  function escapeHtml(s){
    return s.replace(/[&<>"']/g, function(c){
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
    });
  }
  function certCode(name, dateStr, stars, timeStr){
    var raw = (name.trim().toLowerCase() + "|" + dateStr + "|" + stars + "|" + timeStr + "|monte-sua-rede");
    var h = 5381;
    for(var i=0;i<raw.length;i++) h = ((h << 5) + h + raw.charCodeAt(i)) >>> 0;
    var part = h.toString(36).toUpperCase();
    while(part.length < 6) part = "0" + part;
    return "MSR-" + part.slice(-6);
  }
  function certData(name){
    var dateStr = new Date().toLocaleDateString("pt-BR");
    var stars = totalStars();
    var timeStr = fmtTime(state.challengeElapsed);
    return {
      name:name.trim(), date:dateStr, stars:stars, time:timeStr,
      code:certCode(name, dateStr, stars, timeStr)
    };
  }
  function certStarsHtml(stars){
    var html = "";
    for(var i=0;i<12;i++) html += '<span class="' + (i < stars ? "" : "off") + '">★</span>';
    return html;
  }
  function renderCertificate(cert){
    var box = document.getElementById("certBox");
    if(!box) return;
    box.innerHTML =
      '<div class="cert" role="img" aria-label="Certificado de conclusão de ' + escapeHtml(cert.name) + '">' +
      '<svg class="cert-mark" viewBox="0 0 32 32" fill="none" stroke-linecap="round" aria-hidden="true">' +
      '<path d="M9 23 16 9l7 14M9 23h14" stroke="#073642" stroke-width="2"/>' +
      '<circle cx="16" cy="9" r="3.4" fill="#0e8388"/><circle cx="9" cy="23" r="3.4" fill="#0b7a6e"/><circle cx="23" cy="23" r="3.4" fill="#073642"/></svg>' +
      '<div class="cert-kicker">Monte sua rede</div>' +
      "<h5>Certificado de conclusão</h5>" +
      '<div class="cert-rule"></div>' +
      "<p>Certificamos que</p>" +
      '<div class="cert-name">' + escapeHtml(cert.name) + "</div>" +
      "<p>concluiu as missões do <b>Monte sua rede</b> e venceu o desafio final,<br>" +
      "praticando <b>cabo, switch, roteador, DHCP e DNS</b>.</p>" +
      '<div class="cert-stars" aria-hidden="true">' + certStarsHtml(cert.stars) + "</div>" +
      "<p><b>" + cert.stars + " de 12 estrelas</b> · incidente resolvido em <b>" + cert.time + "</b></p>" +
      '<div class="cert-foot">' +
      "<div>Data<br><b>" + cert.date + "</b></div>" +
      '<div class="cert-sign"><div class="sign">Isabelly Santos</div><span>Isabelly Santos · criadora do Monte sua rede</span></div>' +
      "</div>" +
      '<div class="cert-code">Código de verificação: ' + cert.code + "</div>" +
      '<p class="cert-note">Certificado de conclusão do jogo Monte sua rede. Não é uma certificação profissional oficial.</p>' +
      "</div>" +
      '<div class="btn-row">' +
      '<button class="next-btn" type="button" id="certDownloadBtn">Baixar certificado (PNG)</button>' +
      '<button class="secondary-btn" type="button" id="certShareBtn">Compartilhar</button>' +
      "</div>" +
      '<p class="cert-msg" id="certMsg" aria-live="polite"></p>';
    document.getElementById("certDownloadBtn").addEventListener("click", function(){
      downloadCertificate(cert);
    });
    document.getElementById("certShareBtn").addEventListener("click", function(){
      shareCertificate(cert);
    });
  }
  function drawCertificate(cert){
    var W = 1200, H = 850;
    var canvas = document.createElement("canvas");
    canvas.width = W; canvas.height = H;
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0,0,W,H);
    ctx.strokeStyle = "#073642"; ctx.lineWidth = 6; ctx.strokeRect(24,24,W-48,H-48);
    ctx.strokeStyle = "#0e8388"; ctx.lineWidth = 2; ctx.strokeRect(44,44,W-88,H-88);
    ctx.textAlign = "center";
    /* marca */
    ctx.strokeStyle = "#073642"; ctx.lineWidth = 4; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(560,150); ctx.lineTo(600,86); ctx.lineTo(640,150); ctx.lineTo(560,150);
    ctx.stroke();
    [["#0e8388",600,86],["#0b7a6e",560,150],["#073642",640,150]].forEach(function(c){
      ctx.fillStyle = c[0]; ctx.beginPath(); ctx.arc(c[1],c[2],13,0,Math.PI*2); ctx.fill();
    });
    ctx.fillStyle = "#0b7a6e";
    ctx.font = "800 24px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("M O N T E   S U A   R E D E", W/2, 205);
    ctx.fillStyle = "#073642";
    ctx.font = "800 56px Sora, 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("Certificado de conclusão", W/2, 272);
    ctx.fillStyle = "#0e8388";
    if(ctx.roundRect){ ctx.beginPath(); ctx.roundRect(W/2-55, 296, 110, 7, 4); ctx.fill(); }
    else ctx.fillRect(W/2-55, 296, 110, 7);
    ctx.fillStyle = "#33565e";
    ctx.font = "600 27px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("Certificamos que", W/2, 352);
    ctx.fillStyle = "#073642";
    var nameSize = cert.name.length > 26 ? 44 : 58;
    ctx.font = "800 " + nameSize + "px Sora, 'Plus Jakarta Sans', sans-serif";
    while(nameSize > 24 && ctx.measureText(cert.name).width > W - 220){
      nameSize -= 2;
      ctx.font = "800 " + nameSize + "px Sora, 'Plus Jakarta Sans', sans-serif";
    }
    ctx.fillText(cert.name, W/2, 420);
    ctx.fillStyle = "#33565e";
    ctx.font = "600 27px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("concluiu as missões do Monte sua rede e venceu o desafio final,", W/2, 472);
    ctx.fillText("praticando cabo, switch, roteador, DHCP e DNS.", W/2, 510);
    ctx.font = "34px 'Plus Jakarta Sans', sans-serif";
    var starsText = "";
    for(var i=0;i<12;i++) starsText += i < cert.stars ? "★" : "☆";
    ctx.fillStyle = "#0e8388";
    ctx.fillText(starsText, W/2, 566);
    ctx.fillStyle = "#33565e";
    ctx.font = "700 26px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(cert.stars + " de 12 estrelas · incidente resolvido em " + cert.time, W/2, 608);
    /* rodapé: data e assinatura */
    ctx.textAlign = "left";
    ctx.font = "700 24px 'Plus Jakarta Sans', sans-serif";
    ctx.fillStyle = "#33565e";
    ctx.fillText("Data", 110, 700);
    ctx.fillStyle = "#073642";
    ctx.font = "800 27px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(cert.date, 110, 736);
    ctx.textAlign = "center";
    ctx.fillStyle = "#073642";
    ctx.font = "700 54px Caveat, cursive";
    ctx.fillText("Isabelly Santos", 920, 706);
    ctx.strokeStyle = "#c8dedb"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(770,722); ctx.lineTo(1070,722); ctx.stroke();
    ctx.fillStyle = "#33565e";
    ctx.font = "700 21px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("Isabelly Santos · criadora do Monte sua rede", 920, 752);
    ctx.fillStyle = "#0a5f66";
    var codeText = "Código de verificação: " + cert.code;
    var codeSize = 23;
    ctx.font = "700 " + codeSize + "px 'JetBrains Mono', monospace";
    while(codeSize > 12 && ctx.measureText(codeText).width > W - 220){
      codeSize -= 1;
      ctx.font = "700 " + codeSize + "px 'JetBrains Mono', monospace";
    }
    ctx.fillText(codeText, W/2, 780);
    ctx.fillStyle = "#5f7f85";
    ctx.font = "600 19px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("Certificado de conclusão do jogo Monte sua rede. Não é uma certificação profissional oficial.", W/2, 800);
    return canvas;
  }
  function downloadCertificate(cert){
    var msg = document.getElementById("certMsg");
    var done = function(){
      drawCertificate(cert).toBlob(function(blob){
        if(!blob){ if(msg) msg.textContent = "Não consegui gerar a imagem. Tente de novo."; return; }
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "certificado-monte-sua-rede.png";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function(){ URL.revokeObjectURL(url); }, 4000);
        if(msg) msg.textContent = "Certificado baixado em PNG.";
      }, "image/png");
    };
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(done);
    else done();
  }
  function shareCertificate(cert){
    var msg = document.getElementById("certMsg");
    var text = "Concluí o Monte sua rede e venci o desafio final: " + cert.stars +
      " de 12 estrelas, incidente resolvido em " + cert.time +
      ". Código de verificação do meu certificado: " + cert.code + ".";
    var fallback = function(){
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(text).then(function(){
          if(msg) msg.textContent = "Texto do certificado copiado. É só colar onde quiser compartilhar.";
        }, function(){
          if(msg) msg.textContent = text;
        });
      } else if(msg) msg.textContent = text;
    };
    var shareText = function(){
      if(navigator.share){
        navigator.share({title:"Certificado Monte sua rede", text:text}).catch(function(){});
      } else fallback();
    };
    if(navigator.share && navigator.canShare && document.fonts){
      document.fonts.ready.then(function(){
        drawCertificate(cert).toBlob(function(blob){
          if(blob){
            var file = new File([blob], "certificado-monte-sua-rede.png", {type:"image/png"});
            if(navigator.canShare({files:[file]})){
              navigator.share({title:"Certificado Monte sua rede", text:text, files:[file]}).catch(function(){});
              return;
            }
          }
          shareText();
        }, "image/png");
      });
    } else shareText();
  }
  function wireCertificate(){
    var btn = document.getElementById("certGenBtn");
    if(!btn) return;
    btn.addEventListener("click", function(){
      var input = document.getElementById("certName");
      var name = input.value.trim();
      if(!name){
        input.focus();
        var msg = document.getElementById("certGenMsg");
        if(msg) msg.textContent = "Escreva seu nome para gerar o certificado.";
        return;
      }
      renderCertificate(certData(name));
      ensureFullyVisible(document.getElementById("certBox"));
    });
    var verifyBtn = document.getElementById("certVerifyBtn");
    if(verifyBtn) verifyBtn.addEventListener("click", function(){
      var vName = document.getElementById("verifyName").value.trim();
      var vDate = document.getElementById("verifyDate").value.trim();
      var vStars = parseInt(document.getElementById("verifyStars").value, 10);
      var vTime = document.getElementById("verifyTime").value.trim();
      var vCode = document.getElementById("verifyCode").value.trim().toUpperCase();
      var out = document.getElementById("verifyMsg");
      if(!vName || !vDate || isNaN(vStars) || !vTime || !vCode){
        out.textContent = "Preencha nome, data, estrelas, tempo e código como estão no certificado.";
        return;
      }
      out.textContent = certCode(vName, vDate, vStars, vTime) === vCode
        ? "Código confere: este certificado foi gerado pelo Monte sua rede com esses dados."
        : "Código não confere. Confira se nome, data, estrelas e tempo estão iguais aos do certificado.";
    });
  }

  /* ---------- teste ---------- */
  function setTesting(on){
    state.testing = on;
    document.querySelectorAll("[data-test]").forEach(function(b){
      b.disabled = on;
      if(on) b.dataset.label = b.innerHTML, b.textContent = "Testando…";
      else if(b.dataset.label) b.innerHTML = b.dataset.label;
    });
  }

  function runTest(){
    if(state.testing) return;
    var mission = MISSIONS[state.mission];
    state.attempts++;
    clearMarks();
    setTesting(true);
    terminal.innerHTML = "";
    state.checkResults = [];
    state.selected = null;
    renderDevices();
    renderObjective();
    ensureFullyVisible(document.querySelector(".board-card"));
    var chain = new Promise(function(resolve){ setTimeout(resolve, reduced ? 0 : 420); });
    var failed = null, lastOk = null, failures = [];

    mission.checks.forEach(function(check, checkIdx){
      chain = chain.then(function(){
        if(failed && mission.id !== "free") return;
        var res = evalCheck(check);
        termLine('<span class="cmd">$ ' + res.cmd + '</span>');
        return animatePacket(res.packetPath, !res.ok).then(function(){
          state.checkResults[checkIdx] = res.ok;
          renderObjective();
          if(res.ok){
            var ms = 9 + Math.floor(Math.random()*14);
            termLine('<span class="ok">64 bytes de resposta · tempo=' + ms + 'ms</span>');
            termLine('<span class="dim-t">3 pacotes enviados, 3 recebidos, 0% de perda</span>');
            deviceEls[res.packetPath[res.packetPath.length-1]].classList.add("passed");
            deviceEls[res.packetPath[res.packetPath.length-1]].querySelector(".badge").textContent = "✓";
            lastOk = res;
          } else {
            termLine('<span class="bad">' + res.log + '</span>');
            var culprit = res.culprit || res.failAt;
            deviceEls[culprit].classList.add("failed","shake");
            deviceEls[culprit].querySelector(".badge").textContent = "!";
            failed = res; failures.push({check:check, res:res});
          }
        });
      });
    });

    chain.then(function(){
      setTesting(false);
      renderCables();
      if(failed){
        resultEl.className = "result show fail";
        if(mission.id === "free"){
          resultEl.innerHTML = "<h3>Diagnóstico do modo livre</h3>" +
            "<p>" + (mission.checks.length - failures.length) + " de " + mission.checks.length + " testes passaram. Veja cada falha por etapa:</p>" +
            failures.map(function(item){
              var r = item.res;
              return "<div class='diag-card'><h4>" + item.check.label + " — " + r.title + "</h4>" +
                "<dl class='diag-list'>" +
                "<div><dt>Etapa</dt><dd>" + r.stage + "</dd></div>" +
                "<div><dt>Condição</dt><dd>" + r.condition + "</dd></div>" +
                "<div><dt>Revisar</dt><dd>" + r.review + "</dd></div>" +
                "<div><dt>Investigar</dt><dd>" + r.investigate + "</dd></div>" +
                "</dl><p class='fix'><b>Como corrigir:</b> " + r.fix + "</p></div>";
            }).join("");
          setStatus("Modo livre testado. O diagnóstico separou cada falha por etapa.");
        } else {
          resultEl.innerHTML = "<h3>Parou aqui: " + failed.title + "</h3>" +
            "<dl class='diag-list'>" +
            "<div><dt>Etapa</dt><dd>" + failed.stage + "</dd></div>" +
            "<div><dt>Condição</dt><dd>" + failed.condition + "</dd></div>" +
            "<div><dt>Revisar</dt><dd>" + failed.review + "</dd></div>" +
            "<div><dt>Investigar</dt><dd>" + failed.investigate + "</dd></div>" +
            "</dl>" +
            "<p class='fix'><b>Como corrigir:</b> " + failed.fix + "</p>";
          setStatus("O ping parou. Leia o diagnóstico logo abaixo do quadro, corrija e teste de novo.");
        }
      } else {
        var wasUnlocked = isUnlocked();
        var stars = state.attempts === 1 ? 3 : state.attempts === 2 ? 2 : 1;
        if(mission.id !== "free"){
          state.done[mission.id] = true;
          state.stars[mission.id] = Math.max(state.stars[mission.id] || 0, stars);
        }
        var justUnlocked = !wasUnlocked && isUnlocked();
        var isChallenge = mission.id === "challenge";
        if(isChallenge) stopTimer();
        var starsHtml = "";
        for(var s=0;s<3;s++) starsHtml += '<span class="' + (s < stars ? "" : "off") + '">★</span>';

        var nextIdx = -1, nextLabel = "";
        if(justUnlocked || (isUnlocked() && !state.done.challenge && mission.id === "m3")){
          nextIdx = missionIndex("challenge");
          nextLabel = "Abrir o desafio final";
        } else if(mission.id === "m1" || mission.id === "m2"){
          nextIdx = state.mission + 1;
          nextLabel = "Próxima missão: " + MISSIONS[nextIdx].label;
        } else if(mission.id === "m3" && !isUnlocked()){
          var remaining = MISSIONS.slice(0,3).filter(function(m){ return !state.done[m.id]; });
          if(remaining.length){
            nextIdx = missionIndex(remaining[0].id);
            nextLabel = "Falta concluir: " + remaining[0].label;
          }
        } else if(mission.id === "free" && isUnlocked() && !state.done.challenge){
          nextIdx = missionIndex("challenge");
          nextLabel = "Jogar o desafio final";
        }

        resultEl.className = "result show win";
        resultEl.innerHTML =
          "<h3>" + (isChallenge ? "Desafio final vencido" : "Missão cumprida") + "</h3>" +
          (mission.id !== "free" ? '<div class="win-stars">' + starsHtml + "</div>" : "") +
          "<p>" + (isChallenge
            ? "Incidente encerrado: notebook e PC de volta à internet e ao servidor. Você achou todos os problemas escondidos, que é exatamente o trabalho de quem cuida de redes de verdade."
            : (mission.win || (lastOk ? lastOk.explain : ""))) + "</p>" +
          (mission.learn ? "<p class='learn-note'>" + mission.learn + "</p>" : "") +
          (state.attempts > 1 && mission.id !== "free"
            ? "<p>Você conseguiu em " + state.attempts + " testes. Recomeçar e acertar de primeira vale 3 estrelas.</p>" : "") +
          (justUnlocked
            ? '<div class="unlock-box"><h4><span class="star">★</span> Desafio final desbloqueado</h4>' +
              "<p>As 3 missões estão concluídas. Agora a rede vai cair de verdade: um incidente com quatro problemas escondidos e o relógio correndo. Cada rodada traz um problema diferente.</p>" +
              '<div class="btn-row"><button class="next-btn" type="button" id="nextMissionBtn">' + nextLabel + "</button></div></div>"
            : "") +
          (isChallenge
            ? '<div class="final-stats">' +
              "<div><b>" + totalStars() + " de 12</b>estrelas no total</div>" +
              "<div><b>" + fmtTime(state.challengeElapsed) + "</b>tempo do incidente</div>" +
              "<div><b>" + state.attempts + (state.attempts === 1 ? " teste" : " testes") + "</b>até resolver</div>" +
              "</div>" +
              '<div class="skill-row"><span>Cabos</span><span>Switch</span><span>Roteador</span><span>DHCP</span><span>DNS</span><span>Servidor</span></div>' +
              '<div class="btn-row">' +
              '<button class="next-btn" type="button" id="freeBtn">Ir para o modo livre</button>' +
              '<button class="secondary-btn" type="button" id="replayChallengeBtn">Novo incidente</button>' +
              "</div>" +
              '<div class="cert-section">' +
              "<h4>Seu certificado de conclusão</h4>" +
              "<p>Escreva seu nome para gerar o certificado com suas estrelas, a data e um código de verificação. Dá para baixar em imagem e compartilhar.</p>" +
              '<div class="cert-form">' +
              '<input id="certName" type="text" maxlength="60" placeholder="Seu nome" aria-label="Seu nome para o certificado" autocomplete="name">' +
              '<button class="next-btn" type="button" id="certGenBtn">Gerar meu certificado</button>' +
              "</div>" +
              '<p class="cert-msg" id="certGenMsg" aria-live="polite"></p>' +
              '<div id="certBox"></div>' +
              '<details class="cert-verify"><summary>Conferir um código de verificação</summary>' +
              "<p>Digite os dados exatamente como estão no certificado para conferir o código.</p>" +
              '<div class="cert-form">' +
              '<input id="verifyName" type="text" placeholder="Nome" aria-label="Nome do certificado">' +
              '<input id="verifyDate" type="text" placeholder="Data (dd/mm/aaaa)" aria-label="Data do certificado">' +
              '<input id="verifyStars" type="number" min="0" max="12" placeholder="Estrelas" aria-label="Estrelas do certificado">' +
              '<input id="verifyTime" type="text" placeholder="Tempo (mm:ss)" aria-label="Tempo do certificado">' +
              '<input id="verifyCode" type="text" placeholder="Código (MSR-XXXXXX)" aria-label="Código de verificação">' +
              '<button class="secondary-btn" type="button" id="certVerifyBtn">Conferir código</button>' +
              "</div>" +
              '<p class="cert-msg" id="verifyMsg" aria-live="polite"></p>' +
              "</details>" +
              "</div>"
            : "") +
          (!justUnlocked && !isChallenge && nextIdx >= 0
            ? '<div class="btn-row"><button class="next-btn" type="button" id="nextMissionBtn">' + nextLabel + "</button></div>"
            : "");

        var nextBtn = document.getElementById("nextMissionBtn");
        if(nextBtn) nextBtn.addEventListener("click", function(){ loadMission(nextIdx); });
        var freeBtn = document.getElementById("freeBtn");
        if(freeBtn) freeBtn.addEventListener("click", function(){ loadMission(missionIndex("free")); });
        var replayBtn = document.getElementById("replayChallengeBtn");
        if(replayBtn) replayBtn.addEventListener("click", function(){ loadMission(missionIndex("challenge")); });
        if(isChallenge) wireCertificate();
        confetti();
        if(justUnlocked || isChallenge) setTimeout(confetti, 450);
        setStatus(isChallenge
          ? "<strong>Desafio final vencido.</strong> Incidente encerrado em " + fmtTime(state.challengeElapsed) + "."
          : justUnlocked
            ? "<strong>Desafio final desbloqueado.</strong> Ele está esperando nas missões, logo acima do quadro."
            : "<strong>Missão cumprida.</strong> A rede inteira respondeu ao ping.");
      }
      renderMissions();
      renderObjective();
      ensureFullyVisible(resultEl);
    });
  }

  function showHint(){
    if(state.testing) return;
    var mission = MISSIONS[state.mission];
    for(var i=0;i<mission.checks.length;i++){
      var res = evalCheck(mission.checks[i]);
      if(!res.ok){
        state.hintLevel = Math.min(3, state.hintLevel + 1);
        var hintText = state.hintLevel === 1
          ? (mission.concept || "Pense na rede por camadas: cabo, IP, gateway e DNS.")
          : state.hintLevel === 2
            ? (mission.hintArea || "Confira a etapa indicada no diagnóstico.") + " Etapa provável: " + res.stage + "."
            : res.fix;
        resultEl.className = "result show";
        resultEl.innerHTML = "<h3>Dica " + state.hintLevel + " de 3</h3><p>" + hintText + "</p>" +
          (state.hintLevel < 3 ? "<p>Peça outra dica se quiser uma orientação mais direta.</p>" : "");
        ensureFullyVisible(resultEl);
        return;
      }
    }
    resultEl.className = "result show win";
    resultEl.innerHTML = "<h3>Dica</h3><p>A rede já está pronta para passar. Aperte testar e veja o ping chegar.</p>";
    ensureFullyVisible(resultEl);
  }

  /* ---------- missões ---------- */
  function loadMission(idx){
    stopTimer();
    state.mission = idx;
    var setup = MISSIONS[idx].setup();
    state.pos = setup.pos;
    state.cables = setup.cables.slice();
    state.cfg = setup.cfg;
    ["notebook","pc"].forEach(function(id){
      var cfg = state.cfg[id];
      if(!cfg.ipAddr) cfg.ipAddr = id === "notebook" ? "192.168.0.10" : "192.168.0.11";
      if(!cfg.mask) cfg.mask = "255.255.255.0";
      if(!cfg.gateway) cfg.gateway = "192.168.0.1";
    });
    state.hintLevel = 0;
    state.selected = null;
    state.configId = null;
    state.attempts = 0;
    state.checkResults = [];
    clearMarks();
    if(MISSIONS[idx].id === "challenge"){
      terminal.innerHTML =
        '<span class="bad">alerta: usuários sem internet e sem servidor</span><br>' +
        '<span class="dim-t">incidente aberto — ' + state.incident.name.toLowerCase() + '</span><br>' +
        '<span class="cmd">$</span> <span class="cursor"></span>';
      setStatus("<strong>Incidente aberto.</strong> Quatro problemas escondidos e o relógio correndo. Investigue cabos e configuração, depois aperte testar.");
      startTimer();
      document.querySelector(".objective").scrollIntoView({behavior: reduced ? "auto" : "smooth", block:"start"});
    } else {
      termReset();
      setStatus("Toque em dois equipamentos para ligar o cabo entre eles. Arraste para organizar.");
    }
    renderAll();
  }

  document.querySelectorAll("[data-test]").forEach(function(b){
    b.addEventListener("click", runTest);
  });
  document.querySelectorAll("[data-hint]").forEach(function(b){
    b.addEventListener("click", showHint);
  });
  document.getElementById("resetBtn").addEventListener("click", function(){
    if(state.testing) return;
    var isChallenge = MISSIONS[state.mission].id === "challenge";
    loadMission(state.mission);
    setStatus(isChallenge
      ? "<strong>Novo incidente gerado:</strong> " + state.incident.name + ". O relógio recomeçou."
      : "Missão recomeçada do zero. Boa sorte.");
  });
  document.getElementById("clearCablesBtn").addEventListener("click", function(){
    if(state.testing) return;
    state.cables = [];
    state.selected = null;
    invalidateChecks(); clearMarks();
    setStatus("Todos os cabos foram retirados. Monte a rede do seu jeito.");
    renderAll();
  });
  board.addEventListener("pointerdown", function(ev){
    if(ev.target === board || ev.target === svg){
      state.selected = null;
      state.configId = null;
      setStatus("Toque em dois equipamentos para ligar o cabo entre eles.");
      renderAll();
    }
  });
  var resizeTimer;
  window.addEventListener("resize", function(){
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function(){ renderCables(); }, 80);
  });

  /* Superfície pequena para testes automatizados locais; não altera o jogo. */
  window.__MonteSuaRedeTest = {
    state:state, missions:MISSIONS, evalCheck:evalCheck, loadMission:loadMission,
    totalStars:totalStars, certCode:certCode, certData:certData,
    drawCertificate:drawCertificate, networkOf:networkOf, runTest:runTest, tapDevice:tapDevice, showHint:showHint
  };
  loadMission(0);
})();
