<div align="center">

<img src="assets/faixa.svg" alt="Monte sua rede — Simulador interativo de redes" width="100%" />

[![Testar agora](https://img.shields.io/badge/Testar_agora-0B7A6E?style=for-the-badge)](https://isabellyyvitoria.github.io/monte/)

</div>

# Monte sua rede

Simulador interativo de montagem e diagnóstico de redes de computadores.

O Monte sua rede é uma aplicação web educacional que permite montar uma rede de computadores virtualmente, conectar equipamentos e testar a comunicação entre eles por meio de uma simulação de ping.

O projeto apresenta situações práticas envolvendo computadores, switches, roteadores, servidores e internet, permitindo visualizar o caminho percorrido pela comunicação e identificar possíveis falhas na estrutura montada.

A aplicação utiliza missões progressivas para trabalhar conceitos fundamentais de Redes de Computadores de maneira interativa.

---

## 01. Visão geral

| Informação | Descrição |
| --- | --- |
| Projeto | Monte sua rede |
| Categoria | Simulador interativo |
| Área | Redes de Computadores |
| Formato | Aplicação web |
| Finalidade | Aprendizagem e simulação de redes |
| Desenvolvedora | Isabelly Santos |
| Status | Projeto publicado no GitHub |

## 02. Problema identificado

O aprendizado de Redes de Computadores envolve compreender como diferentes equipamentos se comunicam, como os dispositivos são conectados e quais condições precisam ser atendidas para que uma comunicação aconteça corretamente.

Entretanto, estudar esses conceitos apenas de forma teórica pode dificultar a visualização do funcionamento de uma rede.

O projeto foi desenvolvido para aproximar esses conhecimentos de uma experiência prática, permitindo que o usuário monte estruturas de rede, realize conexões e observe o comportamento da comunicação.

## 03. Objetivo

Desenvolver um simulador educacional que permita explorar conceitos de conectividade e infraestrutura por meio de atividades interativas.

Entre os objetivos estão:

- Compreender a função dos principais equipamentos de uma rede.
- Visualizar a comunicação entre dispositivos.
- Praticar a conexão entre equipamentos.
- Entender o percurso de um pacote em uma rede.
- Identificar pontos de falha durante uma simulação.
- Aplicar conceitos de DHCP e DNS.
- Desenvolver raciocínio lógico para diagnóstico de conectividade.

## 04. Funcionamento da aplicação

A aplicação apresenta um ambiente visual no qual o usuário pode organizar equipamentos e estabelecer conexões entre eles.

O funcionamento é dividido em etapas:

### 1. Seleção da missão

O usuário escolhe um desafio e consulta o objetivo proposto.

### 2. Montagem da rede

Os equipamentos são posicionados no quadro por meio de interação com a interface.

### 3. Conexão dos equipamentos

O usuário seleciona os dispositivos para estabelecer conexões utilizando cabos virtuais.

### 4. Teste de comunicação

Após montar a estrutura, é possível executar uma simulação de ping para verificar o caminho da comunicação.

### 5. Análise do resultado

A aplicação apresenta o percurso realizado e, quando ocorre uma falha, o diagnóstico estruturado indica a etapa em que a comunicação parou, a condição encontrada, o equipamento ou configuração que precisa ser revisado, como investigar o problema e como corrigir.

### 6. Conclusão do desafio

O usuário pode ajustar a estrutura, solicitar dicas progressivas, reiniciar a missão e avançar conforme conclui os objetivos. Ao concluir, recebe uma explicação técnica dos conceitos praticados.

## 05. Funcionalidades

### Montagem visual de redes

- Organização de equipamentos em um quadro interativo.
- Posicionamento dos dispositivos.
- Criação de conexões entre equipamentos.
- Representação visual dos cabos.

### Simulação de conectividade

- Teste de comunicação por meio de ping.
- Animação do percurso do pacote.
- Identificação visual do ponto de interrupção.
- Diagnóstico estruturado por etapa, condição, equipamento ou configuração para revisar, investigação e correção.
- Apresentação de resultados da simulação.

### Configuração de rede

- Configurações relacionadas ao roteador.
- Controle de DHCP.
- Representação do gateway da rede.
- Endereçamento IP automático ou manual, com máscara de sub-rede e gateway afetando o resultado da simulação.
- Configurações de DNS contempladas no ambiente de aprendizagem.

### Sistema de missões

- Desafios progressivos.
- Objetivos específicos para cada atividade.
- Conceitos envolvidos em cada missão.
- Orientações e dicas progressivas.
- Explicação técnica após a conclusão.
- Possibilidade de reiniciar os desafios.
- Desafio final.

### Modo livre

- Montagem de redes sem seguir uma missão específica.
- Testes de notebook e PC até a internet e o servidor.
- Resumo das falhas por etapa, permitindo experimentar combinações de equipamentos, cabos e configurações.

### Pontuação e certificado

- Sistema de pontuação por estrelas.
- Acompanhamento do progresso.
- Registro do tempo utilizado no desafio.
- Certificado personalizado de conclusão.
- Download do certificado em PNG.
- Opção de compartilhamento.

O certificado representa a conclusão das atividades do simulador e não constitui uma certificação profissional oficial.

## 06. Conceitos de Redes de Computadores

O projeto trabalha conceitos relacionados à estrutura e ao funcionamento de redes.

| Conceito | Aplicação no projeto |
| --- | --- |
| Computadores | Dispositivos conectados à rede |
| Switch | Comunicação entre equipamentos da rede local |
| Roteador | Comunicação entre redes e acesso à internet |
| Servidor | Disponibilização de serviços na rede |
| Endereço IP | Identificação dos dispositivos |
| Máscara de sub-rede | Delimitação da rede local no endereçamento manual |
| DHCP | Distribuição automática de configurações de rede |
| DNS | Resolução de nomes de domínio |
| Gateway | Caminho de saída da rede local |
| Ping | Verificação de conectividade |

## 07. Tecnologias utilizadas

| Tecnologia | Aplicação |
| --- | --- |
| HTML5 | Estrutura da aplicação |
| CSS3 | Estilização e interface visual |
| JavaScript | Lógica, interações e simulações |
| SVG | Representação visual de elementos e conexões |
| Canvas API | Geração do certificado em imagem |
| Git | Controle de versão |
| GitHub | Organização do código |

## 08. Estrutura do projeto

A aplicação possui uma estrutura organizada em arquivos separados por responsabilidade.

```text
monte/
│
├── assets/
├── tests/
│   └── monte-sua-rede.test.mjs
├── index.html
├── style.css
├── script.js
└── README.md
```

- `index.html`: estrutura e organização dos elementos da aplicação.
- `style.css`: estilos visuais, disposição dos componentes e apresentação da interface.
- `script.js`: lógica das simulações, conexões, missões, pontuação e geração do certificado.
- `assets/`: diretório destinado aos recursos utilizados pelo projeto.
- `tests/`: testes automatizados da lógica de conexão, diagnóstico, missões, certificado e desafio final.

## 09. Desenvolvimento

O projeto foi desenvolvido utilizando tecnologias web, com foco na criação de uma experiência interativa para simulação de redes de computadores.

Durante a implementação, foram trabalhados aspectos como:

- Estruturação da interface.
- Organização dos elementos visuais.
- Manipulação de eventos e interações.
- Representação de conexões entre dispositivos.
- Desenvolvimento de lógica para simulação de comunicação.
- Diagnóstico estruturado das falhas encontradas.
- Organização de missões e critérios de conclusão.
- Geração dinâmica de certificados.
- Testes automatizados e conferência da experiência em celulares.

Um dos pontos centrais do desenvolvimento foi relacionar os conceitos de redes à lógica da aplicação, permitindo que as ações realizadas pelo usuário influenciem os resultados apresentados pelo simulador.

## 10. Conhecimentos aplicados

### Redes de Computadores

- Conectividade entre dispositivos.
- Equipamentos de infraestrutura.
- Endereçamento IP e máscara de sub-rede.
- DHCP e DNS.
- Gateway e roteamento.
- Diagnóstico de comunicação.

### Desenvolvimento web

- Estruturação com HTML.
- Estilização com CSS.
- Programação com JavaScript.
- Manipulação do DOM.
- Eventos e interações.
- Animações e elementos gráficos.
- Geração de imagens utilizando Canvas.

### Lógica de programação

- Estruturas condicionais.
- Organização de estados da aplicação.
- Validação de condições.
- Controle de progressão das atividades.
- Processamento de resultados.

## 11. Minha participação

**Isabelly Santos — Idealizadora e desenvolvedora.**

Responsável pela concepção e desenvolvimento do projeto, incluindo a estruturação da aplicação, implementação das funcionalidades, organização das atividades interativas e desenvolvimento da lógica de simulação.

O projeto reúne conhecimentos da formação técnica em Redes de Computadores com práticas de desenvolvimento web, permitindo explorar a aplicação da programação na construção de ferramentas educacionais.

## 12. Possibilidades de evolução

O projeto pode continuar evoluindo por meio de melhorias como:

- Ampliação dos cenários de simulação.
- Novas missões com diferentes níveis de complexidade.
- Aprimoramento das explicações técnicas.
- Expansão das possibilidades de configuração de rede.
- Novos incidentes para o desafio final.
- Melhorias contínuas de acessibilidade e responsividade.

## 13. Acesse o projeto

- Testar agora: https://isabellyyvitoria.github.io/monte/
- Repositório: https://github.com/isabellyyvitoria/monte

Para executar localmente, abra `index.html` no navegador. Para rodar os testes automatizados da lógica:

```bash
node tests/monte-sua-rede.test.mjs
```

---

<div align="center">

**Monte sua rede**

Projeto independente idealizado e desenvolvido por Isabelly Santos.

Técnica em Redes de Computadores e fundadora do TIABC Vagas.

<a href="https://www.linkedin.com/in/isabellysvantos/" title="LinkedIn"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg" alt="LinkedIn" width="22" height="22"/></a>&nbsp;&nbsp;<a href="https://github.com/isabellyyvitoria" title="GitHub"><img src="https://cdn.simpleicons.org/github/8b949e" alt="GitHub" width="22" height="22"/></a>

</div>
