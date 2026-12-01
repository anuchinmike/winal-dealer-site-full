"use client";

import { BTN_PRIMARY, BTN_SECONDARY, PANEL, PANEL_SHADOW } from "@/app/catalog/catalog-cards";
import { openCasePhotoGallery } from "@/app/case-fancybox";
import { wallProExecutions, wallProLayers, wallProModalAssets, wallProProductModal } from "@/data/wallpro-product-modal";
import { dealerConfig } from "@/lib/dealer-config";

const heading = "dealer-type-h2 text-dealer-text-primary";
const marker = "inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-dealer-brand-primary text-xs font-semibold text-white";
const comparisonPhotos = wallProExecutions.map((item) => ({
  src: item.image, caption: `WallPro ${item.code} · ${item.layers} · ${item.fire}`,
}));

function requestHref(subject: string, body: string) {
  return `mailto:${dealerConfig.email}?subject=${encodeURIComponent(subject + " · WINAL WallPro")}&body=${encodeURIComponent(body)}`;
}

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
        <div className="grid w-full gap-3 sm:max-w-max">
          <a id="wallpro-request" href={requestHref("Расчёт перегородки", "Прошу рассчитать комплектацию перегородки WINAL WallPro.")} className={`${BTN_PRIMARY} dealer-type-mini-semibold scroll-mt-28`}>
            Запросить расчёт
          </a>
          <a id="wallpro-sample" href={requestHref("Образец покрытия", "Прошу подобрать образец покрытия для WINAL WallPro.")} className={`${BTN_SECONDARY} dealer-type-mini-semibold scroll-mt-28`}>
            Получить образец покрытия
          </a>
        </div>
      </figcaption>
    </figure>
  );
}

export function WallProDetails() {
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
        <dl className="grid gap-x-8 gap-y-3 border-t border-dealer-brand-decoration pt-4 md:grid-cols-2">
          {wallProProductModal.assembly.specs.map((row) => (
            <div key={row.name}><dt className="text-sm text-dealer-text-secondary">{row.name}</dt><dd className="dealer-type-mini-semibold">{row.value}</dd></div>
          ))}
        </dl>
        <div className="grid gap-3">
          <h3 className="dealer-type-mini-semibold text-dealer-text-primary">Применение</h3>
          <ul className="flex flex-wrap gap-2">
            {wallProProductModal.assembly.applications.map((item) => (
              <li key={item} className="dealer-type-mini-regular rounded border border-dealer-brand-decoration px-3 py-1 text-dealer-text-primary">{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
