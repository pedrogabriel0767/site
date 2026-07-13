# Sistema de Prestação de Contas - Srª Clotildes

Site estático moderno para controle financeiro familiar, pronto para GitHub Pages e preparado para integração com Firebase Authentication, Firestore e Storage.

## Recursos

- Login com e-mail/senha, recuperação de senha, permanência de sessão, logout e papéis de administrador/visitante.
- Dashboard responsivo com saldo, entradas, saídas, economia mensal, lançamentos e última atualização.
- Movimentações com pesquisa instantânea, filtros, ordenação, paginação e permissões por perfil.
- Upload/visualização/download/exclusão de PDFs e imagens de comprovantes.
- Gráficos Chart.js em barras, linhas, pizza e área.
- Relatórios mensal/anual/categoria/estabelecimento com exportação CSV, Excel e PDF.
- Tema claro/escuro, PWA, service worker e armazenamento local demonstrativo/offline.

## Firebase

1. Crie um projeto no Firebase.
2. Ative Authentication por e-mail/senha, Firestore e Storage.
3. Copie a configuração web para `src/firebase-config.js`.
4. Publique regras equivalentes às de `firebase.rules` e defina custom claims `role=admin` para administradores.

Enquanto a configuração estiver vazia, a aplicação funciona em modo demonstração usando `localStorage`.
