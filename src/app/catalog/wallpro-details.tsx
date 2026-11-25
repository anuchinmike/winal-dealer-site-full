"use client";

import { useState } from "react";
import { BTN_PRIMARY, BTN_SECONDARY, PANEL, PANEL_SHADOW } from "@/app/catalog/catalog-cards";
import { openCasePhotoGallery } from "@/app/case-fancybox";
import { wallProExecutions, wallProLayers, wallProModalAssets, wallProProductModal } from "@/data/wallpro-product-modal";
import { asset } from "@/lib/asset";
import { dealerConfig } from "@/lib/dealer-config";

const allFinishes = Array.from(new Set(wallProExecutions.flatMap((item) => [...item.finishes])));
const heading = "dealer-type-h2 text-dealer-text-primary";
const field = "mt-1 block min-h-11 w-full rounded border border-dealer-text-description bg-white px-3 text-base text-dealer-text-primary";
const marker = "inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-dealer-brand-primary text-xs font-semibold text-white";
const comparisonPhotos = wallProExecutions.map((item) => ({
  src: item.image, caption: `WallPro ${item.code} · ${item.layers} · ${item.fire}`,
}));

function Cutaway() {
  const detail = wallProModalAssets.gallery[3];
  return (
    <figure className="grid items-center gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <div className="relative">
        <img src={detail} alt="Диагональный разрез WallPro у свободного торца перегородки" width={1600} height={1164} loading="lazy" className="block h-auto w-full rounded-lg" />
        {wallProLayers.map((layer, i) => (
          <span key={layer.name} aria-hidden="true" className={`${marker} absolute -translate-x-1/2 -translate-y-1/2 ring-2 ring-white`} style={{ left: `${layer.x}%`, top: `${layer.y}%` }}>
            {i + 1}
          </span>
        ))}
      </div>
      <figcaption className="flex flex-col items-start gap-5">
        <ol className="grid gap-3" aria-label="Слои перегородки на разрезе">
          {wallProLayers.map((layer, i) => (
            <li key={layer.name} className="flex items-center gap-3 text-dealer-text-primary">
              <span className={marker} aria-hidden="true">{i + 1}</span>{layer.name}
            </li>
          ))}
        </ol>
        <p className="dealer-type-mini-regular text-dealer-text-secondary">В альбоме технических решений приведены узлы примыкания к полу, потолку и стенам, а также узлы дверных проёмов.</p>
        <a className={`${BTN_SECONDARY} dealer-type-mini-semibold`} href={asset("/tech/wallpro/atr-wallpro.pdf")} download="WINAL-WallPro-ATR.pdf">Скачать АТР · PDF</a>
      </figcaption>
    </figure>
  );
}

export function WallProDetails() {
  const [code, setCode] = useState("");
  const [finish, setFinish] = useState("");
  const selected = wallProExecutions.find((item) => item.code === code);
  const finishes: readonly string[] = selected?.finishes ?? allFinishes;

  function chooseExecution(nextCode: string) {
    const next = wallProExecutions.find((item) => item.code === nextCode);
    setCode(nextCode);
    if (next && !next.finishes.some((value) => value === finish)) setFinish("");
  }

  function requestHref(kind: "sample" | "quote") {
    const sample = kind === "sample";
    const product = ["WINAL WallPro", code].filter(Boolean).join(" ");
    const subject = `${sample ? "Образец покрытия" : "Расчёт перегородки"} · ${product}`;
    const body = [
      sample ? `Прошу подобрать образец покрытия для ${product}.` : `Прошу рассчитать комплектацию ${product}.`,
      ...(selected ? [`Исполнение: ${selected.code}, ${selected.layers}, ${selected.fire}.`] : []),
      ...(finish ? [`Покрытие: ${finish}.`] : []),
      "",
      sample ? "Декор и адрес для получения: " : "Объём и требования по проекту: ",
    ].join("\r\n");
    return `mailto:${dealerConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <>
      <section aria-labelledby="wallpro-executions" className={`${PANEL} grid gap-6`} style={PANEL_SHADOW}>
        <div className="grid gap-2">
          <h2 id="wallpro-executions" className={heading}>{wallProProductModal.constructions.title}</h2>
          <p className="dealer-type-base-medium max-w-[860px] text-dealer-text-secondary">{wallProProductModal.constructions.caption}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {wallProExecutions.map((item, i) => (
            <article key={item.code} className="flex min-w-0 flex-col gap-3 rounded-lg border border-dealer-brand-decoration p-4 md:p-5">
              <button type="button" aria-label={`Увеличить разрез WallPro ${item.code}`} onClick={(e) => openCasePhotoGallery(comparisonPhotos, i, e.currentTarget)} className="w-full cursor-zoom-in">
                <img src={item.image} alt={`Разрез WallPro ${item.code}, ${item.layers}`} loading="lazy" width={662} height={750} className="h-40 w-full object-contain lg:h-52" />
              </button>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="dealer-type-h3 text-dealer-text-primary">WallPro {item.code}</h3>
                <span className="dealer-type-mini-semibold rounded bg-dealer-brand-decoration px-2 py-1 text-dealer-brand-primary">{item.fire}</span>
              </div>
              <p className="dealer-type-base-medium text-dealer-text-secondary">{item.description}</p>
              <dl className="mt-auto grid gap-3 border-t border-dealer-brand-decoration pt-3">
                <div><dt className="text-sm text-dealer-text-secondary">Толщина при относе 50 мм</dt><dd className="dealer-type-mini-semibold">{item.thickness}</dd></div>
                <div><dt className="text-sm text-dealer-text-secondary">Покрытия</dt><dd className="dealer-type-mini-semibold">{item.finishes.join(", ")}</dd></div>
              </dl>
              <a href="#wallpro-request" onClick={() => chooseExecution(item.code)} className="mt-1 w-fit text-sm font-semibold text-dealer-brand-primary underline underline-offset-4">Выбрать {item.code}</a>
            </article>
          ))}
        </div>
        <p className="dealer-type-mini-regular text-dealer-text-secondary">Для всех трёх исполнений относ выбирают в диапазоне 50–200 мм. При относе 50 мм индекс изоляции воздушного шума составляет Rw 58 дБ.</p>
      </section>
      <section aria-labelledby="wallpro-assembly" className={`${PANEL} grid gap-6`} style={PANEL_SHADOW}>
        <div className="grid gap-2">
          <h2 id="wallpro-assembly" className={heading}>{wallProProductModal.assembly.title}</h2>
          <p className="dealer-type-base-medium max-w-[860px] text-dealer-text-secondary">{wallProProductModal.assembly.caption}</p>
        </div>
        <Cutaway />
        <div id="wallpro-request" tabIndex={-1} className="grid scroll-mt-28 gap-4 border-t border-dealer-brand-decoration pt-5">
          <h3 className="dealer-type-h3 text-dealer-text-primary">Образцы и расчёт WallPro</h3>
          <div className="grid max-w-3xl gap-4 sm:grid-cols-2">
            <label className="dealer-type-mini-semibold">Исполнение
              <select id="wallpro-code" value={code} onChange={(e) => chooseExecution(e.target.value)} className={field}>
                <option value="">Нужен подбор</option>
                {wallProExecutions.map((item) => <option key={item.code} value={item.code}>{item.code} · {item.fire}</option>)}
              </select>
            </label>
            <label className="dealer-type-mini-semibold">Покрытие
              <select id="wallpro-finish" value={finish} onChange={(e) => setFinish(e.target.value)} className={`${field} scroll-mt-36`}>
                <option value="">Нужен подбор</option>
                {finishes.map((value) => <option key={value}>{value}</option>)}
              </select>
            </label>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={requestHref("quote")} className={`${BTN_PRIMARY} dealer-type-mini-semibold`}>Запросить расчёт</a>
            <a href={requestHref("sample")} className={`${BTN_SECONDARY} dealer-type-mini-semibold`}>Получить образец покрытия</a>
          </div>
          <p className="dealer-type-mini-regular text-dealer-text-secondary">Откроется письмо на {dealerConfig.email}. К расчёту можно приложить чертёж или ведомость.</p>
        </div>
      </section>
    </>
  );
}
