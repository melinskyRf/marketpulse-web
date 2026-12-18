# MarketPulse Web

Portal de mercados com página de apresentação, entrada e painel financeiro.

## Como explorar

Abra `/dashboard` a partir da apresentação e navegue entre `/stocks`, `/currencies` e `/portfolio`. Use `/performance` para comparar os gráficos.

## Desenvolvimento local

O projeto usa React, TypeScript e Vite. Use Node.js 22.13+ e npm. Na raiz do repositório, execute

```sh
npm ci --legacy-peer-deps
```

Inicie com `npm run dev` e abra o endereço indicado pelo terminal.

## Onde alterar

- [Estrutura da aplicação](src/App.tsx)
- [`src/pages/Landing.tsx`](src/pages/Landing.tsx)
- [Dependências e comandos](package.json)

Esta edição inclui a página de apresentação e acesso separado ao painel. Os valores de exemplo servem para testar a interface.

## Validação e publicação

Use `npm run lint` para verificar o código. Gere a versão de produção com `npm run build`. Publique o conteúdo de `dist/`. Configure o servidor para devolver `index.html` ao abrir uma rota do aplicativo diretamente.
