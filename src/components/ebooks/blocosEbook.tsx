import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import CalculadoraPreco from "@/components/ebooks/calculadoraPreco";
import { FATOS, diasParaCbs, type PaginaInterna } from "@/lib/ebooks";

const MOLDE =
  "mx-auto max-w-[1120px] pl-[max(16px,env(safe-area-inset-left,0px))] pr-[max(16px,env(safe-area-inset-right,0px))]";

const TITULO_BASE = "font-ebook-titulo leading-[1.15] tracking-[-.01em] text-balance";

export const TITULO_H2 = `${TITULO_BASE} text-[clamp(1.6rem,3.2vw,2.35rem)] font-bold`;
export const TITULO_H3 = `${TITULO_BASE} text-[1.15rem] font-semibold`;
export const CHAMADA = "font-ebook-titulo text-[.8rem] font-semibold uppercase tracking-[.12em]";
export const TEXTO_LEAD = "max-w-[62ch] text-[1.15rem] text-ebook-suave";
export const CARTAO = "rounded-[14px] border border-ebook-linha p-[26px]";

const BOTAO =
  "inline-flex items-center justify-center gap-2.5 rounded-full bg-ebook-ambar text-center font-ebook-titulo font-bold text-ebook-marinho shadow-[0_10px_24px_-8px_rgba(242,154,31,.65),inset_0_-3px_0_rgba(0,0,0,.12)] transition duration-150 hover:-translate-y-0.5 hover:bg-[#FFC266] hover:shadow-[0_14px_28px_-8px_rgba(242,154,31,.75),inset_0_-3px_0_rgba(0,0,0,.12)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ebook-tinta motion-reduce:transition-none";

// ── Ícones ──

function IconeCheck({ corDoTraco = "#fff", className }: { corDoTraco?: string; className: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={`mt-[3px] size-[22px] flex-none ${className}`}>
      <circle cx="10" cy="10" r="10" fill="currentColor" />
      <path
        d="M5.6 10.3l3 3 5.8-6.4"
        fill="none"
        stroke={corDoTraco}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconeX() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="mt-[3px] size-[22px] flex-none text-ebook-negativo">
      <circle cx="10" cy="10" r="10" fill="currentColor" />
      <path d="M6.5 6.5l7 7M13.5 6.5l-7 7" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function IconeSeta() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5 flex-none"
    >
      <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  );
}

// ── Peças pequenas ──

export function Secao({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`py-[72px] max-[560px]:py-[52px] ${className}`}>
      <div className={MOLDE}>{children}</div>
    </section>
  );
}

export function BotaoCompra({
  href,
  className = "",
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={`${BOTAO} px-[34px] py-[18px] text-[1.08rem] max-[560px]:w-full ${className}`}
    >
      {children}
      <IconeSeta />
    </a>
  );
}

export function NotasCompra({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-x-4 gap-y-1.5 text-[.88rem] text-ebook-apagado ${className}`}>
      {["Acesso imediato", "Garantia de 7 dias", "Pix, cartão ou boleto"].map((nota) => (
        <span
          key={nota}
          className="inline-flex items-center gap-1.5 before:size-1.5 before:rounded-full before:bg-ebook-ambar before:content-['']"
        >
          {nota}
        </span>
      ))}
    </div>
  );
}

export function ListaCheck({ itens }: { itens: ReactNode[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {itens.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <IconeCheck className="text-ebook-positivo" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ListaX({ itens }: { itens: string[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {itens.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <IconeX />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ItemIncluso({ valor, children }: { valor: string; children: ReactNode }) {
  return (
    <li className="flex justify-between gap-4 border-b border-dashed border-ebook-linha py-[11px] tabular-nums">
      <span className="flex min-w-0 items-start gap-2.5">
        <IconeCheck className="text-ebook-positivo" />
        <span>{children}</span>
      </span>
      <span className="whitespace-nowrap text-ebook-suave">{valor}</span>
    </li>
  );
}

// ── Moldura: barra de urgência, topo, rodapé e barra de compra no celular ──

export async function PaginaEbook({
  checkout,
  preco,
  resumo,
  children,
}: {
  checkout: string;
  preco: number;
  resumo: string;
  children: ReactNode;
}) {
  const dias = await diasParaCbs();

  return (
    <>
      <div className="bg-ebook-marinho-escuro text-center text-[.92rem] text-ebook-claro">
        <div className={`${MOLDE} py-2.5`}>
          {dias >= 1 ? (
            <>
              A CBS substitui o PIS e a Cofins em 1º de janeiro de 2027 ·{" "}
              {dias === 1 ? "falta" : "faltam"}{" "}
              <b className="text-ebook-ambar tabular-nums">{dias === 1 ? "1 dia" : `${dias} dias`}</b>
            </>
          ) : dias === 0 ? (
            <>
              A CBS substituiu o PIS e a Cofins <b className="text-ebook-ambar">HOJE</b>
            </>
          ) : (
            "A CBS substituiu o PIS e a Cofins em 1º de janeiro de 2027"
          )}
        </div>
      </div>

      <header className="bg-ebook-marinho text-ebook-claro">
        <div className={`${MOLDE} flex items-center justify-between gap-3 py-4`}>
          <span className="font-ebook-titulo text-[.78rem] uppercase tracking-[.12em] text-ebook-apagado">
            Coleção Gestão Descomplicada
          </span>
          <span
            aria-label="Marca YS"
            className="rounded-md border border-ebook-marinho-linha px-2 py-0.5 font-ebook-titulo text-[.78rem] font-semibold text-ebook-apagado"
          >
            YS
          </span>
        </div>
      </header>

      <main>{children}</main>

      <footer className="bg-ebook-marinho-escuro text-[.82rem] text-ebook-apagado">
        <div className={`${MOLDE} flex flex-col gap-2 pb-24 pt-7`}>
          <span>
            <b>YS</b> · Coleção Gestão Descomplicada · © 2026
          </span>
          <span>Pagamento processado com segurança pela Hotmart.</span>
          <span>
            Material educativo. Não substitui consultoria contábil, jurídica ou financeira
            individualizada. Conteúdo atualizado em outubro de 2026.
          </span>
        </div>
      </footer>

      <div
        role="region"
        aria-label="Comprar"
        className="fixed inset-x-0 bottom-0 z-20 hidden items-center justify-between gap-3 border-t border-ebook-marinho-linha bg-ebook-marinho-escuro pb-[calc(10px+env(safe-area-inset-bottom,0px))] pl-[max(16px,env(safe-area-inset-left,0px))] pr-[max(16px,env(safe-area-inset-right,0px))] pt-2.5 text-white max-[900px]:flex"
      >
        <div className="min-w-0 font-ebook-titulo leading-[1.2]">
          <b className="text-[1.2rem]">R$ {preco}</b>
          <small className="block text-[.75rem] text-ebook-apagado">{resumo}</small>
        </div>
        <a href={checkout} className={`${BOTAO} flex-none px-5 py-3 text-[.95rem]`}>
          Comprar agora
        </a>
      </div>
    </>
  );
}

// ── Seções ──

export function HeroEbook({
  chamada,
  titulo,
  lead,
  beneficios,
  precoAntigo,
  preco,
  condicao,
  checkout,
  textoBotao,
  aviso,
  imagem,
}: {
  chamada: string;
  titulo: ReactNode;
  lead: string;
  beneficios: string[];
  precoAntigo?: number;
  preco: number;
  condicao: string;
  checkout: string;
  textoBotao: string;
  aviso?: ReactNode;
  imagem: ReactNode;
}) {
  return (
    <section className="overflow-hidden bg-ebook-marinho pb-[72px] pt-10 text-white max-[900px]:pt-7">
      <div className={`${MOLDE} grid grid-cols-[1.05fr_.95fr] items-center gap-10 max-[900px]:grid-cols-1 [&>*]:min-w-0`}>
        <div className="flex flex-col gap-[22px]">
          <span
            className={`${CHAMADA} flex items-center gap-2.5 text-ebook-ambar before:h-[18px] before:w-1 before:rounded-sm before:bg-ebook-ambar before:content-['']`}
          >
            {chamada}
          </span>
          <h1 className={`${TITULO_BASE} text-[clamp(2rem,4.6vw,3.25rem)] font-bold`}>{titulo}</h1>
          <p className="max-w-[62ch] text-[1.15rem] text-ebook-claro">{lead}</p>

          <ul className="flex flex-col gap-2.5">
            {beneficios.map((beneficio) => (
              <li key={beneficio} className="flex items-start gap-3 font-bold text-white">
                <IconeCheck corDoTraco="#14213D" className="text-ebook-ambar" />
                <span>{beneficio}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-baseline gap-3 font-ebook-titulo">
            {precoAntigo && <s className="text-[1.05rem] text-ebook-apagado">R$ {precoAntigo}</s>}
            <strong className="text-[2rem] text-white">R$ {preco}</strong>
            <small className="text-[.95rem] text-ebook-apagado">{condicao}</small>
          </div>

          <div>
            <BotaoCompra href={checkout}>{textoBotao}</BotaoCompra>
          </div>
          {aviso}
          <NotasCompra />
        </div>

        <div className="relative max-[900px]:order-first max-[900px]:mx-auto max-[900px]:w-full max-[900px]:max-w-[520px]">
          {imagem}
        </div>
      </div>
    </section>
  );
}

export function SecaoFatos() {
  return (
    <section aria-label="Números do momento" className="bg-ebook-papel py-9">
      <div className={`${MOLDE} grid grid-cols-4 gap-6 max-[900px]:grid-cols-2`}>
        {FATOS.map((fato) => (
          <div key={fato.valor} className="flex min-w-0 flex-col gap-1">
            <b className="font-ebook-titulo text-[1.7rem] leading-[1.1] text-ebook-marinho tabular-nums">
              {fato.valor}
            </b>
            <span className="text-[.95rem] text-ebook-tinta">{fato.texto}</span>
            <small className="text-[.75rem] text-ebook-suave">{fato.fonte}</small>
          </div>
        ))}
      </div>
    </section>
  );
}

export function SecaoDores({
  cor,
  titulo,
  dores,
  children,
}: {
  cor: string;
  titulo: string;
  dores: string[];
  children?: ReactNode;
}) {
  return (
    <Secao>
      <div className="flex flex-col gap-4">
        <span className={CHAMADA} style={{ color: cor }}>
          Isso soa familiar?
        </span>
        <h2 className={TITULO_H2}>{titulo}</h2>
      </div>

      <div className="mt-9 grid grid-cols-2 gap-4 max-[900px]:grid-cols-1">
        {dores.map((dor) => (
          <div
            key={dor}
            className="relative rounded-[14px] bg-ebook-papel py-[22px] pl-14 pr-6 text-[1.08rem] font-bold text-ebook-marinho before:absolute before:left-[18px] before:top-1.5 before:font-ebook-titulo before:text-[3rem] before:leading-none before:text-ebook-ambar-forte before:content-['“']"
          >
            {dor}
          </div>
        ))}
      </div>

      {children}
    </Secao>
  );
}

export function SecaoCalculadora({ checkout }: { checkout: string }) {
  return (
    <Secao id="calculadora" className="bg-ebook-marinho text-white">
      <div className="mx-auto flex max-w-[760px] flex-col gap-4 text-center">
        <span className={`${CHAMADA} text-ebook-ambar`}>Teste agora, de graça</span>
        <h2 className={TITULO_H2}>Quanto o seu produto deveria custar?</h2>
        <p className="mx-auto max-w-[62ch] text-[1.15rem] text-ebook-claro">
          Esta é a mesma conta da planilha de precificação do Volume 1. Troque os números pelos do seu
          negócio.
        </p>
      </div>

      <CalculadoraPreco />

      <div className="mt-9 flex flex-col items-center gap-3">
        <BotaoCompra href={checkout}>Quero a planilha completa</BotaoCompra>
      </div>
    </Secao>
  );
}

export function SecaoPorDentro({
  cor,
  titulo,
  lead,
  paginas,
  duasColunas = false,
}: {
  cor: string;
  titulo: string;
  lead?: string;
  paginas: (PaginaInterna & { prefixo?: string })[];
  duasColunas?: boolean;
}) {
  const comImagem = paginas.filter((pagina) => pagina.imagem);
  if (comImagem.length === 0) return null;

  return (
    <Secao>
      <div className="mx-auto flex max-w-[760px] flex-col gap-4 text-center">
        <span className={CHAMADA} style={{ color: cor }}>
          Veja por dentro
        </span>
        <h2 className={TITULO_H2}>{titulo}</h2>
        {lead && <p className={`${TEXTO_LEAD} mx-auto`}>{lead}</p>}
      </div>

      <div
        className={`mt-10 grid gap-5 ${
          duasColunas
            ? "grid-cols-[repeat(2,minmax(0,360px))] justify-center max-[560px]:grid-cols-1"
            : "grid-cols-4 max-[900px]:grid-cols-2"
        }`}
      >
        {comImagem.map((pagina) => (
          <figure key={pagina.legenda} className="flex flex-col gap-2.5">
            <Image
              src={pagina.imagem as string}
              alt={`Página interna: ${pagina.legenda}`}
              width={640}
              height={905}
              sizes="(max-width: 900px) 50vw, 360px"
              className="h-auto w-full rounded-lg border border-ebook-linha shadow-[0_18px_36px_-18px_rgba(20,33,61,.45)]"
            />
            <figcaption className="text-[.88rem] text-ebook-suave">
              {pagina.prefixo && <b>{pagina.prefixo} · </b>}
              {pagina.legenda}
            </figcaption>
          </figure>
        ))}
      </div>
    </Secao>
  );
}

export function CartaoOferta({
  faixa,
  corFaixa,
  corTextoFaixa,
  checkout,
  textoBotao,
  itens,
  total,
  extra,
}: {
  faixa: string;
  corFaixa: string;
  corTextoFaixa: string;
  checkout: string;
  textoBotao: string;
  itens: ReactNode;
  total: ReactNode;
  extra?: ReactNode;
}) {
  return (
    <div className="mx-auto mt-9 max-w-[760px] overflow-hidden rounded-[20px] bg-white text-ebook-tinta shadow-[0_30px_60px_-24px_rgba(0,0,0,.55)]">
      <div
        className="p-3 text-center font-ebook-titulo text-[.85rem] font-bold uppercase tracking-[.06em]"
        style={{ backgroundColor: corFaixa, color: corTextoFaixa }}
      >
        {faixa}
      </div>
      <div className="flex flex-col gap-[22px] p-8 max-[560px]:px-[18px] max-[560px]:py-6">
        <ul className="flex flex-col">{itens}</ul>
        <div className="flex flex-col items-center gap-1 text-center">{total}</div>
        <BotaoCompra href={checkout} className="w-full !text-[1.15rem]">
          {textoBotao}
        </BotaoCompra>
        <p className="text-center text-[.85rem] text-ebook-suave">
          Pix, cartão de crédito ou boleto · Garantia de 7 dias · Compra segura pela Hotmart
        </p>
        {extra}
      </div>
    </div>
  );
}

// Caixa abaixo da oferta com a outra forma de comprar (coleção ou volume avulso).
export function CaixaOutraOpcao({
  href,
  rotulo,
  children,
}: {
  href: string;
  rotulo: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto mt-6 grid max-w-[760px] grid-cols-[1fr_auto] items-center gap-4 rounded-2xl border-2 border-dashed border-ebook-ambar-forte bg-ebook-ambar-suave px-6 py-[22px] text-ebook-marinho max-[560px]:grid-cols-1 [&>*]:min-w-0">
      <div>{children}</div>
      <Link href={href} className="font-ebook-titulo font-bold underline">
        {rotulo}
      </Link>
    </div>
  );
}

export function PrecoOferta({ valor }: { valor: number }) {
  return (
    <div className="font-ebook-titulo text-[3.4rem] font-bold leading-none text-ebook-marinho tabular-nums max-[560px]:text-[2.8rem]">
      <sup className="static mr-1 align-super text-[1.2rem]">R$</sup>
      {valor}
    </div>
  );
}

export function SecaoGarantia() {
  return (
    <Secao>
      <div className="mx-auto grid max-w-[860px] grid-cols-[160px_1fr] items-center gap-8 max-[560px]:grid-cols-1 max-[560px]:justify-items-center max-[560px]:text-center">
        <svg
          viewBox="0 0 160 160"
          role="img"
          aria-label="Garantia de 7 dias"
          className="size-40 font-ebook-titulo font-bold max-[560px]:size-[130px]"
        >
          <circle cx="80" cy="80" r="76" fill="#FFB547" />
          <circle cx="80" cy="80" r="64" fill="none" stroke="#14213D" strokeWidth="2" strokeDasharray="3 5" />
          <text x="80" y="62" textAnchor="middle" fontSize="13" fill="#14213D">
            GARANTIA
          </text>
          <text x="80" y="104" textAnchor="middle" fontSize="44" fill="#14213D">
            7
          </text>
          <text x="80" y="124" textAnchor="middle" fontSize="13" fill="#14213D">
            DIAS
          </text>
        </svg>
        <div className="flex flex-col gap-4">
          <h2 className={TITULO_H2}>Risco zero para você</h2>
          <p className={TEXTO_LEAD}>
            Acesse tudo, leia, use as planilhas. Se em até 7 dias você achar que o material não é para
            você, peça o reembolso pela própria plataforma e recebe 100% do valor de volta. Sem
            perguntas.
          </p>
        </div>
      </div>
    </Secao>
  );
}

export function SecaoFaq({ itens }: { itens: { pergunta: string; resposta: string }[] }) {
  return (
    <Secao className="bg-ebook-papel">
      <h2 className={`${TITULO_H2} text-center`}>Perguntas frequentes</h2>
      <div className="mx-auto mt-8 flex max-w-[780px] flex-col gap-3">
        {itens.map((item) => (
          <details key={item.pergunta} className="group rounded-xl border border-ebook-linha bg-white px-5">
            <summary className="relative cursor-pointer list-none py-[18px] pr-7 font-ebook-titulo font-semibold after:absolute after:right-0 after:top-3.5 after:text-[1.5rem] after:text-ebook-ambar-forte after:transition-transform after:content-['+'] group-open:after:rotate-45 focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ebook-ambar-forte [&::-webkit-details-marker]:hidden">
              {item.pergunta}
            </summary>
            <p className="pb-[18px] text-ebook-suave">{item.resposta}</p>
          </details>
        ))}
      </div>
    </Secao>
  );
}
