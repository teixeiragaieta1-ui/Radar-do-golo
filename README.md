# Radar do Golo

Backend de apoio ao site Radar do Golo.

## Endpoints atuais
- `GET /api/health`: estado do serviço e indicação se a chave do fornecedor está configurada.
- `GET /api/public/overview`: calendário guardado e estado dos dados.
- `POST /api/auth/login`: autenticação administrativa.
- `POST /api/admin/sync`: sincronização de calendário (requer sessão de administrador e API-Football).
- `GET /api/admin/sync-log`: histórico de sincronizações (requer sessão).

## Motor estatístico
O módulo `server/analysis.js` contém cálculos puros para:
- forma dos últimos 5 e 10 jogos;
- separação de jogos em casa e fora;
- golos marcados/sofridos e golos na primeira/segunda parte;
- percentagens históricas de ambas marcam, mais de 1.5/2.5 golos e mais de 0.5 na primeira parte;
- médias de cantos, cartões, remates, remates à baliza e faltas quando existem dados;
- cobertura da amostra e classificação de confiança.

Os testes automatizados estão em `server/analysis.test.js` e executam com `npm test`. Foram validados localmente: 3 testes passaram.

**Limitação importante:** o motor estatístico ainda não está ligado à recolha de histórico da API-Football nem ao painel público. Não apresentar estes cálculos como previsões reais até a recolha, normalização, integração e validação dos dados estarem concluídas.

## Estado funcional desta versão
A API sincroniza apenas jogos previstos para os próximos sete dias das ligas configuradas. Ainda faltam a recolha histórica automática, estatísticas detalhadas por equipa, apresentação de análises no site e probabilidades verificadas. Não prometer resultados nem lucros.

## Configuração
Copiar `.env.example` para `.env` em desenvolvimento e definir os segredos localmente. Nunca colocar chaves ou palavras-passe no GitHub. Em produção, usar variáveis de ambiente protegidas. Para Telegram, definir `TELEGRAM_BOT_TOKEN` e `TELEGRAM_CHAT_ID` (por defeito `@RadarDoGoloAO`) no painel seguro do alojamento. Nunca guardar o token no GitHub nem partilhá-lo no chat.

A publicação manual usa `POST /api/admin/telegram/publish` com autenticação Bearer e corpo JSON `{ "text": "mensagem" }`. Esta rota não cria, por si só, um agendamento automático.

Consultar `DEPLOY.md` antes da publicação.
