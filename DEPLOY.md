# Publicação

1. Criar o serviço no Render a partir deste repositório e da branch `main`.
2. Rever o custo do plano e a necessidade de disco persistente antes de aprovar o Blueprint.
3. Configurar `ADMIN_PASSWORD` e `API_FOOTBALL_KEY` como variáveis secretas no Render. O `JWT_SECRET` deve ter pelo menos 32 caracteres aleatórios.
4. Confirmar `API_LEAGUES`, `API_SEASON` e `ALLOWED_ORIGINS`.
5. Depois do deploy, testar `/api/health` e `/api/public/overview`.
6. Definir `window.RDG_API_BASE` no frontend Wix com o URL HTTPS do serviço e voltar a publicar o frontend.

Nunca colocar chaves ou palavras-passe no GitHub nem enviá-las pelo chat.

Esta versão sincroniza apenas o calendário dos próximos sete dias. Estatísticas históricas, cantos, cartões, remates e previsões ainda precisam de implementação e validação.
