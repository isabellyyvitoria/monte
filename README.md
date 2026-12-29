<div align="center">

<img src="assets/faixa.svg" alt="Monte sua rede — Simulador interativo de redes" width="100%" />

**Um computador, um switch e um roteador na mesa. Você sabe ligar os cabos certos para o ping chegar à internet?**

[![Testar agora](https://img.shields.io/badge/Testar_agora-0B7A6E?style=for-the-badge)](https://isabellyyvitoria.github.io/rede/)

</div>

Uma rede pequena parece simples até o primeiro cabo ser ligado no lugar errado. O **Monte sua rede** transforma esse momento em prática: a pessoa organiza os equipamentos, faz as ligações e testa se o ping consegue atravessar o caminho até o destino.

São missões curtas e interativas para montar a rede, observar onde a conexão para e entender o motivo antes de tentar de novo. O diagnóstico separa a etapa da falha, a condição encontrada, o equipamento ou configuração para revisar e como investigar. Dá para pedir dicas progressivas, tirar todos os cabos, recomeçar a missão, jogar o desafio final, gerar certificado e experimentar no modo livre.

## Para quem serve

Para quem está estudando Redes de Computadores ou suporte técnico e quer enxergar, na prática, como computador, switch, roteador, DHCP, DNS e internet trabalham juntos.

## Como funciona

1. Leia o objetivo da missão.
2. Arraste os equipamentos para organizar o quadro.
3. Toque em dois equipamentos para ligar o cabo entre eles.
4. Aperte **Testar conexão (ping)** e acompanhe o caminho da conexão.
5. Se o ping parar, leia o diagnóstico por etapa; ajuste cabos ou configuração e teste novamente.
6. No modo livre, teste notebook e PC até a internet e o servidor, quebrando a rede de propósito para comparar as falhas.

## Configurações praticadas

- DHCP ligado ou desligado no roteador.
- IP automático ou manual no notebook e no PC.
- Máscara de sub-rede e gateway no endereçamento manual, com efeito real no resultado.
- DNS automático, manual ou ausente.
- Diferença entre alcançar o servidor pelo IP e abrir um site pelo nome.

## O que pratiquei

- Função de switch, roteador, servidor e internet em uma rede pequena.
- Caminho do ping entre aparelho, rede local e destino.
- Papel do DHCP na entrega automática de endereço IP.
- Papel do DNS na tradução do nome do site para o endereço IP.
- Diagnóstico por camadas: caminho físico, endereçamento, gateway e DNS.
- Máscara de sub-rede e gateway no IP manual.
- Modo livre com quatro testes e certificado de conclusão com download e compartilhamento.

## Como executar

Abra `index.html` no navegador ou acesse a versão publicada pelo botão **Testar agora**. Não há etapa de instalação para jogar.

Para rodar os testes automatizados da lógica:

```bash
node tests/monte-sua-rede.test.mjs
```

## Tecnologias

<div align="center">

<img height="20" src="https://img.shields.io/badge/HTML-0B7A6E?style=flat-square&logo=html5&logoColor=white" alt="HTML" />
<img height="20" src="https://img.shields.io/badge/CSS-073642?style=flat-square&logo=css3&logoColor=white" alt="CSS" />
<img height="20" src="https://img.shields.io/badge/JavaScript-0E8388?style=flat-square&logo=javascript&logoColor=white" alt="JavaScript" />

</div>

---

<div align="center">

**Isabelly Santos**

Técnica em Redes de Computadores e fundadora do TIABC Vagas.

<a href="https://www.linkedin.com/in/isabellysvantos/" title="LinkedIn"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg" alt="LinkedIn" width="22" height="22"/></a>&nbsp;&nbsp;<a href="https://github.com/isabellyyvitoria" title="GitHub"><img src="https://cdn.simpleicons.org/github/8b949e" alt="GitHub" width="22" height="22"/></a>

</div>
