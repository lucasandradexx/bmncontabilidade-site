import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  BotaoCompra,
  CARTAO,
  CHAMADA,
  CaixaOutraOpcao,
  CartaoOferta,
  HeroEbook,
  ItemIncluso,
  ListaCheck,
  ListaX,
  NotasCompra,
  PaginaEbook,
  PrecoOferta,
  Secao,
  SecaoCalculadora,
  SecaoDores,
  SecaoFaq,
  SecaoFatos,
  SecaoGarantia,
  SecaoPorDentro,
  TEXTO_LEAD,
  TITULO_H2,
  TITULO_H3,
} from "@/components/ebooks/blocosEbook";
import {
  CAPA_COLECAO,
  CHECKOUT_COLECAO,
  EBOOKS,
  FAQ_COLECAO,
  PRECO_COLECAO,
  PRECO_SEPARADO,
  PRECO_VOLUME,
  diasParaCbs,
} from "@/lib/ebooks";

const DESCRICAO =
  "4 e-books práticos + 4 planilhas Excel sobre empreendedorismo, fluxo de caixa, contabilidade e Reforma Tributária. Linguagem simples, atualizado em outubro de 2026.";

export const metadata: Metadata = {
  title: { absolute: "Coleção Gestão Descomplicada" },
  description: DESCRICAO,
  openGraph: {
    title: "Coleção Gestão Descomplicada",
    description: DESCRICAO,
    images: [CAPA_COLECAO],
    type: "website",
  },
};

const DORES = [
  "Vendo bem, mas o dinheiro some antes do fim do mês.",
  "Não sei se o meu preço cobre impostos, taxas e o meu salário.",
  "Recebo o balancete do contador e não entendo nada.",
  "Ouço falar de CBS, IBS e split payment e não sei o que muda para mim.",
];

const DIFERENCIAIS = [
  {
    titulo: "Conhecimento validado",
    texto: "Dados oficiais e leis citados com fonte: Serasa, Banco Central, Sebrae e a legislação da reforma.",
    icone: (
      <>
        <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z" />
        <path d="M8.5 12l2.5 2.5 4.5-5" />
      </>
    ),
  },
  {
    titulo: "Linguagem simples",
    texto: "Explicações sem “contabilês”, com exemplos de pequenos negócios brasileiros e glossário.",
    icone: (
      <>
        <path d="M4 5h16v11H8l-4 4V5z" />
        <path d="M8 9h8M8 12.5h5" />
      </>
    ),
  },
  {
    titulo: "Prático de acessar",
    texto: "PDFs leves para ler no celular e sumário clicável. Acesso imediato após a compra.",
    icone: (
      <>
        <rect x="7" y="2.5" width="10" height="19" rx="2" />
        <path d="M11 18.5h2" />
      </>
    ),
  },
  {
    titulo: "Feito para aplicar",
    texto: "4 planilhas Excel prontas, dinâmicas de 5 a 30 minutos e testes com gabarito comentado.",
    icone: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
        <path d="M3.5 9h17M3.5 14.5h17M9.5 3.5v17" />
      </>
    ),
  },
];

const PARA_QUEM = [
  "Tem um pequeno negócio ou é MEI e quer controlar melhor o dinheiro",
  "Quer precificar com segurança e saber quanto precisa vender",
  "Precisa entender o que muda com a Reforma Tributária em 2027",
  "Estuda Administração, Economia ou Contabilidade e quer exemplos práticos",
];

const NAO_E_PARA = [
  "Procura uma consultoria individual para o seu caso",
  "Quer fórmulas de enriquecimento rápido",
  "Não pretende aplicar nada do que ler",
];

// Posição de cada capa no leque do topo da página.
const LEQUE = [
  "left-0 top-[24%] z-10 -rotate-[9deg]",
  "left-[21%] top-[18%] z-20 -rotate-3",
  "left-[43%] top-[18%] z-30 rotate-3",
  "left-[64%] top-[24%] z-40 rotate-[9deg]",
];

function LequeDeCapas() {
  return (
    <div className="relative aspect-[1281/900] w-full min-[901px]:-ml-[6%] min-[901px]:w-[112%]">
      {EBOOKS.map((ebook, i) => (
        <Image
          key={ebook.slug}
          src={ebook.capa}
          alt={`Capa do Volume ${ebook.volume}: ${ebook.titulo}`}
          width={1131}
          height={1600}
          preload
          sizes="(max-width: 900px) 40vw, 220px"
          className={`absolute h-auto w-[36%] rounded shadow-[0_24px_36px_-12px_rgba(0,0,0,.55)] ring-1 ring-white/15 ${LEQUE[i]}`}
        />
      ))}
      <div
        aria-hidden="true"
        className="absolute right-0 top-0 z-50 grid size-[118px] rotate-[8deg] place-content-center rounded-full bg-ebook-ambar text-center font-ebook-titulo text-[.78rem] font-bold leading-[1.1] text-ebook-marinho shadow-[0_0_0_6px_rgba(255,181,71,.25)] max-[560px]:size-24 max-[560px]:text-[.64rem]"
      >
        <span>INCLUI</span>
        <b className="block text-[1rem] max-[560px]:text-[.8rem]">4 PLANILHAS</b>
        <span>EXCEL</span>
      </div>
    </div>
  );
}

export default async function EbooksPage() {
  const dias = await diasParaCbs();
  const paginasInternas = EBOOKS.map((ebook) => ({
    ...ebook.dentro[0],
    prefixo: `Vol. ${ebook.volume}`,
  }));

  return (
    <PaginaEbook
      checkout={CHECKOUT_COLECAO}
      preco={PRECO_COLECAO}
      resumo="Coleção completa · 4 e-books + planilhas"
    >
      <HeroEbook
        chamada="4 e-books + 4 planilhas Excel"
        titulo={
          <>
            Organize o caixa, cobre o preço certo e chegue{" "}
            <em className="not-italic text-ebook-ambar">preparado à Reforma Tributária</em>.
          </>
        }
        lead="Empreendedorismo, fluxo de caixa, contabilidade e Reforma Tributária em linguagem simples, com exemplos reais e planilhas prontas para usar no seu negócio hoje."
        beneficios={[
          "Calcule o preço que realmente dá lucro",
          "Enxergue o caixa dos próximos 12 meses",
          "Entenda DRE, balanço e o que muda em 2027",
        ]}
        precoAntigo={PRECO_SEPARADO}
        preco={PRECO_COLECAO}
        condicao="ou em até 12x no cartão"
        checkout={CHECKOUT_COLECAO}
        textoBotao="Quero a coleção completa"
        aviso={
          <a href="#volumes" className="font-bold text-ebook-ambar underline underline-offset-4">
            Prefere só um tema? Cada volume sai por R$ {PRECO_VOLUME} →
          </a>
        }
        imagem={<LequeDeCapas />}
      />

      <SecaoFatos />

      <SecaoDores
        cor="var(--color-ebook-ambar-forte)"
        titulo="Se alguma dessas frases já passou pela sua cabeça, esta coleção foi feita para você"
        dores={DORES}
      >
        <p className="mt-8 max-w-[64ch] text-[1.15rem]">
          A maioria dos pequenos negócios não fecha por falta de esforço. Fecha por{" "}
          <b className="text-ebook-marinho">
            preço mal calculado, caixa sem controle e decisões tomadas no escuro
          </b>
          . Tudo isso se aprende, e é exatamente o que você encontra aqui.
        </p>
      </SecaoDores>

      <Secao id="volumes" className="scroll-mt-20 bg-ebook-papel">
        <div className="mx-auto flex max-w-[760px] flex-col gap-4 text-center">
          <span className={`${CHAMADA} text-ebook-ambar-forte`}>O que você recebe</span>
          <h2 className={TITULO_H2}>Quatro e-books práticos, cada um com a sua planilha</h2>
          <p className={`${TEXTO_LEAD} mx-auto`}>
            Leia na ordem ou comece pela sua maior dor. Cada volume tem dinâmicas, exemplos resolvidos e
            teste rápido com gabarito comentado.
          </p>
          <p className="mx-auto rounded-xl bg-ebook-ambar-suave px-5 py-2 font-bold text-ebook-marinho">
            Compre só o volume que precisa por R$ {PRECO_VOLUME} ou leve os 4 por R$ {PRECO_COLECAO}.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-6 max-[900px]:grid-cols-1">
          {EBOOKS.map((ebook) => (
            <article
              key={ebook.slug}
              className="grid grid-cols-[132px_1fr] gap-[22px] rounded-[14px] border border-ebook-linha bg-white p-6 max-[560px]:grid-cols-1 [&>*]:min-w-0"
            >
              <Link href={`/ebooks/${ebook.slug}`} className="self-start max-[560px]:max-w-40">
                <Image
                  src={ebook.capa}
                  alt={`Capa do Volume ${ebook.volume}: ${ebook.titulo}`}
                  width={1131}
                  height={1600}
                  sizes="160px"
                  className="h-auto w-full rounded shadow-[0_12px_24px_-10px_rgba(20,33,61,.45)]"
                />
              </Link>
              <div className="flex flex-col items-start">
                <span
                  className="font-ebook-titulo text-[.74rem] font-semibold uppercase tracking-[.1em]"
                  style={{ color: ebook.cor }}
                >
                  Volume {ebook.volume} · {ebook.paginas} páginas
                </span>
                <h3 className={`${TITULO_H3} mb-1.5 mt-1`}>
                  <Link href={`/ebooks/${ebook.slug}`} className="hover:underline">
                    {ebook.titulo}
                  </Link>
                </h3>
                <p className="mb-3 text-[.95rem] text-ebook-suave">{ebook.gancho}</p>
                <ul className="flex list-disc flex-col gap-1 pl-[18px] text-[.95rem]">
                  {ebook.capitulos.slice(0, 4).map((capitulo) => (
                    <li key={capitulo}>{capitulo}</li>
                  ))}
                  <li>e mais {ebook.capitulos.length - 4} capítulos</li>
                </ul>
                <span
                  className="mt-3.5 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[.85rem] font-bold"
                  style={{ backgroundColor: ebook.corFundo, color: ebook.cor }}
                >
                  + Planilha Excel com {ebook.abasPlanilha} abas
                </span>

                <div className="mt-auto flex w-full flex-wrap items-center gap-x-4 gap-y-2 pt-4">
                  <strong className="font-ebook-titulo text-[1.5rem] leading-none text-ebook-marinho">
                    R$ {PRECO_VOLUME}
                  </strong>
                  <BotaoCompra href={ebook.checkout} className="!px-5 !py-2.5 !text-[.95rem]">
                    Comprar este volume
                  </BotaoCompra>
                  <Link
                    href={`/ebooks/${ebook.slug}`}
                    className="text-[.92rem] font-bold text-ebook-marinho underline underline-offset-2"
                  >
                    Ver detalhes
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Secao>

      <SecaoCalculadora checkout={CHECKOUT_COLECAO} />

      <SecaoPorDentro
        cor="var(--color-ebook-ambar-forte)"
        titulo="Páginas reais dos e-books"
        lead="Exemplos com números, tabelas e explicações passo a passo. Nada de teoria solta."
        paginas={paginasInternas}
      />

      <Secao className="bg-ebook-papel">
        <h2 className={`${TITULO_H2} text-center`}>Por que esta coleção é diferente</h2>
        <div className="mt-10 grid grid-cols-4 gap-7 max-[900px]:grid-cols-2">
          {DIFERENCIAIS.map((item) => (
            <div key={item.titulo} className="flex flex-col gap-2">
              <div className="grid size-11 place-content-center rounded-xl bg-ebook-ambar-suave text-ebook-ambar-forte">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="size-6"
                >
                  {item.icone}
                </svg>
              </div>
              <h3 className={TITULO_H3}>{item.titulo}</h3>
              <p className="text-[.98rem] text-ebook-suave">{item.texto}</p>
            </div>
          ))}
        </div>
      </Secao>

      <Secao>
        <h2 className={`${TITULO_H2} text-center`}>Para quem é</h2>
        <div className="mt-9 grid grid-cols-2 gap-6 max-[900px]:grid-cols-1">
          <div className={CARTAO}>
            <h3 className={`${TITULO_H3} mb-4`}>É para você se</h3>
            <ListaCheck itens={PARA_QUEM} />
          </div>
          <div className={CARTAO}>
            <h3 className={`${TITULO_H3} mb-4`}>Não é para você se</h3>
            <ListaX itens={NAO_E_PARA} />
          </div>
        </div>
      </Secao>

      <Secao id="oferta" className="bg-ebook-marinho text-white">
        <div className="mx-auto flex max-w-[720px] flex-col gap-4 text-center">
          <span className={`${CHAMADA} text-ebook-ambar`}>Oferta da coleção completa</span>
          <h2 className={TITULO_H2}>Leve os 4 volumes e as 4 planilhas por menos do que três avulsos</h2>
        </div>

        <CartaoOferta
          faixa="Coleção Gestão Descomplicada"
          corFaixa="#FFB547"
          corTextoFaixa="#14213D"
          checkout={CHECKOUT_COLECAO}
          textoBotao="Quero a coleção completa"
          itens={
            <>
              {EBOOKS.map((ebook) => (
                <ItemIncluso key={ebook.slug} valor={`R$ ${PRECO_VOLUME}`}>
                  Vol. {ebook.volume} · {ebook.titulo} + planilha
                </ItemIncluso>
              ))}
              <ItemIncluso valor="incluso">Dinâmicas, testes rápidos e gabarito comentado</ItemIncluso>
              <ItemIncluso valor="incluso">Acesso imediato na área de membros</ItemIncluso>
            </>
          }
          total={
            <>
              <span className="text-ebook-suave">
                Comprando separado: <s className="font-bold">R$ {PRECO_SEPARADO}</s>
              </span>
              <PrecoOferta valor={PRECO_COLECAO} />
              <span className="text-ebook-suave">à vista no Pix ou em até 12x no cartão</span>
              <span className="inline-block rounded-full bg-[#E7F6EC] px-3.5 py-1 text-[.9rem] font-bold text-ebook-positivo">
                Você economiza R$ {PRECO_SEPARADO - PRECO_COLECAO}
              </span>
            </>
          }
          extra={
            <div className="rounded-xl bg-ebook-ambar-suave px-4 py-3.5 text-[.92rem]">
              <b>Dica:</b> na finalização da compra você pode incluir as{" "}
              <b>Atualizações da Reforma 2027</b> por R$ 19,90, com a versão revisada do Volume 4 assim
              que a alíquota da CBS for definida.
            </div>
          }
        />

        <CaixaOutraOpcao href="#volumes" rotulo="Escolher um volume ↑">
          <b>Precisa de um tema só?</b> Cada volume sai por R$ {PRECO_VOLUME}, com a sua planilha.
        </CaixaOutraOpcao>
      </Secao>

      <SecaoGarantia />

      <SecaoFaq itens={FAQ_COLECAO} />

      <Secao className="bg-ebook-marinho text-center text-white">
        <div className="flex flex-col items-center gap-5">
          <h2 className={TITULO_H2}>
            {dias >= 1 ? (
              <>
                {dias === 1 ? "Falta" : "Faltam"}{" "}
                <span className="text-ebook-ambar">{dias === 1 ? "1 dia" : `${dias} dias`}</span> para a
                CBS entrar em vigor
              </>
            ) : (
              <>
                A CBS substituiu o PIS e a Cofins
                {dias === 0 && <span className="text-ebook-ambar"> HOJE</span>}
              </>
            )}
          </h2>
          <p className="mx-auto max-w-[62ch] text-[1.15rem] text-ebook-claro">
            Comece hoje: organize o caixa, revise os preços e entenda o que muda
            {dias >= 1 ? " antes de janeiro" : ""}.
          </p>
          <BotaoCompra href={CHECKOUT_COLECAO}>Quero a coleção por R$ {PRECO_COLECAO}</BotaoCompra>
          <NotasCompra className="justify-center" />

          <div className="mt-12 w-full border-t border-ebook-marinho-linha pt-8">
            <p className="mb-[18px] text-ebook-apagado">
              Prefere começar por um tema? Cada volume avulso sai por R$ {PRECO_VOLUME}.
            </p>
            <div className="mx-auto grid max-w-[720px] grid-cols-4 gap-4 max-[560px]:grid-cols-2">
              {EBOOKS.map((ebook) => (
                <Link
                  key={ebook.slug}
                  href={`/ebooks/${ebook.slug}`}
                  className="group flex flex-col gap-2 text-[.85rem] text-ebook-claro focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ebook-ambar"
                >
                  <Image
                    src={ebook.capa}
                    alt=""
                    width={1131}
                    height={1600}
                    sizes="170px"
                    className="h-auto w-full rounded transition-transform duration-150 group-hover:-translate-y-[3px] motion-reduce:transition-none"
                  />
                  <span>
                    Vol. {ebook.volume} · {ebook.titulo}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Secao>
    </PaginaEbook>
  );
}
