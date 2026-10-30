"use client";

import { useState } from "react";

const VALORES_INICIAIS = { custo: "18", volume: "400", fixos: "4000", taxas: "8", lucro: "12" };

type Valores = typeof VALORES_INICIAIS;

const CAMPOS: { id: keyof Valores; rotulo: string; modo: "decimal" | "numeric"; inteira?: boolean }[] = [
  { id: "custo", rotulo: "Custo de cada unidade (R$)", modo: "decimal" },
  { id: "volume", rotulo: "Unidades vendidas por mês", modo: "numeric" },
  { id: "fixos", rotulo: "Gastos fixos do mês, com o seu salário (R$)", modo: "decimal", inteira: true },
  { id: "taxas", rotulo: "Impostos e taxas sobre a venda (%)", modo: "decimal" },
  { id: "lucro", rotulo: "Lucro que você quer (%)", modo: "decimal" },
];

function numero(texto: string) {
  const valor = parseFloat(texto.replace(",", "."));
  return Number.isNaN(valor) ? 0 : valor;
}

function reais(valor: number) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function calcular(valores: Valores) {
  const custo = numero(valores.custo);
  const fixos = numero(valores.fixos);
  const volume = numero(valores.volume);
  const taxas = numero(valores.taxas) / 100;
  const lucro = numero(valores.lucro) / 100;

  if (volume <= 0 || taxas + lucro >= 1) return null;

  const preco = (custo + fixos / volume) / (1 - (taxas + lucro));
  const sobra = preco - custo - preco * taxas;
  const equilibrio = sobra > 0 ? Math.ceil(fixos / sobra).toLocaleString("pt-BR") : "—";
  return { preco, sobra, equilibrio };
}

export default function CalculadoraPreco() {
  const [valores, setValores] = useState(VALORES_INICIAIS);
  const resultado = calcular(valores);

  return (
    <div className="mt-9 grid grid-cols-[1.1fr_.9fr] items-stretch gap-7 max-[900px]:grid-cols-1 [&>*]:min-w-0">
      <form
        autoComplete="off"
        onSubmit={(evento) => evento.preventDefault()}
        className="grid grid-cols-2 gap-4 rounded-[14px] border border-ebook-marinho-linha bg-ebook-marinho-escuro p-6 max-[560px]:grid-cols-1"
      >
        {CAMPOS.map((campo) => (
          <div key={campo.id} className={`flex flex-col gap-1.5 ${campo.inteira ? "col-span-full" : ""}`}>
            <label htmlFor={`calc-${campo.id}`} className="text-[.85rem] text-ebook-apagado">
              {campo.rotulo}
            </label>
            <input
              id={`calc-${campo.id}`}
              inputMode={campo.modo}
              value={valores[campo.id]}
              onChange={(evento) => setValores({ ...valores, [campo.id]: evento.target.value })}
              className="w-full rounded-[10px] border border-ebook-marinho-linha bg-ebook-marinho px-3 py-2.5 font-ebook-titulo text-[1.05rem] font-semibold text-white tabular-nums focus:outline-2 focus:outline-offset-1 focus:outline-ebook-ambar"
            />
          </div>
        ))}
      </form>

      <div aria-live="polite" className="flex flex-col gap-[18px] rounded-[14px] bg-white p-[26px] text-ebook-tinta">
        <div>
          <span className="font-ebook-titulo text-[.8rem] font-semibold uppercase tracking-[.12em] text-ebook-suave">
            Preço sugerido
          </span>
          <div className="font-ebook-titulo text-[2.6rem] font-bold leading-none text-ebook-marinho tabular-nums">
            {resultado ? reais(resultado.preco) : "—"}
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 border-t border-ebook-linha pt-3 tabular-nums">
          <span>Sobra de cada venda</span>
          <b className="font-ebook-titulo">{resultado ? `${reais(resultado.sobra)} por unidade` : "—"}</b>
        </div>
        <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 border-t border-ebook-linha pt-3 tabular-nums">
          <span>Ponto de equilíbrio</span>
          <b className="font-ebook-titulo">{resultado ? `${resultado.equilibrio} unidades/mês` : "—"}</b>
        </div>

        <p className="text-[.9rem] text-ebook-suave">
          {resultado
            ? `Abaixo de ${resultado.equilibrio} unidades por mês o negócio tem prejuízo. A planilha completa faz essa conta para até 15 produtos.`
            : "Confira o volume e os percentuais: a soma de despesas e lucro precisa ficar abaixo de 100%."}
        </p>
      </div>
    </div>
  );
}
