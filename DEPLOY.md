# 🚀 Guia de Deploy - VigIA Dashboard

## Passo a Passo para Deploy na Vercel

### 1. Preparação Local

```bash
# Certifique-se de estar no diretório do projeto
cd "C:\Users\Prady\OneDrive - Insper - Instituto de Ensino e Pesquisa\Documents\hackaSanta"

# Verifique se está tudo commitado
git status
```

### 2. Comandos Git para Push

```bash
# Adicione todos os arquivos
git add .

# Commit com mensagem descritiva
git commit -m "feat: VigIA dashboard MVP - hackathon santa casa"

# Faça push para o GitHub
git push origin main
```

### 3. Deploy na Vercel

#### Opção 1: Pela Interface Web (Recomendado)

1. Acesse [vercel.com](https://vercel.com)
2. Faça login com sua conta GitHub
3. Clique em **"Add New Project"**
4. Importe o repositório do GitHub
5. A Vercel detectará automaticamente Next.js
6. Clique em **"Deploy"**

#### Opção 2: Via CLI

```bash
# Instale a CLI da Vercel (se não tiver)
npm i -g vercel

# Faça login
vercel login

# Deploy
vercel

# Siga os prompts:
# - Set up and deploy? Y
# - Which scope? (selecione sua conta)
# - Link to existing project? N
# - Project name? vigia-dashboard
# - Directory? ./
# - Override settings? N
```

### 4. Configurações Recomendadas

Na Vercel Dashboard, configure:

- **Framework Preset**: Next.js (já detectado)
- **Root Directory**: `./`
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`

### 5. Domínio Personalizado (Opcional)

Na Vercel, você pode:
- Usar o domínio automático: `vigia-dashboard.vercel.app`
- Adicionar domínio personalizado nas configurações

### 6. Variáveis de Ambiente

Como não estamos usando variáveis de ambiente neste MVP, não precisa configurar nada.

### 7. Verificação

Após o deploy, acesse a URL gerada e verifique:
- ✅ Home page carrega corretamente
- ✅ Analytics funciona
- ✅ Página Sobre funciona
- ✅ Detalhes do paciente funcionam
- ✅ Imagens carregam (logo)

## 🐛 Troubleshooting

### Erro de Build na Vercel

Se der erro de TypeScript:

1. A configuração já está para ignorar erros de build
2. Verifique os logs na Vercel Dashboard
3. Se persistir, adicione ao `next.config.mjs`:

```javascript
typescript: {
  ignoreBuildErrors: true,
}
```

### Imagens não Carregam

Verifique se o `public/logo.png` existe e está committado.

### Erro de Porta

A Vercel gerencia portas automaticamente, não precisa configurar.

## 📝 Checklist Final

Antes do deploy, verifique:

- [ ] `.gitignore` está correto
- [ ] `README.md` está atualizado
- [ ] `next.config.mjs` está configurado
- [ ] Todos os arquivos foram committados
- [ ] Push foi feito para o GitHub

## 🎉 Pronto!

Após seguir estes passos, seu dashboard VigIA estará online e acessível para apresentação no hackathon!

