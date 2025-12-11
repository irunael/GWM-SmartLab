# 🚗 Simulador Elétrico Automotivo - Simbora

Um simulador educacional interativo para aprender sobre sistemas elétricos automotivos de forma prática e visual.

## 📋 Sobre o Projeto

Este projeto foi desenvolvido para ensinar de forma interativa como funcionam os sistemas elétricos de um veículo. Através de uma interface visual intuitiva, os usuários podem conectar e desconectar componentes elétricos do carro e observar os efeitos em tempo real.

## ✨ Funcionalidades

### 🎮 Interatividade Total
- **Capô Interativo**: Clique para abrir/fechar o capô do carro
- **Componentes Clicáveis**: Conecte e desconecte peças com um simples clique
- **Feedback Visual**: Verde para conectado, vermelho piscante para desconectado
- **Alertas Educacionais**: Cada ação gera um alerta explicativo

### 🔧 Componentes Disponíveis
- **Motor**: Componente principal do veículo
- **Bateria 12V**: Fonte de energia do sistema elétrico
- **Alternador**: Carrega a bateria quando o motor está ligado
- **Caixa de Fusíveis**: Proteção contra sobrecarga
- **Faróis**: Iluminação frontal (esquerdo e direito)

### ⚡ Simulações Realistas
- **Desconectar Bateria**: "TODO o sistema elétrico parou!"
- **Remover Fusíveis**: "PERIGO! Pode causar incêndio!"
- **Desconectar Alternador**: "Bateria vai descarregar!"
- **Desconectar Motor**: "Carro não vai ligar!"
- **Desconectar Faróis**: "Perigoso dirigir assim!"

### 🎛️ Controles
- Ligar/Desligar Ignição
- Ligar/Desligar Faróis
- Teste Completo do Sistema
- Reconectar Todos os Componentes
- Salvar/Carregar Estado do Carro

## 🎨 Design

O projeto utiliza uma paleta de cores moderna e profissional:
- **Vermelho Principal**: #b50000
- **Cinza Escuro**: #2a2a2a, #3a3a3a
- **Branco**: #ffffff
- **Texto**: Preto para máxima legibilidade

## 🚀 Como Usar

### Pré-requisitos
- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- Extensão Live Server (opcional, para desenvolvimento)

### Instalação

1. Clone ou baixe este repositório
2. Abra o arquivo `simulador-eletrico-carro.html` no seu navegador

**OU**

Se você tem o Live Server instalado:
1. Clique com o botão direito no arquivo `simulador-eletrico-carro.html`
2. Selecione "Open with Live Server"

### Instruções de Uso

1. **Abrir o Capô**: Clique no capô vermelho do carro
2. **Interagir com Componentes**: Clique nas peças para conectar/desconectar
3. **Observar Efeitos**: Leia os alertas que aparecem
4. **Testar Sistema**: Use o botão "Testar Sistema" para verificar o estado
5. **Experimentar**: Tente diferentes combinações de desconexões

### 💡 Experimentos Sugeridos

- Desconecte a bateria e tente ligar os faróis
- Remova os fusíveis e observe o alerta de perigo
- Desconecte o alternador e ligue a ignição
- Desconecte apenas um farol e observe a diferença
- Desconecte o motor e tente ligar o carro

## 📁 Estrutura do Projeto

```
.
├── simulador-eletrico-carro.html  # Simulador principal (interativo)
├── simbora.html                   # Simulador de componentes eletrônicos
├── simulador-carro.html           # Simulador de performance do carro
├── styles.css                     # Estilos auxiliares
└── README.md                      # Este arquivo
```

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura da aplicação
- **CSS3**: Estilização e animações
- **JavaScript**: Lógica e interatividade
- **Sem dependências externas**: Funciona offline!

## 🎓 Objetivos Educacionais

Este simulador foi criado para:
- Ensinar sobre sistemas elétricos automotivos
- Demonstrar a importância de cada componente
- Mostrar as consequências de falhas elétricas
- Proporcionar aprendizado prático e seguro
- Desenvolver compreensão sobre circuitos elétricos

## 🔒 Segurança

Este é um simulador educacional. Todas as situações perigosas (curto-circuito, remoção de fusíveis, etc.) são simuladas de forma segura. **NUNCA** tente replicar essas ações em um veículo real sem conhecimento técnico adequado.

## 📊 Status do Sistema

O simulador monitora em tempo real:
- Tensão do sistema (0V, 12V ou 14.4V)
- Componentes ativos
- Problemas detectados
- Estado da ignição
- Estado dos faróis

## 🎯 Recursos Futuros

Possíveis melhorias para versões futuras:
- Mais componentes (buzina, limpador, ar-condicionado)
- Sistema de fiação visual
- Medidor de corrente elétrica
- Simulação de consumo de bateria
- Modo tutorial guiado
- Desafios e missões

## 👨‍💻 Desenvolvimento

Desenvolvido com foco em:
- Interface intuitiva
- Feedback imediato
- Aprendizado prático
- Código limpo e documentado
- Responsividade

## 📝 Licença

Este projeto é de código aberto e pode ser usado para fins educacionais.

## 🤝 Contribuições

Sugestões e melhorias são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir novas funcionalidades
- Melhorar a documentação
- Adicionar novos componentes

## 📧 Contato

Para dúvidas ou sugestões sobre o projeto, abra uma issue no repositório.

---

**Desenvolvido com ❤️ para educação automotiva**

🚗 Aprenda, Experimente, Entenda! 🔧
