/* Monte sua rede - missões, cabos e teste de ping */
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

  // Cada missão começa com posições, cabos e configurações próprias.
var MISSIONS = [
    {
      id:"m1", label:"Notebook online",
      title:"Missão 1 · Notebook online",
      goal:"Faça o notebook acessar a internet. Parte da rede já está montada, mas tem algo faltando.",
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
      id:"free", label:"Modo livre",
      title:"Modo livre",
      goal:"Monte do seu jeito e teste o notebook até a internet. Quebre a rede de propósito e veja onde o ping para.",
      checks:[{label:"Notebook acessa a internet", type:"internet", src:"notebook"}],
      setup:function(){
        return {
          pos:{notebook:[16,74],pc:[15,22],switch:[43,46],router:[62,64],server:[85,82],internet:[84,18]},
          cables:[],
          cfg:{notebook:{ip:"auto",dns:"auto"},pc:{ip:"auto",dns:"auto"},router:{dhcp:true}}
        };
      }
    }
  ];

  // Estado atual da partida: missão aberta, cabos, tentativas e estrelas.
var state = {
    mission:0, pos:{}, cables:[], cfg:{},
    selected:null, attempts:0, testing:false,
    done:{}, stars:{}
  };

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

  function tapDevice(id){
    if(state.testing) return;
    clearMarks();
    if(state.selected && state.selected !== id){
      var a = state.selected;
      if(hasCable(a,id)){
        state.cables = state.cables.filter(function(c){ return pairKey(c[0],c[1]) !== pairKey(a,id); });
        setStatus("Cabo retirado entre <strong>" + DEFS[a].name + "</strong> e <strong>" + DEFS[id].name + "</strong>.");
      } else {
        state.cables.push([a,id]);
        setStatus("Cabo ligado: <strong>" + DEFS[a].name + "</strong> ↔ <strong>" + DEFS[id].name + "</strong>. Toque em outro par ou aperte testar.");
      }
      state.selected = id;
    } else if(state.selected === id){
      state.selected = null;
      setStatus("Toque em dois equipamentos para ligar o cabo entre eles.");
    } else {
      state.selected = id;
      setStatus("<strong>" + DEFS[id].name + "</strong> selecionado. Agora toque em outro equipamento para ligar o cabo, ou ajuste a configuração abaixo do quadro.");
    }
    renderAll();
  }

  /* ---------- lógica de rede ---------- */
  function dhcpAvailable(src){
    var seen = reachable(src);
    return !!(seen.router && state.cfg.router.dhcp);
  }
  function ipProblem(src){
    var cfg = state.cfg[src], name = DEFS[src].name;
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
        fix:"Toque no roteador e ligue o DHCP, ou coloque um IP manual no " + name.toLowerCase() + ".",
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
      failAt:src, culprit:src, afterPath:true,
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
    var ip = ipProblem(src);
    if(ip) return {ok:false, cmd:cmd, packetPath:[src], failAt:ip.failAt, culprit:ip.culprit,
      title:ip.title, explain:ip.explain, fix:ip.fix, log:ip.log};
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
    var ip = ipProblem(src);
    if(ip) return {ok:false, cmd:cmd, packetPath:[src], failAt:ip.failAt, culprit:ip.culprit,
      title:ip.title, explain:ip.explain, fix:ip.fix, log:ip.log};
    return {ok:true, cmd:cmd, packetPath:path,
      title:"O " + name.toLowerCase() + " alcançou o servidor",
      explain:"O ping chegou ao servidor pelo endereço 192.168.0.50. Repare: para falar pelo número IP, nem precisou de DNS — DNS só entra quando usamos nome.",
      log:"resposta do servidor (192.168.0.50) recebida"};
  }

  function evalCheck(check){
    return check.type === "internet" ? evalInternet(check.src) : evalServer(check.src);
  }

  /* ---------- renderização ---------- */
  function setStatus(html){ statusEl.innerHTML = html; }

  function subLabel(id){
    var cfg = state.cfg[id];
    if(id === "notebook" || id === "pc"){
      if(cfg.ip === "none") return "sem IP";
      if(cfg.ip === "manual") return "IP 192.168.0." + (id === "notebook" ? "10" : "11");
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
        setStatus("Cabo retirado entre <strong>" + DEFS[c[0]].name + "</strong> e <strong>" + DEFS[c[1]].name + "</strong>.");
        clearMarks(); renderAll();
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
          setStatus("Cabo retirado entre <strong>" + DEFS[c[0]].name + "</strong> e <strong>" + DEFS[c[1]].name + "</strong>.");
          clearMarks(); renderAll();
        });
        chips.appendChild(chip);
      });
    }
  }

  function renderMissions(){
    var box = document.getElementById("missions");
    box.innerHTML = "";
    MISSIONS.forEach(function(m, i){
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mission-btn" + (i === state.mission ? " active" : "") + (state.done[m.id] ? " done" : "");
      btn.setAttribute("role","tab");
      btn.setAttribute("aria-selected", i === state.mission ? "true" : "false");
      btn.innerHTML = '<span class="num">' + (state.done[m.id] ? "✓" : (i+1)) + '</span>' + m.label;
      btn.addEventListener("click", function(){ loadMission(i); });
      box.appendChild(btn);
    });
    var total = 0, doneCount = 0;
    MISSIONS.slice(0,3).forEach(function(m){
      total += state.stars[m.id] || 0;
      if(state.done[m.id]) doneCount++;
    });
    var starsHtml = "";
    for(var s=0;s<9;s++) starsHtml += '<span class="' + (s < total ? "" : "off") + '">★</span>';
    document.getElementById("totalStars").innerHTML = starsHtml;
    document.getElementById("progressText").textContent =
      doneCount === 0 ? "Nenhuma missão concluída ainda" :
      doneCount === 3 ? "As 3 missões concluídas. Rede dominada." :
      doneCount + (doneCount === 1 ? " missão concluída" : " missões concluídas") + " de 3";
  }

  function renderObjective(){
    var m = MISSIONS[state.mission];
    document.getElementById("missionTitle").textContent = m.title;
    document.getElementById("missionGoal").textContent = m.goal;
    var list = document.getElementById("checklist");
    list.innerHTML = "";
    m.checks.forEach(function(check){
      var ok = evalCheck(check).ok;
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
    var id = state.selected;
    panel.innerHTML = "";
    if(!id){
      panel.innerHTML = "<h3>Configuração</h3><p class='hint-text'>Toque em um equipamento no quadro para ver e ajustar a configuração dele: IP, DNS e DHCP moram aqui.</p>";
      return;
    }
    var h = document.createElement("h3");
    h.textContent = DEFS[id].name;
    panel.appendChild(h);

    if(id === "notebook" || id === "pc"){
      var cfg = state.cfg[id];
      var g1 = document.createElement("div"); g1.className = "cfg-group";
      g1.innerHTML = '<div class="cfg-label">Endereço IP</div>';
      var seg1 = document.createElement("div"); seg1.className = "seg";
      [["auto","Automático (DHCP)"],["manual","Manual"],["none","Sem IP"]].forEach(function(opt){
        seg1.appendChild(segButton(opt[1], cfg.ip === opt[0], function(){
          cfg.ip = opt[0]; clearMarks(); renderAll();
        }));
      });
      g1.appendChild(seg1);
      var note1 = document.createElement("p"); note1.className = "cfg-note";
      note1.textContent = cfg.ip === "auto" ? "Pede o endereço para o DHCP do roteador ao entrar na rede." :
        cfg.ip === "manual" ? "Endereço fixo digitado na mão: 192.168.0." + (id === "notebook" ? "10" : "11") + "." :
        "Sem endereço, o equipamento não conversa com ninguém.";
      g1.appendChild(note1);
      panel.appendChild(g1);

      var g2 = document.createElement("div"); g2.className = "cfg-group";
      g2.innerHTML = '<div class="cfg-label">DNS (nome dos sites)</div>';
      var seg2 = document.createElement("div"); seg2.className = "seg";
      [["auto","Automático"],["manual","8.8.8.8"],["none","Sem DNS"]].forEach(function(opt){
        seg2.appendChild(segButton(opt[1], cfg.dns === opt[0], function(){
          cfg.dns = opt[0]; clearMarks(); renderAll();
        }));
      });
      g2.appendChild(seg2);
      var note2 = document.createElement("p"); note2.className = "cfg-note";
      note2.textContent = cfg.dns === "auto" ? "Aprende o servidor DNS junto com o IP, quando o IP vem do DHCP." :
        cfg.dns === "manual" ? "Servidor DNS digitado na mão. Funciona mesmo com IP manual." :
        "Sem DNS, site nenhum abre pelo nome.";
      g2.appendChild(note2);
      panel.appendChild(g2);
    } else if(id === "router"){
      var row = document.createElement("div"); row.className = "switch-row";
      row.innerHTML = '<div class="txt"><b>DHCP</b><span>Entrega IP e DNS automaticamente para quem entra na rede.</span></div>';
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
        clearMarks(); renderAll();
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
    var chain = Promise.resolve();
    var failed = null, lastOk = null;

    mission.checks.forEach(function(check){
      chain = chain.then(function(){
        if(failed) return;
        var res = evalCheck(check);
        termLine('<span class="cmd">$ ' + res.cmd + '</span>');
        return animatePacket(res.packetPath, !res.ok).then(function(){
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
            failed = res;
          }
        });
      });
    });

    chain.then(function(){
      setTesting(false);
      renderCables();
      if(failed){
        resultEl.className = "result show fail";
        resultEl.innerHTML = "<h3>Parou aqui: " + failed.title + "</h3>" +
          "<p>" + failed.explain + "</p>" +
          "<p class='fix'><b>Como corrigir:</b> " + failed.fix + "</p>";
        setStatus("O ping parou. Leia o diagnóstico logo abaixo do quadro, corrija e teste de novo.");
      } else {
        var stars = state.attempts === 1 ? 3 : state.attempts === 2 ? 2 : 1;
        if(mission.id !== "free"){
          state.done[mission.id] = true;
          state.stars[mission.id] = Math.max(state.stars[mission.id] || 0, stars);
        }
        var starsHtml = "";
        for(var s=0;s<3;s++) starsHtml += '<span class="' + (s < stars ? "" : "off") + '">★</span>';
        var nextIdx = state.mission + 1;
        var hasNext = mission.id !== "free" && nextIdx < 3;
        resultEl.className = "result show win";
        resultEl.innerHTML = "<h3>Missão cumprida</h3>" +
          (mission.id !== "free" ? '<div class="win-stars">' + starsHtml + "</div>" : "") +
          "<p>" + (lastOk ? lastOk.explain : "") + "</p>" +
          (state.attempts > 1 && mission.id !== "free"
            ? "<p>Você conseguiu em " + state.attempts + " testes. Recomeçar a missão e acertar de primeira vale 3 estrelas.</p>" : "") +
          (hasNext ? '<button class="next-btn" type="button" id="nextMissionBtn">Próxima missão: ' + MISSIONS[nextIdx].label + "</button>" : "") +
          (mission.id === "m3" ? "<p>Você montou a rede inteira: cabo, IP, DHCP e DNS. Isso é o trabalho de quem cuida de redes de verdade.</p>" : "");
        var nextBtn = document.getElementById("nextMissionBtn");
        if(nextBtn) nextBtn.addEventListener("click", function(){ loadMission(nextIdx); });
        confetti();
        setStatus("<strong>Missão cumprida.</strong> A rede inteira respondeu ao ping.");
      }
      renderMissions();
      renderObjective();
      resultEl.scrollIntoView({behavior: reduced ? "auto" : "smooth", block:"nearest"});
    });
  }

  function showHint(){
    if(state.testing) return;
    var mission = MISSIONS[state.mission];
    for(var i=0;i<mission.checks.length;i++){
      var res = evalCheck(mission.checks[i]);
      if(!res.ok){
        resultEl.className = "result show";
        resultEl.innerHTML = "<h3>Dica</h3><p>" + res.fix + "</p>";
        resultEl.scrollIntoView({behavior: reduced ? "auto" : "smooth", block:"nearest"});
        return;
      }
    }
    resultEl.className = "result show win";
    resultEl.innerHTML = "<h3>Dica</h3><p>A rede já está pronta para passar. Aperte testar e veja o ping chegar.</p>";
  }

  /* ---------- missões ---------- */
  function loadMission(idx){
    state.mission = idx;
    var setup = MISSIONS[idx].setup();
    state.pos = setup.pos;
    state.cables = setup.cables.slice();
    state.cfg = setup.cfg;
    state.selected = null;
    state.attempts = 0;
    clearMarks();
    termReset();
    setStatus("Toque em dois equipamentos para ligar o cabo entre eles. Arraste para organizar.");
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
    loadMission(state.mission);
    setStatus("Missão recomeçada do zero. Boa sorte.");
  });
  document.getElementById("clearCablesBtn").addEventListener("click", function(){
    if(state.testing) return;
    state.cables = [];
    clearMarks();
    setStatus("Todos os cabos foram retirados. Monte a rede do seu jeito.");
    renderAll();
  });
  board.addEventListener("pointerdown", function(ev){
    if(ev.target === board || ev.target === svg){
      state.selected = null;
      setStatus("Toque em dois equipamentos para ligar o cabo entre eles.");
      renderAll();
    }
  });
  var resizeTimer;
  window.addEventListener("resize", function(){
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function(){ renderCables(); }, 80);
  });

  loadMission(0);
})();
