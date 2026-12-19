# Radar do Golo

Backend de apoio ao site Radar do Golo.

## Endpoints
- `GET /api/health`: estado do serviço e indicação se a chave do fornecedor está configurada.
- `GET /api/public/overview`: calendário guardado e estado dos dados.
- `POST /api/auth/login`: autenticação administrativa.
- `POST /api/admin/sync`: sincronização de calendário (requer sessão de administrador e API-Football).
- `GET /api/admin/sync-log`: histórico de sincronizações (requer sessão).

## Estado funcional desta versão
Esta versão sincroniza apenas jogos previstos para os próximos sete dias das ligas configuradas. Ainda não calcula forma dos últimos 5/10 jogos, golos por parte, cantos, cartões, remates ou probabilidades verificadas. Não apresentar previsões até esses módulos serem implementados e validados.

## Configuração
Copiar `.env.example` para `.env` em desenvolvimento e definir os segredos localmente. Nunca colocar chaves ou palavras-passe no GitHub. Em produção, usar variáveis de ambiente protegidas.

Consultar `DEPLOY.md` antes da publicação.
