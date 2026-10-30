import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  BotaoCompra,
  CARTAO,
  CaixaOutraOpcao,
  CartaoOferta,
  HeroEbook,
  ItemIncluso,
  ListaCheck,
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
  TITULO_H2,
  TITULO_H3,
} from "@/components/ebooks/blocosEbook";
import { FAQ, PRECO_COLECAO, PRECO_VOLUME, getEbook } from "@/lib/ebooks";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ebook = getEbook(slug);
  if (!ebook) return {};

  const titulo = `${ebook.titulo} · Vol. ${ebook.volume}`;
  return {
    title: { absolute: titulo },
    description: ebook.descricao,
    openGraph: { title: titulo, description: ebook.descricao, images: [ebook.capa], type: "website" },
  };
}

export default async function EbookPage({ params }: Props) {
  const { slug } = await params;
  const ebook = getEbook(slug);
  if (!ebook) notFound();

  return (
    <PaginaEbook
      checkout={ebook.checkout}
      preco={PRECO_VOLUME}
      resumo={`Vol. ${ebook.volume} · ${ebook.titulo}`}
    >
      <HeroEbook
        chamada={`Volume ${ebook.volume} · e-book + planilha Excel`}
        titulo={
          <>
            {ebook.gancho} <em className="not-italic text-ebook-ambar">{ebook.titulo}</em>
          </>
        }
        lead={ebook.descricao}
        beneficios={ebook.beneficios}
        preco={PRECO_VOLUME}
        condicao="à vista ou parcelado no cartão"
        checkout={ebook.checkout}
        textoBotao="Quero este e-book"
        imagem={
          <Image
            src={ebook.capa}
            alt={`Capa do Volume ${ebook.volume}: ${ebook.titulo}`}
            width={1131}
            height={1600}
            preload
            sizes="(max-width: 900px) 240px, 340px"
            className="mx-auto h-auto w-full max-w-[340px] rounded-md shadow-[0_30px_60px_-20px_rgba(0,0,0,.6)] ring-1 ring-white/10 max-[900px]:max-w-[240px]"
          />
        }
      />

      <SecaoFatos />

      <SecaoDores
        cor={ebook.cor}
        titulo="Se você já pensou isso, este e-book é para você"
        dores={ebook.dores}
      />

      <Secao className="bg-ebook-papel">
        <div className="grid grid-cols-2 gap-6 max-[900px]:grid-cols-1">
          <div className={`${CARTAO} bg-white`}>
            <h3 className={`${TITULO_H3} mb-4`}>O que você vai aprender ({ebook.paginas} páginas)</h3>
            <ListaCheck
              itens={ebook.capitulos.map((capitulo, i) => (
                <>
                  <b>Capítulo {i + 1}.</b> {capitulo}
                </>
              ))}
            />
          </div>

          <div className={`${CARTAO} bg-white`}>
            <h3 className={`${TITULO_H3} mb-4`}>A planilha Excel que acompanha</h3>
            <ListaCheck
              itens={ebook.planilha.map((item) => (
                <>
                  <b>{item.nome}:</b> {item.texto}
                </>
              ))}
            />
            <p className="mt-4 text-[.95rem] text-ebook-suave">
              Células amarelas para preencher, fórmulas prontas e um exemplo já preenchido.
            </p>
          </div>
        </div>
      </Secao>

      {ebook.calculadora && <SecaoCalculadora checkout={ebook.checkout} />}

      <SecaoPorDentro
        cor={ebook.cor}
        titulo="Páginas reais do e-book"
        paginas={ebook.dentro}
        duasColunas
      />

      <Secao id="oferta" className="bg-ebook-marinho text-white">
        <h2 className={`${TITULO_H2} text-center`}>Comece hoje por R$ {PRECO_VOLUME}</h2>

        <CartaoOferta
          faixa={`Volume ${ebook.volume} · ${ebook.titulo}`}
          corFaixa={ebook.cor}
          corTextoFaixa="#fff"
          checkout={ebook.checkout}
          textoBotao="Quero este e-book"
          itens={
            <>
              <ItemIncluso valor="incluso">E-book completo em PDF ({ebook.paginas} páginas)</ItemIncluso>
              <ItemIncluso valor="incluso">Planilha Excel com {ebook.abasPlanilha} abas</ItemIncluso>
              <ItemIncluso valor="incluso">Dinâmicas, teste rápido e gabarito comentado</ItemIncluso>
            </>
          }
          total={
            <>
              <PrecoOferta valor={PRECO_VOLUME} />
              <span className="text-ebook-suave">à vista no Pix ou parcelado no cartão</span>
            </>
          }
        />

        <CaixaOutraOpcao href="/ebooks" rotulo="Ver a coleção completa →">
          <b>Quer os 4 volumes?</b> A coleção completa sai por R$ {PRECO_COLECAO}, cerca de R$ 24 por
          volume, com as 4 planilhas.
        </CaixaOutraOpcao>
      </Secao>

      <SecaoGarantia />

      <SecaoFaq itens={FAQ} />

      <Secao className="bg-ebook-marinho text-center text-white">
        <div className="flex flex-col items-center gap-5">
          <h2 className={TITULO_H2}>{ebook.gancho}</h2>
          <p className="mx-auto max-w-[62ch] text-[1.15rem] text-ebook-claro">{ebook.descricao}</p>
          <BotaoCompra href={ebook.checkout}>Quero este e-book por R$ {PRECO_VOLUME}</BotaoCompra>
          <NotasCompra className="justify-center" />
        </div>
      </Secao>
    </PaginaEbook>
  );
}
