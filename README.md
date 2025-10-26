# VigIA - Dashboard de Monitoramento Inteligente

Dashboard desenvolvido para o Hackathon da Santa Casa, demonstrando um sistema de monitoramento inteligente de pacientes crônicos usando Inteligência Artificial.

## 🎯 Objetivo

Demonstrar o conceito de uma plataforma que utiliza IA via WhatsApp para monitorar pacientes com insuficiência cardíaca, detectando sinais de descompensação precocemente e permitindo intervenções preventivas.

## ⚠️ Disclaimer

Este projeto é uma **demonstração de conceito (MVP)** desenvolvida para o hackathon. Todos os dados são mockados e servem apenas para visualizar e tangibilizar a proposta de solução.

### Importante:
- ✅ Todos os dados são fictícios (mockados)
- ✅ Casos de uso não foram estabelecidos
- ✅ Interface e fluxos são protótipos
- ✅ Objetivo: demonstrar o conceito no menor produto visual possível

## 🚀 Tecnologias

- **Next.js 14** - Framework React
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling utilitário
- **Recharts** - Gráficos e visualizações
- **Lucide React** - Ícones

## 📦 Instalação

```bash
# Clone o repositório
git clone https://github.com/seusuario/vigia-dashboard.git

# Entre no diretório
cd vigia-dashboard

# Instale as dependências
npm install

# Execute o projeto
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

## 📄 Páginas

- **/** - Dashboard principal com fila de prioridades
- **/analytics** - Analytics executivo para gestores
- **/sobre** - Informações sobre o projeto
- **/paciente/[id]** - Detalhes do paciente

## 🏗️ Estrutura

```
hackaSanta/
├── app/
│   ├── analytics/     # Analytics executivo
│   ├── sobre/         # Página sobre
│   ├── paciente/[id]/  # Detalhes do paciente
│   └── page.tsx       # Dashboard principal
├── components/        # Componentes reutilizáveis
├── lib/
│   └── mockData.ts    # Dados mockados
└── public/            # Assets estáticos
```

## 🎨 Features

- ✅ Dashboard com fila de prioridades
- ✅ Gráficos de peso e sintomas
- ✅ Analytics executivo com ROI
- ✅ Sistema de notificações (mockado)
- ✅ Busca e filtros
- ✅ Tema escuro moderno
- ✅ Responsivo (mobile-first)

## 🚀 Deploy

O projeto está configurado para deploy na Vercel:

```bash
npm run build
```

## 👥 Equipe Hackathon

Equipe de desenvolvimento do Hackathon da Santa Casa.

## 📝 Licença

Este projeto foi desenvolvido exclusivamente para fins de demonstração no hackathon da Santa Casa.
