
function MenuBlock({ block, printMode }) {
  const formulaRow = Boolean(block.price) && !printMode;
  return (
    <div
      className="rounded-[28px] border border-[#c7b79a]/30 bg-white/70 px-5 py-5 tablet:px-6 tablet:py-6"
    >
      <div className={`flex gap-3 ${formulaRow ? "items-start justify-between text-left" : "flex-col tablet:flex-row tablet:items-start tablet:justify-center"}`}>
        {block.title ? (
          <h4 className={`yeseva-one-regular text-[22px] leading-[1.08] text-[#111111] tablet:text-[24px]${formulaRow ? " min-w-0 break-words" : ""}`}>
            {block.title}
          </h4>
        ) : null}

        {block.price ? (
          <span className={`inline-flex w-fit items-center rounded-full border border-[#d4bf96] bg-[#b48a45]/10 px-4 py-1 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#b48a45]${formulaRow ? " shrink-0 whitespace-nowrap" : ""}`}>
            {block.price}
          </span>
        ) : null}
      </div>

      {block.description && <p className="whitespace-pre-line mt-2 text-[16px] text-black/60">{block.description}</p>}
      {block.dishes.map((dish) => (
        <div key={dish.id} data-print-dish>
          {dish.separatorBefore && <p className="mt-2 text-sm uppercase tracking-widest text-[#b48a45]">{dish.separatorBefore}</p>}
          <p className="whitespace-pre-line mt-2 text-[16px] text-black/60">
            {dish.name}{dish.supplement && <small> (+{dish.supplement})</small>}
            {dish.description && <span className="block text-[0.85em] opacity-70">{dish.description}</span>}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function OtherMenusComponent({ menus, printMode }) {

  if (!menus.length) {
    return null;
  }

  return (
    <section
      className="w-full bg-white px-5 text-[#111111] tablet:px-8 desktop:px-[90px]"
      data-print-menu-section
      data-print-secondary-menus-start
    >
      <div className="mx-auto max-w-[1600px] border-t border-[#c7b79a]/35 pt-14 tablet:pt-16 desktop:pt-20">
        <div
          className="mx-auto max-w-[920px] text-center"
          data-print-secondary-menu-heading
        >
          <h2 className="yeseva-one-regular text-balance text-[34px] uppercase leading-[1.06] tracking-[-0.04em] tablet:text-[44px] desktop:text-[52px]">
            Les autres menus
          </h2>

          <p className="mx-auto mt-5 max-w-[760px] text-[17px] font-light leading-[1.8] text-black/55 tablet:text-[18px]">
            Découvrez nos autres menus, tout ce qu'il faut pour vous satisfaire.
          </p>
        </div>

        <div
          className="mt-12 grid gap-8 tablet:mt-14 desktop:grid-cols-2 desktop:gap-10"
          data-print-menu-list
        >
          {menus.map((menu, index) => {
            const menuBlocks = menu.blocks;
            const priceLabel = menu.price;
            const isLastOddCard =
              menus.length % 2 === 1 && index === menus.length - 1;
            const blocksLayoutClass = "mt-7 flex flex-col gap-4 tablet:mt-8";

            return (
              <article
                data-print-secondary-menu
                key={menu.id}
                className={`rounded-[34px] text-center border border-[#c7b79a]/35 bg-[#f6f1e8] px-5 py-6 shadow-[0_24px_70px_rgba(45,31,7,0.08)] tablet:px-8 tablet:py-8 ${
                  isLastOddCard
                    ? "desktop:col-span-2 desktop:mx-auto desktop:max-w-[760px] desktop:w-full"
                    : ""
                }`.trim()}
              >
                <div
                  className="max-w-[620px] mx-auto"
                  data-print-title-price-row
                  data-print-secondary-menu-title
                >
                  <h3
                    className="yeseva-one-regular text-[28px] leading-[1.08] text-[#111111] tablet:text-[34px]"
                    data-print-title
                  >
                    {menu.title}
                  </h3>

                  {priceLabel ? (
                    <p
                      className="mt-4 text-[13px] font-semibold uppercase tracking-[0.22em] text-[#b48a45] tablet:text-[14px]"
                      data-print-price
                    >
                      {priceLabel}
                    </p>
                  ) : null}
                </div>

                {menu?.description ? (
                  <p
                    className="mt-5 text-[16px] font-light leading-[1.8] text-black/60 whitespace-pre-line tablet:text-[17px]"
                    data-print-secondary-menu-description
                  >
                    {menu.description}
                  </p>
                ) : null}

                {menuBlocks.length ? (
                  <div
                    className={blocksLayoutClass}
                    data-print-secondary-menu-blocks
                  >
                    {menuBlocks.map((block) => (
                      <MenuBlock
                        key={block.id}
                        block={block}
                        printMode={printMode}
                      />
                    ))}
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
