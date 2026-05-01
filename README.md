# 📰 Jornal Meraki — Guia de Uso

Bem-vindo ao Jornal Meraki, o jornal digital do Grêmio Estudantil!

---

## 📁 Estrutura da Pasta

```
jornal_meraki/
├── index.html     → Página principal (não precisa editar)
├── estilo.css     → Visual do jornal (não precisa editar)
├── app.js         → Lógica do jornal (não precisa editar)
├── noticias.js    → ✏️ AQUI VOCÊ EDITA TUDO!
└── README.md      → Este guia
```

---

## ✏️ Como Adicionar ou Editar Notícias

Abra o arquivo **`noticias.js`** em qualquer editor de texto (Bloco de Notas, VS Code, etc).

### Estrutura de uma notícia:

```js
{
  id: 7,                    // Número único (não repita!)
  destaque: false,          // true = notícia principal grande; só UMA pode ser true
  categoria: "CULTURA",     // GRÊMIO, CULTURA, ESPORTES, ESCOLA, OPINIÃO, TECNOLOGIA
  titulo: "Título aqui",
  subtitulo: "Um resumo breve da notícia",
  texto: `Texto completo da notícia aqui.
  Pode ter vários parágrafos.`,
  autor: "Nome do autor",
  data: "30 de Abril de 2026",
  imagem: "",               // URL de uma imagem (opcional)
  imagemDescricao: ""       // Descrição da imagem (opcional)
},
```

### Para adicionar uma nova notícia:
1. Abra `noticias.js`
2. Copie um bloco `{ ... }` existente
3. Cole dentro da lista `NOTICIAS`, separado por vírgula
4. Altere os textos
5. Salve o arquivo
6. Recarregue o site no navegador — pronto! ✅

---

## ⚙️ Configurações do Jornal

No início do arquivo `noticias.js`, você pode alterar:

```js
const CONFIGURACAO = {
  nomeJornal: "Meraki",
  sloganJornal: "O jornal do Grêmio Estudantil",
  escola: "Escola Estadual Exemplo",
  edicao: "Edição Nº 12 · Abril 2026",
  corPrimaria: "#1a1a2e",    // Cor de fundo do cabeçalho (hexadecimal)
  corDestaque: "#e63946",    // Cor das barras e destaques
};
```

---

## 🌐 Como abrir o site

Basta dar **dois cliques** no arquivo `index.html`!  
Ele vai abrir direto no seu navegador.

---

## 📂 Categorias disponíveis

| Categoria    | Descrição                    |
|-------------|------------------------------|
| GRÊMIO      | Notícias do grêmio estudantil |
| CULTURA     | Arte, eventos culturais       |
| ESPORTES    | Jogos e competições           |
| ESCOLA      | Notícias gerais da escola     |
| OPINIÃO     | Artigos de opinião dos alunos |
| TECNOLOGIA  | Tecnologia e ciência          |

> Você pode usar qualquer palavra como categoria — ela vai aparecer no menu automaticamente!

---

Feito com 💛 para o Grêmio Estudantil Meraki.
