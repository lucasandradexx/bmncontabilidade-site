import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";
import WhatsAppButton from "@/components/landing/whatsappButton";
import CookieNotice from "@/components/landing/cookieNotice";
import { BotaoWhatsApp, CardsSocios, CtaFinal, HeroPagina, Secao } from "@/components/paginas/blocos";
import {
  CNPJ,
  ENDERECO_CURTO,
  MENSAGENS_WHATSAPP,
  RAZAO_SOCIAL,
  RESPONSAVEL_TECNICO,
  WHATSAPP_EXIBICAO,
} from "@/lib/empresa";

export const metadata: Metadata = {
  title: "Sobre a BMN Contabilidade Estratégica",
  description:
    "Escritório de contabilidade consultiva com sede em Recife-PE. Conheça os sócios, os dados da empresa e a nossa história.",
};

const MENSAGEM = MENSAGENS_WHATSAPP.socios;

export default function SobrePage() {
  return (
    <>
      <Header />
      <main>
        <HeroPagina
          tag="Sobre"
          titulo="Sobre a BMN Contabilidade Estratégica"
          subtitulo="A BMN é um escritório de contabilidade consultiva com sede em Recife-PE. Atendemos empresas de prestação de serviço de todo o Brasil, online, e presencialmente na Região Metropolitana do Recife."
        >
          <BotaoWhatsApp mensagem={MENSAGEM}>Falar com a BMN no WhatsApp</BotaoWhatsApp>
        </HeroPagina>

        <Secao
          titulo="Quem cuida da sua empresa"
          descricao="Na BMN, você fala direto com os sócios."
          fundo="cinza"
        >
          <CardsSocios />
        </Secao>

        <Secao titulo="Dados da empresa">
          <ul className="mx-auto max-w-3xl space-y-2 text-slate-700">
            <li><strong>Razão social:</strong> {RAZAO_SOCIAL}</li>
            <li><strong>CNPJ:</strong> {CNPJ}</li>
            <li>
              <strong>Responsável técnico:</strong> {RESPONSAVEL_TECNICO?.nome},{" "}
              {RESPONSAVEL_TECNICO?.crc}
            </li>
            <li><strong>Endereço:</strong> {ENDERECO_CURTO}</li>
            <li><strong>WhatsApp:</strong> {WHATSAPP_EXIBICAO}</li>
          </ul>
        </Secao>

        <Secao titulo="Nossa história" fundo="cinza">
          <div className="mx-auto max-w-3xl space-y-4 leading-relaxed text-slate-700">
            <p>
              A BMN nasceu em 2021, quando Yuri Matos e Admys Lucas perceberam que as empresas
              precisavam de mais do que guias e obrigações em dia: precisavam entender os próprios
              números para decidir melhor. Daí veio o nome: Business, Métodos e Números. Somos um
              escritório de contabilidade consultiva, com um método digital e automatizado que
              transforma as informações da empresa em números claros para o cliente decidir,
              resolver problemas e crescer.
            </p>
            <p className="font-semibold">
              A BMN é um escritório privado. Não somos órgão público e não temos vínculo com a
              Receita Federal, a PGFN, as Secretarias da Fazenda ou as Prefeituras.
            </p>
          </div>
        </Secao>

        <CtaFinal titulo="Converse com os sócios da BMN">
          <BotaoWhatsApp mensagem={MENSAGEM}>Falar com a BMN no WhatsApp</BotaoWhatsApp>
        </CtaFinal>
      </main>
      <Footer />
      <WhatsAppButton mensagem={MENSAGEM} />
      <CookieNotice />
    </>
  );
}
