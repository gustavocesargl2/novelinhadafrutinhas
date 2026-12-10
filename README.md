# Pack Frutinhas Falantes

Site estático (HTML, CSS e JavaScript). Não precisa instalar dependências nem executar build.

## Deploy pelo GitHub e Vercel

1. Extraia o ZIP e envie os arquivos e pastas extraídos para a raiz do repositório no GitHub. Não envie o ZIP como arquivo único.
2. Na Vercel, selecione Add New > Project e importe o repositório.
3. Use Framework Preset: Other e Root Directory: ./ (raiz do repositório). O arquivo vercel.json define o diretório de saída e desativa os comandos de instalação e build.
4. Clique em Deploy.

## Teste local

Na raiz do projeto, execute `python -m http.server 8000` (ou `py -m http.server 8000` no Windows) e abra http://localhost:8000.

Não é necessário configurar variáveis de ambiente. Os checkouts e o rastreamento existentes foram preservados.
