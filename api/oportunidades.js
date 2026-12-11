module.exports = async (req,res) => {
  const base = [
    { categoria: "Produtos para adicionar e vender", nome: "Camisetas gamer, anime e gospel (Nexora)", detalhe: "Custo confirmado R$ 21,40, venda R$ 71,90. Recomendado: continuar publicando." },
    { categoria: "Produtos para adicionar e vender", nome: "Air Fryer Elgin (C7)", detalhe: "Custo confirmado R$ 189,00, venda R$ 299,90, lucro estimado no Mercado Livre Premium R$ 30,47. Recomendado: manter." },
    { categoria: "Produtos para adicionar e vender", nome: "Kit utensílios de cozinha", detalhe: "Categoria forte em casa/cozinha; confirmar custo no fornecedor antes de publicar." },
    { categoria: "Produtos para adicionar e vender", nome: "Kit potes herméticos", detalhe: "Confirmar custo e margem antes de publicar." },
    { categoria: "Produtos para adicionar e vender", nome: "Organizadores para casa", detalhe: "Confirmar custo e margem antes de publicar." },
    { categoria: "Produtos para adicionar e vender", nome: "Acessórios para celular", detalhe: "Confirmar custo, margem e regras da categoria antes de publicar." },
    { categoria: "Produtos para adicionar e vender", nome: "Produtos pet", detalhe: "Confirmar custo e margem antes de publicar." },
    { categoria: "Produtos para adicionar e vender", nome: "Beleza e cuidados pessoais", detalhe: "Confirmar custo, margem e exigências sanitárias antes de publicar." },
    { categoria: "Produtos para adicionar e vender", nome: "Ventilador e mini ventilador", detalhe: "Confirmar custo e margem antes de publicar." }
  ];
  let tendencias = [];
  try {
    const r = await fetch("https://trends.google.com/trending/rss?geo=BR", { headers: { "User-Agent": "Mozilla/5.0" } });
    const xml = await r.text();
    const palavras = ["air fryer","ventilador","fone","celular","camiseta","cozinha","organizador","pote","pet","beleza","perfume","relogio","relógio","tenis","tênis","mochila","garrafa","panela","aspirador","luminaria","luminária"];
    const itens = [...xml.matchAll(/<item>[\s\S]*?<title>(.*?)<\/title>[\s\S]*?<ht:approx_traffic>(.*?)<\/ht:approx_traffic>/g)];
    tendencias = itens
      .map(m => ({ termo: m[1].trim(), buscas: m[2].trim() }))
      .filter(t => palavras.some(p => t.termo.toLowerCase().includes(p)))
      .slice(0, 10)
      .map(t => ({ categoria: "Em alta no Google", nome: t.termo, detalhe: "Cerca de " + t.buscas + " buscas no Brasil hoje (Google Trends). Confirmar custo e margem antes de publicar." }));
  } catch (e) {}

  const concorrentes = [
    { categoria: "Concorrentes", nome: "Camisetas de nicho", detalhe: "Concorrentes entre R$ 39,99 e R$ 69,90; seu preço R$ 71,90. Diferencie pela estampa original." },
    { categoria: "Concorrentes", nome: "Air Fryer", detalhe: "Modelos entre R$ 170,00 e R$ 349,90; seu anúncio R$ 299,90 com lucro estimado R$ 30,47." }
  ];
  const perdendo = [
    { categoria: "Produtos perdendo dinheiro", nome: "Camiseta Infantil Senna/Formula 1", detalhe: "Vendeu a R$ 47,90 com lucro de só R$ 1,88. Preço corrigido para R$ 62,90." },
    { categoria: "Produtos perdendo dinheiro", nome: "Regra da loja", detalhe: "Produto próprio com lucro abaixo de R$ 10 deve ter preço aumentado terminando em ,90 ou sair do ar." }
  ];
  res.setHeader("Cache-Control","no-store"); return res.status(200).json({ atualizadoEm: new Date().toISOString(), itens: [...tendencias, ...base, ...concorrentes, ...perdendo] });
};
