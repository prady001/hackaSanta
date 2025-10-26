# 🐙 Comandos Git para Clonar e Fazer Push

## Se você já clonou o repositório

Execute estes comandos no terminal na pasta do projeto:

```bash
# 1. Verifique se já existe um .git (se não existir, ainda não está conectado)
git status

# 2. Adicione o remote origin (substitua pela URL do seu repo)
git remote add origin https://github.com/SEU_USUARIO/SEU_REPO.git

# 3. Adicione todos os arquivos
git add .

# 4. Faça o commit
git commit -m "feat: VigIA dashboard MVP completo - hackathon santa casa"

# 5. Configure a branch main
git branch -M main

# 6. Faça o push
git push -u origin main
```

## Se você ainda NÃO clonou

Execute estes comandos (no diretório onde quer clonar):

```bash
# 1. Clone o repositório
git clone https://github.com/SEU_USUARIO/SEU_REPO.git

# 2. Entre na pasta
cd SEU_REPO

# 3. Copie todos os arquivos do projeto atual para o repo
# (copie manualmente ou use robocopy no Windows)
# Exemplo Windows:
xcopy "C:\Users\Prady\OneDrive - Insper - Instituto de Ensino e Pesquisa\Documents\hackaSanta\*" "." /E /I /Y /EXCLUDE:.gitignore

# 4. Adicione tudo
git add .

# 5. Commit
git commit -m "feat: VigIA dashboard MVP completo - hackathon santa casa"

# 6. Push
git push origin main
```

## 📋 Arquivos importantes já configurados

- ✅ `.gitignore` - Ignora node_modules, .next, etc
- ✅ `.vercelignore` - Ignora arquivos desnecessários no deploy
- ✅ `next.config.mjs` - Configurado para produção
- ✅ `README.md` - Documentação completa
- ✅ `DEPLOY.md` - Guia de deploy

## 🚀 Após o Push

1. Vá para https://vercel.com
2. Importe o repositório
3. Clique em Deploy
4. Pronto! 🎉

