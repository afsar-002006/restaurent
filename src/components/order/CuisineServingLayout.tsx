import { CulturalCuisineMeta } from '../../data/culturalOrderData';
import BananaLeafCanvas from './BananaLeafCanvas';

interface CuisineServingLayoutProps {
  cuisine: CulturalCuisineMeta;
  isEmpty: boolean;
}

export default function CuisineServingLayout({
  cuisine,
  isEmpty,
}: CuisineServingLayoutProps) {
  if (
    cuisine.surfaceType === 'banana_leaf' ||
    cuisine.surfaceType === 'kerala_sadya' ||
    cuisine.surfaceType === 'andhra_leaf'
  ) {
    const variant =
      cuisine.surfaceType === 'kerala_sadya'
        ? 'kerala'
        : cuisine.surfaceType === 'andhra_leaf'
          ? 'andhra'
          : 'tamil';
    return <BananaLeafCanvas variant={variant} isEmpty={isEmpty} />;
  }

  if (cuisine.surfaceType === 'north_thali') {
    return (
      <div className="absolute inset-0 flex items-center justify-center p-3 sm:p-5 select-none pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(198,166,107,0.14)_0%,_rgba(12,12,12,0.88)_75%)]" />
        {/* Outer Hammered Brass Shahi Thali */}
        <div className="relative w-[82%] max-w-[540px] aspect-square rounded-full bg-[radial-gradient(circle_at_35%_30%,_#4B3E2B_0%,_#2A2319_48%,_#18140E_85%,_#C6A66B_100%)] border-[3px] border-[#C6A66B]/75 shadow-[0_24px_50px_rgba(0,0,0,0.8),inset_0_0_40px_rgba(224,199,152,0.16)] flex items-center justify-center">
          {/* Engraved inner rim */}
          <div className="w-[89%] h-[89%] rounded-full border border-[#E0C798]/35 bg-[radial-gradient(circle_at_50%_45%,_#29221A_0%,_#1A1510_72%,_#110E0B_100%)] shadow-inner relative">
            {/* Subtle Katori guide rings when empty */}
            {isEmpty && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center px-6 py-3 rounded-full bg-black/55 border border-[#C6A66B]/30 text-xs text-[#E0C798]">
                  Tap “Add to Thali” to arrange katoris, naan &amp; biryani
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (cuisine.surfaceType === 'chinese_table') {
    return (
      <div className="absolute inset-0 flex items-center justify-center p-3 sm:p-5 select-none pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(158,59,51,0.16)_0%,_rgba(12,10,10,0.92)_78%)]" />
        {/* Rosewood & Lacquer Round Lazy-Susan Table */}
        <div className="relative w-[86%] max-w-[560px] aspect-[11/10] rounded-full bg-[radial-gradient(circle_at_40%_35%,_#3B1F1B_0%,_#231210_58%,_#140A09_100%)] border-2 border-[#C6A66B]/45 shadow-[0_24px_48px_rgba(0,0,0,0.8)] flex items-center justify-center">
          <div className="w-[74%] h-[74%] rounded-full border border-[#9E3B33]/45 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.03)_0%,_transparent_70%)] flex items-center justify-center">
            {isEmpty && (
              <div className="px-5 py-2.5 rounded-full bg-black/60 border border-[#C6A66B]/30 text-xs text-[#E0C798] text-center">
                Tap “Add to Table” for bowls, dim sum &amp; wok specials
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (cuisine.surfaceType === 'japanese_tray') {
    return (
      <div className="absolute inset-0 flex items-center justify-center p-3 sm:p-6 select-none pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(108,122,137,0.12)_0%,_rgba(12,12,14,0.92)_80%)]" />
        {/* Cedar Hinoki & Dark Slate Kaiseki Oshiki Tray */}
        <div className="relative w-[92%] h-[84%] rounded-lg bg-[linear-gradient(145deg,_#22201E_0%,_#161514_55%,_#0F0E0D_100%)] border-[6px] border-[#4A3728] shadow-[0_24px_50px_rgba(0,0,0,0.85),inset_0_0_0_1px_rgba(198,166,107,0.28)] flex items-center justify-center overflow-hidden">
          {/* Subtle bamboo runner strip */}
          <div className="absolute inset-y-4 left-4 right-4 border border-white/5 rounded-sm bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.012)_0px,rgba(255,255,255,0.012)_2px,transparent_2px,transparent_8px)]" />
          {isEmpty && (
            <div className="relative z-10 px-5 py-2.5 rounded-full bg-black/65 border border-[#C6A66B]/30 text-xs text-[#E0C798] text-center">
              Tap “Add to Tray” for sushi slate, ramen &amp; kaiseki sides
            </div>
          )}
        </div>
      </div>
    );
  }

  if (cuisine.surfaceType === 'italian_table') {
    return (
      <div className="absolute inset-0 flex items-center justify-center p-3 sm:p-6 select-none pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(184,139,74,0.12)_0%,_rgba(16,14,12,0.9)_80%)]" />
        {/* Tuscan Stone & Fine Linen Table Runner */}
        <div className="relative w-[92%] h-[86%] rounded-xl bg-[linear-gradient(160deg,_#24211D_0%,_#191714_60%,_#12100E_100%)] border border-[#C6A66B]/35 shadow-[0_22px_45px_rgba(0,0,0,0.8)] flex items-center justify-center overflow-hidden">
          <div className="w-[88%] h-[78%] rounded-lg border border-[#E0C798]/15 bg-[#F5F0E8]/[0.02] flex items-center justify-center">
            {isEmpty && (
              <div className="px-5 py-2.5 rounded-full bg-black/65 border border-[#C6A66B]/30 text-xs text-[#E0C798] text-center">
                Tap “Add to Table” for pasta, wood-fired pizza &amp; sides
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Middle Eastern Copper Siniya Majlis Platter
  return (
    <div className="absolute inset-0 flex items-center justify-center p-3 sm:p-5 select-none pointer-events-none">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(198,139,69,0.16)_0%,_rgba(14,11,9,0.92)_78%)]" />
      <div className="relative w-[84%] max-w-[560px] aspect-square rounded-full bg-[radial-gradient(circle_at_38%_30%,_#5A3C22_0%,_#332113_52%,_#1A110A_88%,_#C68B45_100%)] border-[3px] border-[#C6A66B]/65 shadow-[0_24px_50px_rgba(0,0,0,0.85),inset_0_0_35px_rgba(198,139,69,0.2)] flex items-center justify-center">
        <div className="w-[87%] h-[87%] rounded-full border border-dashed border-[#E0C798]/35 bg-[radial-gradient(circle_at_center,_#251910_0%,_#150E09_80%)] flex items-center justify-center">
          {isEmpty && (
            <div className="px-5 py-2.5 rounded-full bg-black/65 border border-[#C6A66B]/30 text-xs text-[#E0C798] text-center">
              Tap “Add to Platter” for Mandi, mezze &amp; charcoal skewers
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
