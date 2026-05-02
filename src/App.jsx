import React, { useMemo, useState } from "react";

const projectTypes = [
  { id: "skyscraper", label: "摩天大樓", task: "Vertical Landmark Translation", typeText: "skyscraper", character: "vertical landmark, skyline icon, public podium, mixed-use vertical city", views: "street-level hero view, skyline view, night facade close-up, and sky lobby view", drawings: "site plan, tower floor plans, podium plan, elevations, longitudinal section, cross section, exploded axonometric, and program stacking diagram" },
  { id: "residential", label: "住宅建築", task: "Residential Space Translation", typeText: "residential architecture", character: "livable residential tower, planted terraces, shared amenities, warm domestic atmosphere", views: "main residential street view, harbor sunset view, sky garden view, and lobby or shared amenity view", drawings: "site plan, ground floor plan, typical residential floor plan, unit plans, roof plan, elevations, sections, and unit mix diagram" },
  { id: "interior", label: "室內空間", task: "Interior Spatial Translation", typeText: "interior design", character: "open interior hall, flexible program, immersive spatial canopy, social shared environment", views: "main interior perspective, entrance view, lounge view, and exhibition or cafe view", drawings: "floor plan, reflected ceiling plan, furniture layout plan, interior elevations, longitudinal section, cross section, and exploded interior system diagram" },
  { id: "installation", label: "裝置藝術", task: "Installation Art Translation", typeText: "installation art", character: "walkable installation, public interface, spatial sequence, interactive structure", views: "main installation perspective, aerial view, night view, and pedestrian experience view", drawings: "site layout plan, circulation diagram, landscape section, installation elevation, structural exploded diagram, and material and interaction strategy diagram" }
];

const concepts = [
  { label: "漂浮懸停", value: "floating suspension", promptText: "a calm spatial condition of floating, hovering, lightness, suspension, and visual weightlessness", architects: ["SANAA", "Sou Fujimoto", "Toyo Ito"] },
  { label: "邊界滲透", value: "boundary permeation", promptText: "a porous spatial condition where interior and exterior boundaries blur, filter, overlap, and dissolve", architects: ["Kengo Kuma", "SANAA", "Ryue Nishizawa"] },
  { label: "包覆庇護", value: "protective enclosure", promptText: "a protected spatial condition of shelter, enclosure, calm interiority, and tactile refuge", architects: ["Peter Zumthor", "Tadao Ando", "Kengo Kuma"] },
  { label: "流動延展", value: "flowing extension", promptText: "a continuous spatial condition of flow, extension, movement, and smooth transformation", architects: ["Zaha Hadid", "Toyo Ito", "SANAA"] },
  { label: "靜謐沉澱", value: "quiet stillness", promptText: "a silent spatial condition of stillness, slowness, contemplation, material depth, and atmospheric calm", architects: ["Peter Zumthor", "Tadao Ando", "Alvaro Siza"] },
  { label: "結構張力", value: "structural tension", promptText: "a structural condition of tension, compression, exposed forces, precise joints, and dynamic equilibrium", architects: ["Renzo Piano", "Norman Foster", "Santiago Calatrava"] },
  { label: "輕盈透明", value: "light transparency", promptText: "a delicate spatial condition of transparency, thinness, lightness, reflection, and soft openness", architects: ["SANAA", "Kazuyo Sejima", "Sou Fujimoto"] },
  { label: "聚落堆疊", value: "clustered stacking", promptText: "a collective spatial condition of stacking, clustering, modular living, vertical aggregation, and social density", architects: ["Moshe Safdie", "Herzog and de Meuron", "MVRDV"] },
  { label: "自然共生", value: "nature symbiosis", promptText: "a living spatial condition of ecological integration, landscape continuity, natural materials, and environmental coexistence", architects: ["Kengo Kuma", "Glenn Murcutt", "Sou Fujimoto"] },
  { label: "光影層次", value: "layered light", promptText: "a layered spatial condition of light, shadow, depth, texture, filtered daylight, and spatial sequencing", architects: ["Tadao Ando", "Peter Zumthor", "Alvaro Siza"] }
];

const styleLanguages = [
  { label: "極簡留白", value: "minimal white-space composition" },
  { label: "侘寂禪意", value: "wabi-sabi zen atmosphere" },
  { label: "高技未來", value: "high-tech futuristic expression" },
  { label: "工業冷調", value: "industrial cool-tone materiality" },
  { label: "自然有機", value: "organic natural architectural language" },
  { label: "輕透漂浮", value: "light transparent floating expression" },
  { label: "厚重靜謐", value: "heavy quiet monumentality" },
  { label: "都市霓光", value: "urban neon atmosphere" },
  { label: "溫潤木質", value: "warm timber tactility" },
  { label: "幾何雕塑", value: "geometric sculptural form" }
];

const sites = [
  { label: "高雄駁二", value: "No. 1, Dayong Road, Yancheng District, Kaohsiung City 803, Taiwan, Pier-2 Art Center district", context: "Reflect the Kaohsiung Pier-2 harbor district realistically, including low-rise warehouse buildings, broad pedestrian streets, light rail access, harbor views, tourist flow, cultural-commercial atmosphere, subtropical climate, strong sunlight, sea breeze, and open waterfront urban morphology." },
  { label: "自訂基地", value: "custom site", context: "Reflect the selected site realistically, including surrounding building heights, street width, traffic conditions, pedestrian flow, vegetation, topography, local climate, sunlight orientation, nearby landscape features, and urban or natural morphology." }
];

const boardStyles = [
  { label: "深色科技", value: "dark high-tech competition board" },
  { label: "白底分析", value: "white-background academic analysis board" },
  { label: "雜誌精品", value: "premium magazine-style layout" },
  { label: "黑藍未來", value: "black-and-cyan futuristic board" },
  { label: "極簡留白", value: "minimal white-space exhibition board" },
  { label: "手繪渲染", value: "hybrid hand-drawing and rendering board" }
];

const aspectRatios = [
  { label: "A1直式", value: "A1 vertical exhibition board" },
  { label: "A1橫式", value: "A1 horizontal exhibition board" },
  { label: "手機直式", value: "9:16 vertical mobile poster" },
  { label: "手機橫式", value: "16:9 horizontal mobile image" },
  { label: "方形構圖", value: "1:1 square composition" }
];

const materialSets = [
  { label: "金屬玻璃", value: "titanium-toned steel, cast steel nodes, Low-E glass, perforated aluminum panels, stainless steel mesh, greenery, and stone paving" },
  { label: "木質鋼構", value: "natural timber, brushed steel, pale stone, exposed concrete, glass, soft textiles, and muted paving" },
  { label: "混凝玻璃", value: "fair-faced concrete, low-iron glass, dark metal frames, terrazzo, water elements, and subtle greenery" },
  { label: "磚木金屬", value: "reclaimed timber, weathering steel, perforated metal, recycled brick, concrete, industrial lighting, and planting modules" }
];

const structuralLogic = [
  { label: "外露骨架", value: "exposed structural frame, triangulated exoskeleton, nodal joints, and layered structural skin" },
  { label: "大跨屋頂", value: "long-span roof, timber-steel hybrid truss, open pavilion frame, and structural rhythm formed by compression and tension" },
  { label: "雙層外牆", value: "double-skin facade, modular panels, integrated shading fins, service cavity, and maintenance walkway" },
  { label: "彈性組裝", value: "adaptive grid system, flexible partitions, suspended canopy, and plug-in spatial modules" }
];

const climateStrategies = [
  { label: "遮陽通風", value: "strong sunlight shading, sea-breeze ventilation, rainwater harvesting, typhoon-resistant structure, and humid-climate response" },
  { label: "自然降溫", value: "cross ventilation, deep roof overhangs, diffused daylight, passive cooling, and low-carbon material strategy" },
  { label: "西曬節能", value: "western sun mitigation, double-skin envelope, BIPV glazing, rainwater reuse, and urban heat island reduction" },
  { label: "舒適控制", value: "natural ventilation, daylight control, acoustic comfort, humidity control, and flexible environmental zoning" }
];

const colorTones = [
  { label: "石墨青藍", value: "dark graphite, steel silver, cyan, and warm amber" },
  { label: "柔白暖木", value: "soft white, warm timber, pale gray, and natural green" },
  { label: "炭黑電藍", value: "charcoal black, titanium gray, electric blue, and muted magenta" },
  { label: "大地霧灰", value: "earth beige, mist gray, timber brown, and quiet stone tones" }
];

function makeButtonClass(active) {
  var base = "rounded-2xl border px-4 py-3 text-left transition";
  if (active) return base + " border-cyan-300 bg-cyan-300/10 shadow-lg";
  return base + " border-white/10 bg-white/5 hover:bg-white/10";
}

function Panel(props) {
  return <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-white">{props.children}</div>;
}

function FieldLabel(props) {
  return <label className="mt-4 block text-sm text-white/55">{props.children}</label>;
}

function SectionTitle(props) {
  return (
    <div className="flex items-center gap-2 text-lg font-semibold">
      <span className="text-cyan-200">{props.icon}</span>
      <span>{props.title}</span>
    </div>
  );
}

function makePrompt(data) {
  var architectLine = data.architect === "No specific architect"
    ? "Reference Architect Direction: without directly imitating any specific architect."
    : "Reference Architect Direction: with an architectural lineage loosely informed by " + data.architect + ", without copying any specific project.";

  return [
    "Design Task: " + data.projectType.task,
    "Create a professional, creative, competition-grade architectural presentation board for a " + data.projectType.typeText + " project. Use the uploaded image only as an abstract inspiration source. Extract cues from its form, texture, tonal contrast, proportion, rhythm, repetition, and structural character, and reinterpret them into an architectural design language based on the abstract concept of " + data.concept.value + ".",
    "Concept Direction: " + data.concept.promptText + ".",
    architectLine,
    "Style Language: " + data.style.value + ".",
    "Do not copy any literal face, head, body outline, animal form, or biological silhouette. The final result must be an architectural or spatial transformation, not a direct imitation.",
    "Architectural / Spatial Character: " + data.projectType.character + ".",
    "Primary Materials: " + data.materials.value + ".",
    "Structural / System Logic: " + data.structure.value + ".",
    "Climate / Environmental Strategy: " + data.climate.value + ".",
    "Site Location: " + data.siteValue + ".",
    "Site Location and Surroundings / Google Map Context: " + data.site.context,
    "Reflect the site realistically by considering surrounding building heights, street width, traffic conditions, pedestrian flow, vegetation, topography, local climate, sunlight orientation, nearby landscape features, and urban or natural morphology.",
    "Design the board in a " + data.boardStyle.value + " manner. The board should include one dominant hero rendering, multiple analytical panels, refined grid composition, clear visual hierarchy, technical drawings, a material legend, and environmental strategy diagrams.",
    "Main Rendering View and Alternative Views: include " + data.projectType.views + ".",
    "Required Drawings: " + data.projectType.drawings + ".",
    "Required Detail Drawings: include facade module details, structural node details, environmental section details, envelope / roof / threshold details, and material assembly details.",
    "Material Legend Requirements: include numbered material swatches with English labels, covering the main materials, glass, metal, timber, concrete, paving, vegetation, lighting, and where appropriate, water or landscape materials.",
    "Environmental Diagrams: include sunlight and shading analysis, wind / ventilation strategy, rainwater cycle, climate response, sustainability performance icons, and site circulation diagrams.",
    "Rendering and Graphic Style: use photorealistic architectural rendering combined with technical line drawings, annotation arrows, material swatches, exploded axonometric diagrams, section drawings, environmental icons, and subtle grid overlays. Apply " + data.tone.value + " as the overall tone.",
    "Presentation Keywords: abstraction, translation, atmosphere, structure, rhythm, locality, sustainability, spatial clarity, competition-grade quality.",
    "All titles, notes, labels, and diagram texts inside the generated presentation board must be written in English only.",
    "Output as an ultra-detailed 4K architectural presentation board with " + data.aspectRatio.value + " composition.",
    "Negative Prompt: no biological silhouette, no imitation of the human body, no animal form, no direct copy of the source object, no simplified Chinese, no messy collage, no low-resolution text, no watermark, no cartoon style, no generic real-estate brochure, no empty placeholder brackets."
  ].join("\n\n");
}

export default function App() {
  const [projectType, setProjectType] = useState(projectTypes[0]);
  const [concept, setConcept] = useState(concepts[0]);
  const [architect, setArchitect] = useState("No specific architect");
  const [style, setStyle] = useState(styleLanguages[0]);
  const [site, setSite] = useState(sites[0]);
  const [customSite, setCustomSite] = useState("");
  const [boardStyle, setBoardStyle] = useState(boardStyles[0]);
  const [aspectRatio, setAspectRatio] = useState(aspectRatios[0]);
  const [materials, setMaterials] = useState(materialSets[0]);
  const [structure, setStructure] = useState(structuralLogic[0]);
  const [climate, setClimate] = useState(climateStrategies[0]);
  const [tone, setTone] = useState(colorTones[0]);
  const [copied, setCopied] = useState(false);

  const siteValue = site.value === "custom site" && customSite.trim() ? customSite.trim() : site.value;

  const prompt = useMemo(function () {
    return makePrompt({ projectType, concept, architect, style, site, siteValue, boardStyle, aspectRatio, materials, structure, climate, tone });
  }, [projectType, concept, architect, style, site, siteValue, boardStyle, aspectRatio, materials, structure, climate, tone]);

  function changeConcept(event) {
    var next = concepts.find(function (item) { return item.label === event.target.value; }) || concepts[0];
    setConcept(next);
    setArchitect("No specific architect");
  }

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(function () { setCopied(false); }, 1600);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <main className="mx-auto max-w-7xl px-5 py-8 md:px-8">
        <header className="mb-8 grid gap-5 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-sm text-cyan-100">抽象圖轉建築競圖板 Prompt Generator</div>
            <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">AI 建築概念轉譯器</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/65">上傳一張抽象靈感圖，選擇空間類型、核心概念、參考建築師與風格語言，系統會自動組成一段可複製到 ChatGPT 圖像生成工具的專業 Prompt。</p>
          </div>
          <Panel>
            <div className="mb-3 text-white/80">使用方式</div>
            <p className="text-sm leading-6 text-white/60">生成圖片時，請把這段 Prompt 和你的靈感圖片一起上傳。這個 App 不會直接生成圖片，而是幫你產生更穩定、更專業的圖像生成指令。</p>
          </Panel>
        </header>

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <section className="space-y-5">
            <Panel>
              <SectionTitle icon="1" title="選擇設計類型" />
              <div className="mt-4 grid grid-cols-2 gap-3">
                {projectTypes.map(function (item) {
                  return (
                    <button key={item.id} onClick={function () { setProjectType(item); }} className={makeButtonClass(projectType.id === item.id)}>
                      <div className="font-medium">{item.label}</div>
                    </button>
                  );
                })}
              </div>
            </Panel>

            <Panel>
              <SectionTitle icon="2" title="核心概念與風格" />
              <FieldLabel>核心概念</FieldLabel>
              <select value={concept.label} onChange={changeConcept} className="mt-2 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-300">
                {concepts.map(function (item) { return <option key={item.label}>{item.label}</option>; })}
              </select>

              <FieldLabel>參考建築師</FieldLabel>
              <select value={architect} onChange={function (event) { setArchitect(event.target.value); }} className="mt-2 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-300">
                <option>No specific architect</option>
                {concept.architects.map(function (item) { return <option key={item}>{item}</option>; })}
              </select>
              <p className="mt-2 text-xs leading-5 text-white/45">依照核心概念自動推薦 3 位較接近的建築師，可選擇不指定。</p>

              <FieldLabel>風格語言</FieldLabel>
              <select value={style.label} onChange={function (event) { setStyle(styleLanguages.find(function (item) { return item.label === event.target.value; }) || styleLanguages[0]); }} className="mt-2 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-300">
                {styleLanguages.map(function (item) { return <option key={item.label}>{item.label}</option>; })}
              </select>
            </Panel>

            <Panel>
              <SectionTitle icon="3" title="基地與版面" />
              <FieldLabel>基地位置</FieldLabel>
              <select value={site.label} onChange={function (event) { setSite(sites.find(function (item) { return item.label === event.target.value; }) || sites[0]); }} className="mt-2 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-300">
                {sites.map(function (item) { return <option key={item.label}>{item.label}</option>; })}
              </select>
              {site.value === "custom site" && (
                <input value={customSite} onChange={function (event) { setCustomSite(event.target.value); }} placeholder="輸入自訂基地，例如：花蓮海岸山脈某山谷" className="mt-3 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-300" />
              )}

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <div>
                  <FieldLabel>版面風格</FieldLabel>
                  <select value={boardStyle.label} onChange={function (event) { setBoardStyle(boardStyles.find(function (item) { return item.label === event.target.value; }) || boardStyles[0]); }} className="mt-2 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-300">
                    {boardStyles.map(function (item) { return <option key={item.label}>{item.label}</option>; })}
                  </select>
                </div>
                <div>
                  <FieldLabel>長寬比例</FieldLabel>
                  <select value={aspectRatio.label} onChange={function (event) { setAspectRatio(aspectRatios.find(function (item) { return item.label === event.target.value; }) || aspectRatios[0]); }} className="mt-2 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-300">
                    {aspectRatios.map(function (item) { return <option key={item.label}>{item.label}</option>; })}
                  </select>
                </div>
              </div>
            </Panel>

            <Panel>
              <SectionTitle icon="4" title="進階條件" />
              <FieldLabel>主要材料</FieldLabel>
              <select value={materials.label} onChange={function (event) { setMaterials(materialSets.find(function (item) { return item.label === event.target.value; }) || materialSets[0]); }} className="mt-2 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-300">
                {materialSets.map(function (item) { return <option key={item.label}>{item.label}</option>; })}
              </select>
              <FieldLabel>結構邏輯</FieldLabel>
              <select value={structure.label} onChange={function (event) { setStructure(structuralLogic.find(function (item) { return item.label === event.target.value; }) || structuralLogic[0]); }} className="mt-2 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-300">
                {structuralLogic.map(function (item) { return <option key={item.label}>{item.label}</option>; })}
              </select>
              <FieldLabel>環境策略</FieldLabel>
              <select value={climate.label} onChange={function (event) { setClimate(climateStrategies.find(function (item) { return item.label === event.target.value; }) || climateStrategies[0]); }} className="mt-2 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-300">
                {climateStrategies.map(function (item) { return <option key={item.label}>{item.label}</option>; })}
              </select>
              <FieldLabel>整體色調</FieldLabel>
              <select value={tone.label} onChange={function (event) { setTone(colorTones.find(function (item) { return item.label === event.target.value; }) || colorTones[0]); }} className="mt-2 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-300">
                {colorTones.map(function (item) { return <option key={item.label}>{item.label}</option>; })}
              </select>
            </Panel>
          </section>

          <section className="lg:sticky lg:top-6 lg:self-start">
            <div className="overflow-hidden rounded-3xl border border-cyan-300/20 bg-slate-900 text-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div className="font-medium">產生的完整 Prompt</div>
                <button onClick={copyPrompt} className="rounded-xl bg-cyan-300 px-4 py-2 font-medium text-slate-950 hover:bg-cyan-200">{copied ? "已複製" : "複製 Prompt"}</button>
              </div>
              <textarea value={prompt} readOnly className="h-[74vh] w-full resize-none bg-transparent p-5 font-mono text-sm leading-6 text-white/80 outline-none" />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
