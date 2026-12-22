/* ============================================================
   pc·tech_tips — Smart PC Component Recommender & Site Logic
   Curated Indian (INR) & Global (USD / EUR) hardware database with
   compatibility checks (socket, DDR gen, PSU wattage, cooler TDP)
   and intelligent user-suggested part locking.
   ============================================================ */

(() => {
  'use strict';

  // Approximate live FX rates — Dec 22, 2026 (Wise / Xe / TradingEconomics / ECB)
  const INR_PER_USD = 92.8;
  const INR_PER_EUR = 99.3;
  const CURRENCIES = {
    INR: { symbol: '₹', rate: 1, locale: 'en-IN', inputMin: 45000, inputMax: 1200000, sliderMax: 500000, step: 5000 },
    USD: { symbol: '$', rate: INR_PER_USD, locale: 'en-US', inputMin: 500, inputMax: 13000, sliderMax: 5500, step: 50 },
    EUR: { symbol: '€', rate: INR_PER_EUR, locale: 'en-IE', inputMin: 450, inputMax: 12000, sliderMax: 5000, step: 50 }
  };
  const CONTACT_EMAIL = 'pctechtips26@gmail.com';

  /* ---------- Hardware Catalog (Amazon.in Q3–Q4 2026 snapshots + Dec 2026 INR retail fallbacks) ---------- */
  const DB = {
    cpu: [
      { id: 'r3-3200g', name: 'AMD Ryzen 3 3200G', socket: 'AM4', ddr: 'DDR4', igpu: true, tdp: 65, price: 6500, score: { game: 22, multi: 20, ai: 18 }, spec: '4C / 4T · Vega 8 iGPU · 65W', keywords: ['ryzen 3', '3200g', 'igpu'] },
      { id: 'i3-12100f', name: 'Intel Core i3-12100F', socket: 'LGA1700', ddr: 'DDR4', igpu: false, tdp: 65, price: 12189, score: { game: 46, multi: 36, ai: 32 }, spec: '4C / 8T · Up to 4.3 GHz · 65W', keywords: ['i3', '12100', '12100f', 'intel'] },
      { id: 'r5-5500', name: 'AMD Ryzen 5 5500', socket: 'AM4', ddr: 'DDR4', igpu: false, tdp: 65, price: 10700, score: { game: 48, multi: 46, ai: 40 }, spec: '6C / 12T · Up to 4.2 GHz · 65W', keywords: ['ryzen 5', '5500', 'amd'] },
      { id: 'r5-5600g', name: 'AMD Ryzen 5 5600G', socket: 'AM4', ddr: 'DDR4', igpu: true, tdp: 65, price: 13500, score: { game: 44, multi: 50, ai: 44 }, spec: '6C / 12T · Vega 7 iGPU · 65W', keywords: ['ryzen 5', '5600g', 'apu', 'igpu'] },
      { id: 'r5-5600', name: 'AMD Ryzen 5 5600', socket: 'AM4', ddr: 'DDR4', igpu: false, tdp: 65, price: 13729, score: { game: 60, multi: 54, ai: 48 }, spec: '6C / 12T · 32MB L3 Cache · 65W', keywords: ['ryzen 5', '5600', 'amd'] },
      { id: 'i5-12400f', name: 'Intel Core i5-12400F', socket: 'LGA1700', ddr: 'DDR4', igpu: false, tdp: 65, price: 15049, score: { game: 62, multi: 56, ai: 50 }, spec: '6C / 12T · Up to 4.4 GHz · 65W', keywords: ['i5', '12400', '12400f', 'intel'] },
      { id: 'i5-12400', name: 'Intel Core i5-12400', socket: 'LGA1700', ddr: 'DDR4', igpu: true, tdp: 65, price: 21100, score: { game: 62, multi: 58, ai: 52 }, spec: '6C / 12T · UHD 730 iGPU · QuickSync', keywords: ['i5', '12400', 'quicksync', 'intel'] },
      { id: 'r5-8500g', name: 'AMD Ryzen 5 8500G', socket: 'AM5', ddr: 'DDR5', igpu: true, tdp: 65, price: 15350, score: { game: 58, multi: 60, ai: 58 }, spec: '6C / 12T · Radeon 740M iGPU · AM5', keywords: ['ryzen 5', '8500g', 'am5', 'igpu'] },
      { id: 'i5-14400f', name: 'Intel Core i5-14400F', socket: 'LGA1700', ddr: 'DDR5', igpu: false, tdp: 95, price: 18400, score: { game: 72, multi: 72, ai: 68 }, spec: '10C (6P+4E) / 16T · Up to 4.7 GHz', keywords: ['i5', '14400', '14400f', '14th gen', 'intel'] },
      { id: 'i5-13500', name: 'Intel Core i5-13500', socket: 'LGA1700', ddr: 'DDR5', igpu: true, tdp: 105, price: 23500, score: { game: 74, multi: 80, ai: 74 }, spec: '14C (6P+8E) / 20T · UHD 770 QuickSync', keywords: ['i5', '13500', 'quicksync', 'intel'] },
      { id: 'r5-7600', name: 'AMD Ryzen 5 7600', socket: 'AM5', ddr: 'DDR5', igpu: true, tdp: 65, price: 23269, score: { game: 79, multi: 68, ai: 65 }, spec: '6C / 12T · Zen 4 · AM5 Upgrade Path', keywords: ['ryzen 5', '7600', 'am5', 'amd'] },
      { id: 'r5-9600x', name: 'AMD Ryzen 5 9600X', socket: 'AM5', ddr: 'DDR5', igpu: true, tdp: 65, price: 25499, score: { game: 86, multi: 75, ai: 74 }, spec: '6C / 12T · Zen 5 · Up to 5.4 GHz', keywords: ['ryzen 5', '9600x', '9600', 'zen 5', 'am5'] },
      { id: 'r7-7700', name: 'AMD Ryzen 7 7700', socket: 'AM5', ddr: 'DDR5', igpu: true, tdp: 65, price: 28800, score: { game: 84, multi: 86, ai: 82 }, spec: '8C / 16T · Zen 4 · 65W Efficiency', keywords: ['ryzen 7', '7700', 'am5', 'amd'] },
      { id: 'i5-14600k', name: 'Intel Core i5-14600K', socket: 'LGA1700', ddr: 'DDR5', igpu: true, tdp: 150, price: 29499, score: { game: 87, multi: 90, ai: 84 }, spec: '14C (6P+8E) / 20T · Up to 5.3 GHz', keywords: ['i5', '14600k', '14600', 'intel'] },
      { id: 'i7-14700k', name: 'Intel Core i7-14700K', socket: 'LGA1700', ddr: 'DDR5', igpu: true, tdp: 195, price: 46290, score: { game: 91, multi: 97, ai: 93 }, spec: '20C (8P+12E) / 28T · QuickSync Studio', keywords: ['i7', '14700k', '14700', 'intel'] },
      { id: 'r7-7800x3d', name: 'AMD Ryzen 7 7800X3D', socket: 'AM5', ddr: 'DDR5', igpu: true, tdp: 120, price: 48999, score: { game: 98, multi: 82, ai: 80 }, spec: '8C / 16T · 96MB 3D V-Cache · Gaming King', keywords: ['7800x3d', 'x3d', 'ryzen 7', 'am5'] },
      { id: 'r7-9800x3d', name: 'AMD Ryzen 7 9800X3D', socket: 'AM5', ddr: 'DDR5', igpu: true, tdp: 120, price: 55889, score: { game: 100, multi: 88, ai: 86 }, spec: '8C / 16T · 2nd-Gen 3D V-Cache · Zen 5', keywords: ['9800x3d', 'x3d', 'ryzen 7', 'am5'] },
      { id: 'r9-9900x', name: 'AMD Ryzen 9 9900X', socket: 'AM5', ddr: 'DDR5', igpu: true, tdp: 120, price: 40200, score: { game: 90, multi: 98, ai: 96 }, spec: '12C / 24T · Zen 5 · Creator & Dev Power', keywords: ['ryzen 9', '9900x', '9900', 'am5'] },
      { id: 'r9-9950x', name: 'AMD Ryzen 9 9950X', socket: 'AM5', ddr: 'DDR5', igpu: true, tdp: 170, price: 57700, score: { game: 92, multi: 100, ai: 100 }, spec: '16C / 32T · Zen 5 Flagship · 170W', keywords: ['ryzen 9', '9950x', '9950', 'am5'] }
    ],

    gpu: [
      { id: 'igpu-only', name: 'Integrated Graphics (CPU iGPU)', brand: 'iGPU', vram: 0, tdp: 0, price: 0, score: { g1080: 18, g1440: 6, render: 16, ai: 12 }, spec: 'Uses CPU graphics · Upgradeable later', keywords: ['integrated', 'igpu', 'no gpu', 'without gpu'] },
      { id: 'rx-6600', name: 'AMD Radeon RX 6600 8GB', brand: 'AMD', vram: 8, tdp: 132, price: 20200, score: { g1080: 56, g1440: 34, render: 38, ai: 32 }, spec: '8GB GDDR6 · Great 1080p Value · Limited stock', keywords: ['rx 6600', '6600', 'radeon', 'amd'] },
      { id: 'rtx-3050', name: 'NVIDIA GeForce RTX 3050 6GB', brand: 'NVIDIA', vram: 6, tdp: 70, price: 29299, score: { g1080: 42, g1440: 22, render: 40, ai: 36 }, spec: '6GB GDDR6 · Low Power · CUDA & NVENC', keywords: ['rtx 3050', '3050', 'nvidia'] },
      { id: 'rx-7600', name: 'AMD Radeon RX 7600 8GB', brand: 'AMD', vram: 8, tdp: 165, price: 42200, score: { g1080: 71, g1440: 48, render: 50, ai: 45 }, spec: '8GB GDDR6 · Strong 1080p Raster Value', keywords: ['rx 7600', '7600', 'radeon', 'amd'] },
      { id: 'rtx-3060-12', name: 'NVIDIA GeForce RTX 3060 12GB', brand: 'NVIDIA', vram: 12, tdp: 170, price: 59990, score: { g1080: 62, g1440: 42, render: 62, ai: 66 }, spec: '12GB GDDR6 · Budget AI/ML & Editing Pick', keywords: ['rtx 3060', '3060', '12gb', 'nvidia'] },
      { id: 'rtx-4060', name: 'NVIDIA GeForce RTX 4060 8GB', brand: 'NVIDIA', vram: 8, tdp: 115, price: 52000, score: { g1080: 74, g1440: 52, render: 66, ai: 62 }, spec: '8GB GDDR6 · DLSS 3 · Older stock estimate', keywords: ['rtx 4060', '4060', 'nvidia'] },
      { id: 'rtx-5060', name: 'NVIDIA GeForce RTX 5060 8GB', brand: 'NVIDIA', vram: 8, tdp: 145, price: 57558, score: { g1080: 86, g1440: 68, render: 76, ai: 72 }, spec: '8GB GDDR7 · Blackwell · DLSS 4', keywords: ['rtx 5060', '5060', 'nvidia'] },
      { id: 'rtx-4060-ti', name: 'NVIDIA GeForce RTX 4060 Ti 8GB', brand: 'NVIDIA', vram: 8, tdp: 160, price: 64000, score: { g1080: 84, g1440: 66, render: 74, ai: 68 }, spec: '8GB GDDR6 · 1080p Ultra · Older stock est.', keywords: ['rtx 4060 ti', '4060 ti', '4060ti', 'nvidia'] },
      { id: 'rx-7700-xt', name: 'AMD Radeon RX 7700 XT 12GB', brand: 'AMD', vram: 12, tdp: 245, price: 66000, score: { g1080: 88, g1440: 76, render: 66, ai: 58 }, spec: '12GB GDDR6 · Crisp 1440p Gaming Value', keywords: ['rx 7700', '7700 xt', '7700xt', 'radeon'] },
      { id: 'rx-7800-xt', name: 'AMD Radeon RX 7800 XT 16GB', brand: 'AMD', vram: 16, tdp: 263, price: 68900, score: { g1080: 93, g1440: 85, render: 74, ai: 70 }, spec: '16GB GDDR6 · 1440p High-Refresh Value', keywords: ['rx 7800', '7800 xt', '7800xt', 'radeon', 'amd'] },
      { id: 'rtx-4070-super', name: 'NVIDIA GeForce RTX 4070 Super 12GB', brand: 'NVIDIA', vram: 12, tdp: 220, price: 98000, score: { g1080: 95, g1440: 88, render: 89, ai: 84 }, spec: '12GB GDDR6X · Older stock estimate', keywords: ['rtx 4070', '4070 super', '4070', 'nvidia'] },
      { id: 'rx-9070-xt', name: 'AMD Radeon RX 9070 XT 16GB', brand: 'AMD', vram: 16, tdp: 304, price: 105213, score: { g1080: 98, g1440: 94, render: 84, ai: 80 }, spec: '16GB GDDR6 · RDNA 4 · 1440p/4K Power', keywords: ['rx 9070', '9070 xt', '9070xt', 'radeon'] },
      { id: 'rtx-5070', name: 'NVIDIA GeForce RTX 5070 12GB', brand: 'NVIDIA', vram: 12, tdp: 250, price: 125639, score: { g1080: 97, g1440: 91, render: 91, ai: 87 }, spec: '12GB GDDR7 · Blackwell · DLSS 4', keywords: ['rtx 5070', '5070', 'nvidia'] },
      { id: 'rtx-5060-ti-16', name: 'NVIDIA GeForce RTX 5060 Ti 16GB', brand: 'NVIDIA', vram: 16, tdp: 180, price: 122899, score: { g1080: 91, g1440: 81, render: 86, ai: 88 }, spec: '16GB GDDR7 · Creator & Local LLM Sweet Spot', keywords: ['5060 ti', '5060ti', 'rtx 5060 ti', '16gb'] },
      { id: 'rtx-5070-ti', name: 'NVIDIA GeForce RTX 5070 Ti 16GB', brand: 'NVIDIA', vram: 16, tdp: 300, price: 146799, score: { g1080: 99, g1440: 96, render: 96, ai: 94 }, spec: '16GB GDDR7 · 4K Gaming & Heavy AI/3D', keywords: ['rtx 5070 ti', '5070 ti', '5070ti', '4070 ti'] },
      { id: 'rtx-5080', name: 'NVIDIA GeForce RTX 5080 16GB', brand: 'NVIDIA', vram: 16, tdp: 360, price: 265290, score: { g1080: 100, g1440: 99, render: 98, ai: 97 }, spec: '16GB GDDR7 · Flagship 4K Studio Card', keywords: ['rtx 5080', '5080', 'rtx 4080', '4080', 'nvidia'] },
      { id: 'rtx-5090', name: 'NVIDIA GeForce RTX 5090 32GB', brand: 'NVIDIA', vram: 32, tdp: 575, price: 759999, score: { g1080: 100, g1440: 100, render: 100, ai: 100 }, spec: '32GB GDDR7 · Extreme 4K & AI Workstation', keywords: ['rtx 5090', '5090', 'rtx 4090', '4090', 'nvidia'] }
    ],

    mobo: [
      { id: 'am4-a520', name: 'Gigabyte A520M K V2', socket: 'AM4', ddr: 'DDR4', tier: 1, price: 5240, spec: 'mATX · AM4 · DDR4 · PCIe 3.0', keywords: ['a520', 'am4'] },
      { id: 'am4-b550', name: 'Gigabyte B550M DS3H', socket: 'AM4', ddr: 'DDR4', tier: 2, price: 9999, spec: 'mATX · AM4 · DDR4 · Dual M.2', keywords: ['b550', 'am4'] },
      { id: 'lga1700-h610', name: 'ASRock H610M-HVS / M.2', socket: 'LGA1700', ddr: 'DDR4', tier: 1, price: 6800, spec: 'mATX · LGA1700 · DDR4 · NVMe', keywords: ['h610', 'lga1700'] },
      { id: 'lga1700-b760-d4', name: 'ASUS Prime B760M-K D4', socket: 'LGA1700', ddr: 'DDR4', tier: 2, price: 10799, spec: 'mATX · LGA1700 · DDR4 · Dual M.2', keywords: ['b760', 'ddr4', 'lga1700'] },
      { id: 'lga1700-b760-d5', name: 'Gigabyte B760M Gaming WiFi6E DDR5', socket: 'LGA1700', ddr: 'DDR5', tier: 2, price: 12000, spec: 'mATX · LGA1700 · DDR5 · WiFi 6E', keywords: ['b760', 'ddr5', 'lga1700'] },
      { id: 'lga1700-z790', name: 'MSI Z790 Gaming Plus WiFi', socket: 'LGA1700', ddr: 'DDR5', tier: 3, price: 23800, spec: 'ATX · LGA1700 · DDR5 · 4x M.2 Slots', keywords: ['z790', 'atx', 'lga1700'] },
      { id: 'am5-a620', name: 'MSI PRO A620M-E DDR5', socket: 'AM5', ddr: 'DDR5', tier: 1, price: 7800, spec: 'mATX · AM5 · DDR5 · M.2 NVMe', keywords: ['a620', 'am5'] },
      { id: 'am5-b650', name: 'MSI B650M Gaming WiFi', socket: 'AM5', ddr: 'DDR5', tier: 2, price: 10900, spec: 'mATX · AM5 · DDR5 · 2.5G LAN · WiFi', keywords: ['b650', 'wifi', 'am5'] },
      { id: 'am5-b650-atx', name: 'Gigabyte B650 Aorus Elite AX V2', socket: 'AM5', ddr: 'DDR5', tier: 3, price: 22529, spec: 'ATX · AM5 · PCIe 5.0 M.2 · Robust VRMs', keywords: ['aorus', 'b650 atx', 'b650', 'am5'] },
      { id: 'am5-x870', name: 'MSI X870 Gaming Plus WiFi', socket: 'AM5', ddr: 'DDR5', tier: 4, price: 29520, spec: 'ATX · AM5 · USB4 · PCIe 5.0 · WiFi 7', keywords: ['x870', 'x670', 'am5', 'tuf'] }
    ],

    ram: [
      { id: 'd4-8', name: '8GB (1×8GB) DDR4 3200MHz CL16', ddr: 'DDR4', gb: 8, price: 5400, spec: 'Single-channel · Expandable to 16GB', keywords: ['8gb', 'ddr4'] },
      { id: 'd4-16', name: '16GB (1×16GB) DDR4 3200MHz', ddr: 'DDR4', gb: 16, price: 10737, spec: 'ADATA U-DIMM · Add 2nd stick later', keywords: ['16gb', 'ddr4'] },
      { id: 'd4-32', name: '32GB DDR4 3200MHz U-DIMM', ddr: 'DDR4', gb: 32, price: 23166, spec: 'Dolgix Desktop RAM · Creator & Multi-tab', keywords: ['32gb', 'ddr4'] },
      { id: 'd5-16', name: '16GB (1×16GB) DDR5 5600MHz CL40', ddr: 'DDR5', gb: 16, price: 23600, spec: 'Starter DDR5 · Add 2nd stick later', keywords: ['16gb', 'ddr5'] },
      { id: 'd5-32', name: '32GB (2×16GB) DDR5 6000MHz', ddr: 'DDR5', gb: 32, price: 58663, spec: 'Dual-channel Kit · EXPO / XMP Ready', keywords: ['32gb', 'ddr5', '6000'] },
      { id: 'd5-64', name: '64GB (2×32GB) DDR5 6000MHz', ddr: 'DDR5', gb: 64, price: 166921, spec: 'Corsair Vengeance RGB RS · Pro / AI Kit', keywords: ['64gb', 'ddr5'] }
    ],

    storage: [
      { id: 'nvme-500', name: 'Crucial P3 Plus 500GB NVMe Gen4', tb: 0.5, price: 12980, spec: 'PCIe 4.0 · Fast OS & App Boot', keywords: ['500gb', '512gb', 'ssd'] },
      { id: 'nvme-1t', name: 'Crucial P3 Plus 1TB NVMe Gen4', tb: 1, price: 19999, spec: 'PCIe 4.0 · Up to 5,000 MB/s', keywords: ['1tb', 'ssd', 'nvme'] },
      { id: 'nvme-1t-pro', name: 'Samsung 990 PRO 1TB NVMe Gen4', tb: 1, price: 29299, spec: 'DRAM Cache · 7,450 MB/s Read', keywords: ['1tb pro', 'sn850x', 'samsung 990', '990 pro'] },
      { id: 'nvme-2t', name: 'Crucial P3 Plus 2TB NVMe Gen4', tb: 2, price: 32499, spec: 'PCIe 4.0 · Up to 5,000 MB/s · Spacious', keywords: ['2tb', 'nvme', 'ssd'] },
      { id: 'nvme-2t-pro', name: 'Samsung 990 PRO 2TB NVMe Gen4', tb: 2, price: 63499, spec: 'DRAM Cache · 7,450 MB/s · Studio Drive', keywords: ['990 pro', 'samsung', '2tb pro', 'sn850x 2tb'] },
      { id: 'nvme-4t', name: 'WD Black SN850X 4TB NVMe Gen4', tb: 4, price: 59000, spec: '4TB Flagship · Video Archives & LLMs', keywords: ['4tb', 'nvme'] }
    ],

    psu: [
      { id: 'psu-450', name: 'Cooler Master MWE 450W V2 Bronze', watts: 450, price: 3739, spec: '450W · 80+ Bronze · Non-Modular', keywords: ['450w'] },
      { id: 'psu-550', name: 'Cooler Master MWE 550W V3 ATX 3.1', watts: 550, price: 4630, spec: '550W · 80+ Bronze · ATX 3.1', keywords: ['550w'] },
      { id: 'psu-650', name: 'Cooler Master MWE 650W V3 ATX 3.1', watts: 650, price: 5499, spec: '650W · 80+ Bronze · ATX 3.1', keywords: ['650w'] },
      { id: 'psu-750', name: 'Cooler Master MWE 750W V2 Gold', watts: 750, price: 9999, spec: '750W · 80+ Gold · Fully Modular', keywords: ['750w', 'gold', 'modular', 'corsair'] },
      { id: 'psu-850', name: 'MSI MAG A850GL PCIE5 850W Gold', watts: 850, price: 12269, spec: '850W · 80+ Gold · 12V-2x6 · Modular', keywords: ['850w', 'gold', 'msi', 'corsair'] },
      { id: 'psu-1000', name: 'Corsair RM1000e 1000W Gold ATX 3.1', watts: 1000, price: 15999, spec: '1000W · Cybenetics Gold · Flagship Ready', keywords: ['1000w', '1kw'] }
    ],

    cooler: [
      { id: 'cool-stock', name: 'Included Box Air Cooler', maxTdp: 65, price: 0, spec: 'Included with 65W CPU · Zero extra cost', keywords: ['stock'] },
      { id: 'cool-ag400', name: 'DeepCool AG400 120mm Air Cooler', maxTdp: 120, price: 2000, spec: '4 Heatpipes · Quiet 120mm PWM Fan', keywords: ['ag400', 'air cooler', 'quiet'] },
      { id: 'cool-ak620', name: 'DeepCool AK620 Dual-Tower Cooler', maxTdp: 200, price: 5100, spec: 'Dual Tower · Brushed Aluminum Top', keywords: ['ak620', 'dual tower', 'noctua', 'quiet', 'air'] },
      { id: 'cool-aio240', name: 'DeepCool LE520 240mm ARGB AIO', maxTdp: 220, price: 5420, spec: '240mm Liquid · Clean Minimal Pump', keywords: ['240mm', 'aio', 'liquid'] },
      { id: 'cool-aio360', name: 'Arctic Liquid Freezer III Pro 360mm AIO', maxTdp: 300, price: 9879, spec: '360mm Liquid · VRM Fan · Top Thermals', keywords: ['360mm', 'aio', 'liquid', 'arctic'] }
    ],

    pcCase: [
      { id: 'case-budget', name: 'Ant Esports / Zebronics Airflow Mesh mATX', tier: 1, style: 'dark', price: 3000, spec: 'mATX · Perforated Front · Pre-installed Fans', keywords: ['budget case'] },
      { id: 'case-airflow', name: 'Antec CX800 ARGB Mid-Tower', tier: 2, style: 'dark', price: 5320, spec: 'Tempered Glass · High Airflow · ATX Ready', keywords: ['airflow', 'mesh'] },
      { id: 'case-white', name: 'Antec C3 ARGB White Mid-Tower', tier: 3, style: 'white', price: 8260, spec: 'Matte White · Clean Cable Channels', keywords: ['white', 'white build', 'nzxt'] },
      { id: 'case-compact', name: 'Lian Li A3-mATX Wood / Mesh Compact', tier: 3, style: 'compact', price: 8499, spec: 'Compact Footprint · Minimal Desk Presence', keywords: ['compact', 'small', 'sff', 'matx', 'lian li'] },
      { id: 'case-minimal', name: 'Corsair Frame 4000D RS ARGB', tier: 3, style: 'minimal', price: 8889, spec: 'Modular Studio Chassis · High Airflow', keywords: ['aesthetic', 'minimal', 'fractal', 'north', 'clean', 'corsair'] },
      { id: 'case-flagship', name: 'Antec C8 Aluminum Full-Tower', tier: 4, style: 'minimal', price: 14009, spec: 'Dual-Chamber Showcase · 360mm AIO Ready', keywords: ['o11', 'lian li', 'showcase', 'flagship'] }
    ]
  };

  /* ---------- Purpose Profiles ---------- */
  const PURPOSES = {
    gaming: {
      label: 'Gaming',
      short: 'Max FPS & smooth frame-times',
      archetype: (b) => b >= 320000 ? '4K Flagship Gaming Rig' : b >= 180000 ? '1440p High-Refresh Gaming Rig' : b >= 95000 ? '1080p Ultra Gaming Rig' : 'Entry Gaming Starter Rig',
      ratios: { gpu: 0.43, cpu: 0.17, mobo: 0.08, ram: 0.14, storage: 0.08, psu: 0.05, cooler: 0.02, pcCase: 0.03 },
      note: 'Prioritizes GPU headroom and gaming cache while keeping thermals and PSU margin healthy.'
    },
    creator: {
      label: 'Video Editing',
      short: 'Premiere, DaVinci & 3D renders',
      archetype: (b) => b >= 320000 ? '4K/8K Cinema Editing Workstation' : b >= 180000 ? 'Pro Creator & Render Studio' : b >= 95000 ? '1080p/4K Content Creator Rig' : 'Starter Editing & Creator PC',
      ratios: { gpu: 0.30, cpu: 0.22, mobo: 0.08, ram: 0.17, storage: 0.11, psu: 0.05, cooler: 0.04, pcCase: 0.03 },
      note: 'Balances multi-core CPU speed, high-capacity RAM, fast Gen4 NVMe scratch storage, and CUDA/encoder acceleration.'
    },
    coding: {
      label: 'Coding & AI/ML',
      short: 'Dev environments & local LLMs',
      archetype: (b) => b >= 320000 ? 'Local AI & Engineering Workstation' : b >= 180000 ? 'CUDA Dev & Machine Learning Rig' : b >= 95000 ? 'Full-Stack Dev & AI Starter' : 'Clean Coding & CS Rig',
      ratios: { gpu: 0.33, cpu: 0.20, mobo: 0.08, ram: 0.17, storage: 0.10, psu: 0.05, cooler: 0.035, pcCase: 0.035 },
      note: 'Favors NVIDIA VRAM when AI/ML fits the budget, paired with responsive CPUs, generous RAM, and fast NVMe storage.'
    },
    streaming: {
      label: 'Streaming + Play',
      short: 'Gaming + OBS encoding smoothly',
      archetype: (b) => b >= 320000 ? 'Broadcast-Grade Streaming Rig' : b >= 180000 ? 'Dual-Workload Stream & Play PC' : b >= 95000 ? '1080p60 Streaming Setup' : 'Entry Stream-Ready Build',
      ratios: { gpu: 0.38, cpu: 0.19, mobo: 0.08, ram: 0.14, storage: 0.09, psu: 0.05, cooler: 0.035, pcCase: 0.035 },
      note: 'Combines hardware AV1/NVENC encoding with multi-core headroom so live streams never stutter your frame rates.'
    },
    office: {
      label: 'Office & Study',
      short: 'Quiet, fast & power-efficient',
      archetype: (b) => b >= 120000 ? 'Whisper-Quiet Executive Desk PC' : b >= 75000 ? 'Modern Multitasking Workstation' : 'Crisp Everyday Productivity PC',
      ratios: { gpu: 0.05, cpu: 0.27, mobo: 0.14, ram: 0.20, storage: 0.18, psu: 0.07, cooler: 0.03, pcCase: 0.06 },
      note: 'Skips unnecessary discrete graphics to maximize SSD speed, memory, quiet thermals, and long-term reliability.'
    },
    balanced: {
      label: 'All-Rounder',
      short: 'Smart everyday value everywhere',
      archetype: (b) => b >= 320000 ? 'Flagship Hybrid Studio & Gaming PC' : b >= 180000 ? 'Sweet-Spot Hybrid Workstation' : b >= 95000 ? 'Balanced Home & Gaming Build' : 'Smart Value All-Rounder PC',
      ratios: { gpu: 0.35, cpu: 0.20, mobo: 0.09, ram: 0.15, storage: 0.09, psu: 0.05, cooler: 0.03, pcCase: 0.04 },
      note: 'Well-rounded price-to-performance split ready for gaming, editing, coding, and daily productivity alike.'
    }
  };

  const OVERRIDES_KEY = 'pctech_price_overrides_v1';
  const STORES = {
    INR: [
      { name: 'Amazon.in', url: (q) => `https://www.amazon.in/s?k=${q}` },
      { name: 'Flipkart', url: (q) => `https://www.flipkart.com/search?q=${q}` },
      { name: 'MDComputers', url: (q) => `https://mdcomputers.in/?route=product/search&search=${q}` },
      { name: 'Vedant', url: (q) => `https://www.vedantcomputers.com/index.php?route=product/search&search=${q}` },
      { name: 'PrimeABGB', url: (q) => `https://www.primeabgb.com/?s=${q}&post_type=product` }
    ],
    USD: [
      { name: 'Amazon', url: (q) => `https://www.amazon.com/s?k=${q}` },
      { name: 'Newegg', url: (q) => `https://www.newegg.com/p/pl?d=${q}` },
      { name: 'B&H', url: (q) => `https://www.bhphotovideo.com/c/search?q=${q}` },
      { name: 'PCPartPicker', url: (q) => `https://pcpartpicker.com/search/?q=${q}` }
    ],
    EUR: [
      { name: 'Amazon.de', url: (q) => `https://www.amazon.de/s?k=${q}` },
      { name: 'Alternate', url: (q) => `https://www.alternate.de/listing.xhtml?q=${q}` },
      { name: 'PCPartPicker EU', url: (q) => `https://de.pcpartpicker.com/search/?q=${q}` }
    ]
  };

  function loadPriceOverrides() {
    try {
      const raw = localStorage.getItem(OVERRIDES_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function savePriceOverrides(overrides) {
    try {
      localStorage.setItem(OVERRIDES_KEY, JSON.stringify(overrides));
    } catch { /* ignore storage restrictions */ }
  }

  /* ---------- Currency Formatting ---------- */
  const state = {
    currency: 'INR',
    budgetInr: 125000,
    purpose: 'gaming',
    suggestion: '',
    currentBuild: null,
    locks: {},
    editPrices: false,
    priceOverrides: loadPriceOverrides()
  };

  function getPrice(part) {
    if (!part) return 0;
    const custom = state.priceOverrides[part.id];
    return typeof custom === 'number' && custom >= 0 ? custom : part.price;
  }

  function hasCustomPrice(part) {
    return Boolean(part && typeof state.priceOverrides[part.id] === 'number');
  }

  function getSearchQuery(part) {
    return encodeURIComponent(
      part.name
        .split('/')[0]
        .replace(/\(.*?\)/g, '')
        .replace(/\bCL\d+(?:\/\d+)?\b/gi, '')
        .replace(/\s+/g, ' ')
        .trim()
    );
  }

  function buildStoreLinks(part) {
    if (!part || part.id === 'igpu-only' || part.id === 'cool-stock') return '';
    const q = getSearchQuery(part);
    const list = STORES[state.currency] || STORES.INR;
    const links = list.map(st =>
      `<a class="part-store-link" href="${st.url(q)}" target="_blank" rel="noopener noreferrer">${escapeHtml(st.name)}</a>`
    ).join('');
    return `<div class="part-stores"><span class="part-stores-label">Check price:</span>${links}</div>`;
  }

  function formatMoney(inr, currency = state.currency) {
    const cfg = CURRENCIES[currency] || CURRENCIES.INR;
    const val = Math.round(inr / cfg.rate);
    return cfg.symbol + val.toLocaleString(cfg.locale);
  }

  function formatPreset(inr) {
    if (state.currency !== 'INR') {
      const cfg = CURRENCIES[state.currency] || CURRENCIES.USD;
      const val = Math.round((inr / cfg.rate) / 50) * 50;
      return cfg.symbol + val.toLocaleString(cfg.locale);
    }
    if (inr >= 100000) {
      const lakh = inr / 100000;
      return '₹' + (Number.isInteger(lakh) ? lakh : lakh.toFixed(1)) + 'L';
    }
    return '₹' + Math.round(inr / 1000) + 'k';
  }

  /* ---------- Suggestion Parser ---------- */
  function parseSuggestions(raw) {
    const text = (raw || '').trim().toLowerCase();
    const result = {
      locked: {},
      prefs: {
        cpuBrand: null,
        gpuBrand: null,
        style: null,
        quiet: false,
        platform: null
      },
      unmatched: []
    };
    if (!text) return result;

    const tokens = text.split(/[,;\n+]+/).map(t => t.trim()).filter(Boolean);

    function findBestMatch(list, token) {
      let best = null;
      let bestScore = 0;
      for (const item of list) {
        let s = 0;
        const nameLower = item.name.toLowerCase();
        if (nameLower.includes(token)) s = Math.max(s, 95 + token.length);
        for (const kw of item.keywords || []) {
          if (token === kw) s = Math.max(s, 100 + kw.length);
          else if (token.includes(kw)) s = Math.max(s, 60 + kw.length * 2);
        }
        if (s > bestScore) {
          bestScore = s;
          best = item;
        }
      }
      return bestScore >= 60 ? best : null;
    }

    for (const token of tokens) {
      let matched = false;

      // Bare platform keywords should guide platform choice, not lock an entry-tier CPU
      const isBarePlatform = /^(am5|am4|lga\s?1700|amd|intel|ryzen|nvidia|radeon|rtx|rx|cuda)$/.test(token);

      // Check high-priority exact/fuzzy hardware categories
      const gpuMatch = !isBarePlatform ? findBestMatch(DB.gpu, token) : null;
      if (gpuMatch && !token.includes('gb ram') && !token.includes('ddr') && !token.includes('ryzen') && !token.includes('intel')) {
        result.locked.gpu = gpuMatch;
        matched = true;
      }

      const cpuMatch = !isBarePlatform ? findBestMatch(DB.cpu, token) : null;
      if (cpuMatch && !gpuMatch) {
        result.locked.cpu = cpuMatch;
        matched = true;
      } else if (cpuMatch && (token.includes('ryzen') || token.includes('core') || token.includes('i3') || token.includes('i5') || token.includes('i7') || token.includes('x3d'))) {
        result.locked.cpu = cpuMatch;
        matched = true;
      }

      // RAM cues
      if (/(8|16|32|64)\s*gb/.test(token) && (token.includes('ram') || token.includes('ddr') || token.includes('memory') || (!gpuMatch && !token.includes('vram')))) {
        const gb = parseInt(token.match(/(8|16|32|64)\s*gb/)[1], 10);
        const wantD4 = token.includes('ddr4');
        const wantD5 = token.includes('ddr5');
        const ramPref = DB.ram.find(r => r.gb === gb && (wantD4 ? r.ddr === 'DDR4' : wantD5 ? r.ddr === 'DDR5' : r.ddr === 'DDR5')) || DB.ram.find(r => r.gb === gb);
        if (ramPref) {
          result.locked.ram = ramPref;
          if (wantD4) result.prefs.ddr = 'DDR4';
          if (wantD5) result.prefs.ddr = 'DDR5';
          matched = true;
        }
      }

      // Storage cues
      if (/(500|512)\s*gb|1\s*tb|2\s*tb|4\s*tb|nvme|samsung 990|sn850x/.test(token)) {
        const sm = findBestMatch(DB.storage, token);
        if (sm) {
          result.locked.storage = sm;
          matched = true;
        }
      }

      // PSU cues
      if (/(450|550|650|750|850|1000)\s*w|modular|corsair rm/.test(token)) {
        const pm = findBestMatch(DB.psu, token);
        if (pm) {
          result.locked.psu = pm;
          matched = true;
        }
      }

      // Cooler cues
      if (/aio|liquid|360mm|240mm|ak620|ag400|cooler/.test(token)) {
        const cm = findBestMatch(DB.cooler, token);
        if (cm) {
          result.locked.cooler = cm;
          matched = true;
        }
      }

      // Case / Style cues
      if (/white/.test(token)) { result.prefs.style = 'white'; matched = true; }
      if (/compact|small|sff|matx/.test(token)) { result.prefs.style = 'compact'; matched = true; }
      if (/minimal|aesthetic|fractal|north|clean/.test(token)) { result.prefs.style = 'minimal'; matched = true; }
      if (/quiet|silent/.test(token)) { result.prefs.quiet = true; matched = true; }
      const caseMatch = findBestMatch(DB.pcCase, token);
      if (caseMatch && !matched) { result.locked.pcCase = caseMatch; matched = true; }

      // Motherboard cues
      if (/b550|b650|b760|z790|x870|x670|a620|a520|h610/.test(token)) {
        const mm = findBestMatch(DB.mobo, token);
        if (mm) { result.locked.mobo = mm; matched = true; }
      }

      // Brand/Platform preferences
      if (/\bam5\b/.test(token)) { result.prefs.platform = 'AM5'; matched = true; }
      if (/\bam4\b/.test(token)) { result.prefs.platform = 'AM4'; matched = true; }
      if (/\blga1700\b|\blga\s*1700\b/.test(token)) { result.prefs.platform = 'LGA1700'; matched = true; }
      if (/\bamd\b|\bryzen\b/.test(token) && !result.locked.cpu) { result.prefs.cpuBrand = 'AMD'; matched = true; }
      if (/\bintel\b/.test(token) && !result.locked.cpu) { result.prefs.cpuBrand = 'Intel'; matched = true; }
      if (/\bnvidia\b|\brtx\b|\bcuda\b/.test(token) && !result.locked.gpu) { result.prefs.gpuBrand = 'NVIDIA'; matched = true; }
      if (/\bradeon\b|\brx\b/.test(token) && !result.locked.gpu) { result.prefs.gpuBrand = 'AMD'; matched = true; }

      if (!matched) {
        result.unmatched.push(token);
      }
    }

    return result;
  }

  function pickClosestUnder(list, targetPrice, fallbackFirst = true) {
    if (!list.length) return null;
    const sorted = [...list].sort((a, b) => getPrice(a) - getPrice(b));
    let pick = null;
    for (const item of sorted) {
      if (getPrice(item) <= targetPrice * 1.03) pick = item;
    }
    return pick || (fallbackFirst ? sorted[0] : sorted[sorted.length - 1]);
  }

  /* ---------- Core Build Generator ---------- */
  function generateBuild(budgetInr, purposeKey, rawSuggestion) {
    const profile = PURPOSES[purposeKey] || PURPOSES.balanced;
    const parsed = parseSuggestions(rawSuggestion);
    const alerts = [];
    const lockedFlags = {};

    let remaining = budgetInr;
    const chosen = {};

    // Mark user locked items first
    for (const [k, part] of Object.entries(parsed.locked)) {
      chosen[k] = part;
      lockedFlags[k] = true;
      remaining -= getPrice(part);
    }

    // Track platform preference from locks
    let requiredSocket = chosen.mobo ? chosen.mobo.socket : (chosen.cpu ? chosen.cpu.socket : parsed.prefs.platform || null);
    let requiredDdr = chosen.mobo ? chosen.mobo.ddr : (chosen.ram ? chosen.ram.ddr : parsed.prefs.ddr || null);

    // Handle impossible CPU + Mobo combo if user locked both
    if (chosen.cpu && chosen.mobo && chosen.cpu.socket !== chosen.mobo.socket) {
      alerts.push({
        type: 'warn',
        tag: 'Mismatch',
        text: `${chosen.cpu.name} (${chosen.cpu.socket}) doesn't fit ${chosen.mobo.name} (${chosen.mobo.socket}). We swapped the motherboard to a compatible ${chosen.cpu.socket} board.`
      });
      requiredSocket = chosen.cpu.socket;
      delete chosen.mobo;
      delete lockedFlags.mobo;
      remaining = budgetInr - Object.values(chosen).reduce((s, p) => s + getPrice(p), 0);
    }

    // Handle Office & Study GPU decision
    const isOffice = purposeKey === 'office';
    if (!chosen.gpu && isOffice && budgetInr < 145000 && !parsed.prefs.gpuBrand) {
      chosen.gpu = DB.gpu.find(g => g.id === 'igpu-only');
    }

    // Calculate dynamic pool ratio for unlocked categories
    const unlockedKeys = Object.keys(profile.ratios).filter(k => !chosen[k]);
    const unlockedRatioSum = unlockedKeys.reduce((s, k) => s + profile.ratios[k], 0) || 1;
    const allocBudget = (key) => {
      if (remaining <= 8000) return budgetInr * profile.ratios[key] * 0.55;
      return remaining * (profile.ratios[key] / unlockedRatioSum);
    };

    // 1. Pick CPU (respecting socket, brand, iGPU need for office)
    if (!chosen.cpu) {
      let pool = [...DB.cpu];
      if (requiredSocket) pool = pool.filter(c => c.socket === requiredSocket);
      if (requiredDdr === 'DDR4') pool = pool.filter(c => c.ddr === 'DDR4' || c.socket === 'LGA1700');
      if (requiredDdr === 'DDR5') pool = pool.filter(c => c.ddr === 'DDR5');
      if (parsed.prefs.cpuBrand === 'AMD') {
        const amdPool = pool.filter(c => c.name.includes('AMD'));
        if (amdPool.length) pool = amdPool;
      } else if (parsed.prefs.cpuBrand === 'Intel') {
        const intelPool = pool.filter(c => c.name.includes('Intel'));
        if (intelPool.length) pool = intelPool;
      }
      if (chosen.gpu && chosen.gpu.id === 'igpu-only') {
        const igpuPool = pool.filter(c => c.igpu);
        if (igpuPool.length) pool = igpuPool;
      }
      chosen.cpu = pickClosestUnder(pool, allocBudget('cpu'));
      requiredSocket = chosen.cpu.socket;
      requiredDdr = requiredDdr || chosen.cpu.ddr;
    } else {
      requiredSocket = chosen.cpu.socket;
      requiredDdr = requiredDdr || chosen.cpu.ddr;
    }

    // Enforce DDR compatibility if user locked DDR4 RAM with AM5 CPU
    if (chosen.ram && chosen.cpu.socket === 'AM5' && chosen.ram.ddr === 'DDR4') {
      alerts.push({
        type: 'warn',
        tag: 'Auto-Fix',
        text: `${chosen.cpu.name} (AM5) requires DDR5 memory. Upgraded your ${chosen.ram.gb}GB RAM selection to DDR5.`
      });
      chosen.ram = DB.ram.find(r => r.ddr === 'DDR5' && r.gb === Math.max(16, chosen.ram.gb)) || DB.ram.find(r => r.id === 'd5-32');
      requiredDdr = 'DDR5';
    }

    // 2. Pick GPU
    if (!chosen.gpu) {
      let pool = DB.gpu.filter(g => g.id !== 'igpu-only');
      if (purposeKey === 'coding' && !parsed.prefs.gpuBrand && allocBudget('gpu') >= 35000) {
        pool = pool.filter(g => g.brand === 'NVIDIA');
      }
      if (parsed.prefs.gpuBrand) {
        const bPool = pool.filter(g => g.brand === parsed.prefs.gpuBrand);
        if (bPool.length) pool = bPool;
      }
      if (allocBudget('gpu') < 22000 && chosen.cpu.igpu) {
        chosen.gpu = DB.gpu.find(g => g.id === 'igpu-only');
      } else {
        chosen.gpu = pickClosestUnder(pool, allocBudget('gpu'));
      }
    }

    // Guarantee display output if iGPU-only ended up on an F-series CPU
    if (chosen.gpu.id === 'igpu-only' && !chosen.cpu.igpu) {
      const replacement = DB.cpu.find(c => c.socket === chosen.cpu.socket && c.igpu);
      if (replacement) {
        alerts.push({
          type: 'info',
          tag: 'Display Output',
          text: `Switched CPU to ${replacement.name} so you have built-in integrated graphics without a dedicated GPU.`
        });
        chosen.cpu = replacement;
      } else {
        chosen.gpu = DB.gpu.find(g => g.id === 'rtx-3050');
      }
    }

    // 3. Pick Motherboard (strictly matched by socket & DDR)
    if (!chosen.mobo) {
      let pool = DB.mobo.filter(m => m.socket === chosen.cpu.socket);
      const ddrPool = pool.filter(m => !requiredDdr || m.ddr === requiredDdr);
      if (ddrPool.length) pool = ddrPool;
      chosen.mobo = pickClosestUnder(pool, allocBudget('mobo'));
      requiredDdr = chosen.mobo.ddr;
    }

    // 4. Pick RAM (strictly matched to motherboard DDR)
    if (!chosen.ram) {
      const pool = DB.ram.filter(r => r.ddr === chosen.mobo.ddr);
      chosen.ram = pickClosestUnder(pool, allocBudget('ram'));
      if ((purposeKey === 'creator' || purposeKey === 'coding') && chosen.ram.gb < 32 && budgetInr >= 175000) {
        const up = pool.find(r => r.gb === 32);
        if (up) chosen.ram = up;
      }
    }

    // 5. Pick Storage
    if (!chosen.storage) {
      chosen.storage = pickClosestUnder(DB.storage, allocBudget('storage'));
      if (budgetInr >= 95000 && chosen.storage.tb < 1) {
        chosen.storage = DB.storage.find(s => s.id === 'nvme-1t');
      }
    }

    // 6. Pick Cooler (strictly enough TDP headroom)
    if (!chosen.cooler) {
      let minTdp = chosen.cpu.tdp;
      let pool = DB.cooler.filter(c => c.maxTdp >= minTdp);
      if (parsed.prefs.quiet) {
        const qPool = pool.filter(c => c.id !== 'cool-stock');
        if (qPool.length) pool = qPool;
      }
      if (chosen.cpu.tdp <= 65 && budgetInr < 105000 && !parsed.prefs.quiet) {
        chosen.cooler = DB.cooler.find(c => c.id === 'cool-stock');
      } else {
        const nonStock = pool.filter(c => c.id !== 'cool-stock');
        chosen.cooler = pickClosestUnder(nonStock.length ? nonStock : pool, Math.max(1950, allocBudget('cooler')));
      }
    }

    // 7. Pick PSU (strict wattage headroom >= 1.38x estimated system load)
    const estWatts = Math.round((chosen.cpu.tdp + chosen.gpu.tdp + 85) * 1.1);
    const minPsuWatts = Math.ceil((estWatts * 1.38) / 50) * 50;
    if (!chosen.psu) {
      let pool = DB.psu.filter(p => p.watts >= minPsuWatts);
      if (!pool.length) pool = [DB.psu[DB.psu.length - 1]];
      chosen.psu = pickClosestUnder(pool, Math.max(getPrice(pool[0]), allocBudget('psu')));
    } else if (chosen.psu.watts < minPsuWatts) {
      alerts.push({
        type: 'warn',
        tag: 'Power Margin',
        text: `Your suggested ${chosen.psu.watts}W PSU is tight for an estimated ${estWatts}W load. We recommend at least ${minPsuWatts}W for safe headroom.`
      });
    }

    // 8. Pick Case
    if (!chosen.pcCase) {
      let pool = [...DB.pcCase];
      if (parsed.prefs.style) {
        const styled = pool.filter(c => c.style === parsed.prefs.style);
        if (styled.length) pool = styled;
      }
      chosen.pcCase = pickClosestUnder(pool, allocBudget('pcCase'));
      if (chosen.cooler.id === 'cool-aio360' && chosen.pcCase.tier < 3) {
        chosen.pcCase = DB.pcCase.find(c => c.id === 'case-minimal');
      }
    }

    // 9. Smart Budget Trim Pass: step down unlocked parts if total creeps above target budget
    const trimOrder = ['gpu', 'pcCase', 'storage', 'cooler', 'mobo', 'ram', 'cpu'];
    const currentSum = () => Object.values(chosen).reduce((s, p) => s + getPrice(p), 0);
    let safety = 0;
    while (currentSum() > budgetInr * 1.03 && safety < 16) {
      safety++;
      let trimmed = false;
      for (const slot of trimOrder) {
        if (lockedFlags[slot]) continue;
        const curr = chosen[slot];
        const currPrice = getPrice(curr);
        let candidates = [];
        if (slot === 'gpu') candidates = DB.gpu.filter(g => getPrice(g) < currPrice && (g.id !== 'igpu-only' || chosen.cpu.igpu));
        else if (slot === 'cpu') candidates = DB.cpu.filter(c => c.socket === chosen.mobo.socket && getPrice(c) < currPrice && (chosen.gpu.id !== 'igpu-only' || c.igpu));
        else if (slot === 'mobo') candidates = DB.mobo.filter(m => m.socket === chosen.cpu.socket && m.ddr === chosen.ram.ddr && getPrice(m) < currPrice);
        else if (slot === 'ram') candidates = DB.ram.filter(r => r.ddr === chosen.mobo.ddr && getPrice(r) < currPrice);
        else if (slot === 'cooler') candidates = DB.cooler.filter(c => c.maxTdp >= chosen.cpu.tdp && getPrice(c) < currPrice);
        else if (slot === 'pcCase') candidates = DB.pcCase.filter(c => getPrice(c) < currPrice && (!parsed.prefs.style || c.style === parsed.prefs.style));
        else candidates = DB[slot].filter(item => getPrice(item) < currPrice);

        if (candidates.length) {
          // Pick the highest-priced step strictly below current so we don't plummet unnecessarily
          candidates.sort((a, b) => getPrice(b) - getPrice(a));
          chosen[slot] = candidates[0];
          trimmed = true;
          break;
        }
      }
      if (!trimmed) break;
    }

    // Informative alerts for suggested parts & budget fit
    const total = currentSum();
    const lockedCount = Object.keys(lockedFlags).length;

    if (lockedCount > 0) {
      const names = Object.keys(lockedFlags).map(k => chosen[k].name).join(', ');
      alerts.unshift({
        type: 'info',
        tag: 'Custom Lock',
        text: `Locked in your suggestion: ${names}. Supporting components are matched for socket, DDR, and wattage compatibility.`
      });
    }

    if (total > budgetInr * 1.07) {
      alerts.push({
        type: 'warn',
        tag: 'Over Budget',
        text: `Estimated total is ${formatMoney(total - budgetInr)} above your budget${lockedCount ? ' largely due to your suggested part(s)' : ''}. Try swapping one tier below in the table or increasing your budget slightly.`
      });
    }

    if (parsed.unmatched.length) {
      alerts.push({
        type: 'info',
        tag: 'Note',
        text: `Couldn't match "${parsed.unmatched.join(', ')}" directly in our quick catalog—use the Swap dropdowns below to dial in a specific model.`
      });
    }

    if (chosen.cpu.id === 'r7-7800x3d' || chosen.cpu.id === 'r7-9800x3d') {
      if (getPrice(chosen.gpu) < 58000 && chosen.gpu.id !== 'igpu-only') {
        alerts.push({
          type: 'warn',
          tag: 'Balance Tip',
          text: `Your CPU is much stronger than the paired GPU for gaming. Consider stepping down to a Ryzen 5 7600 to unlock a faster graphics card.`
        });
      }
    }

    return {
      parts: chosen,
      lockedFlags,
      alerts,
      purposeKey,
      budgetInr,
      archetype: profile.archetype(total),
      note: profile.note
    };
  }

  /* ---------- Compute Telemetry & Analytics ---------- */
  function computeMetrics(build) {
    const p = build.parts;
    const total = Object.values(p).reduce((s, item) => s + getPrice(item), 0);
    const estWatts = Math.round((p.cpu.tdp + p.gpu.tdp + 85) * 1.1);
    const psuLoadPct = Math.min(99, Math.round((estWatts / p.psu.watts) * 100));

    const ramBonus = p.ram.gb >= 64 ? 10 : p.ram.gb >= 32 ? 6 : p.ram.gb >= 16 ? 2 : -6;
    const storageBonus = p.storage.tb >= 2 ? 6 : p.storage.tb >= 1 ? 3 : 0;

    const clamp = (n) => Math.max(12, Math.min(99, Math.round(n)));
    const g1080 = clamp(p.gpu.score.g1080 * 0.78 + p.cpu.score.game * 0.22);
    const g1440 = clamp(p.gpu.score.g1440 * 0.85 + p.cpu.score.game * 0.15);
    const editing = clamp(p.cpu.score.multi * 0.48 + p.gpu.score.render * 0.36 + ramBonus + storageBonus);
    const dev = clamp(p.cpu.score.multi * 0.55 + p.gpu.score.ai * 0.28 + ramBonus + storageBonus);
    const upgradePath = p.cpu.socket === 'AM5' ? 96 : p.cpu.socket === 'LGA1700' ? (p.mobo.ddr === 'DDR5' ? 76 : 64) : 54;

    const alloc = [
      { label: 'GPU', value: getPrice(p.gpu), color: '#5CC4CE' },
      { label: 'CPU', value: getPrice(p.cpu), color: '#E8A87C' },
      { label: 'Platform (Mobo)', value: getPrice(p.mobo), color: '#87B2C4' },
      { label: 'RAM + SSD', value: getPrice(p.ram) + getPrice(p.storage), color: '#CBE4E7' },
      { label: 'PSU / Cool / Case', value: getPrice(p.psu) + getPrice(p.cooler) + getPrice(p.pcCase), color: '#5A6D75' }
    ];

    return { total, estWatts, psuLoadPct, g1080, g1440, editing, dev, upgradePath, alloc };
  }

  /* ---------- Compatible Swap Options per Slot ---------- */
  function getSwapOptions(key, build) {
    const p = build.parts;
    switch (key) {
      case 'cpu':
        return DB.cpu;
      case 'gpu':
        return DB.gpu;
      case 'mobo':
        return DB.mobo.filter(m => m.socket === p.cpu.socket);
      case 'ram':
        return DB.ram.filter(r => r.ddr === p.mobo.ddr);
      case 'storage':
        return DB.storage;
      case 'psu':
        return DB.psu;
      case 'cooler':
        return DB.cooler;
      case 'pcCase':
        return DB.pcCase;
      default:
        return [];
    }
  }

  /* ---------- Render PC Build Output ---------- */
  const PART_META = [
    { key: 'cpu', label: 'CPU', why: (p) => p.igpu ? 'Includes integrated graphics backup' : 'Focused pure compute value' },
    { key: 'gpu', label: 'GPU', why: (p) => p.vram ? `${p.vram}GB VRAM for modern workloads` : 'Saves budget for core platform' },
    { key: 'mobo', label: 'Motherboard', why: (p) => `Matched ${p.socket} · ${p.ddr} platform` },
    { key: 'ram', label: 'Memory', why: (p) => `${p.gb}GB ${p.ddr} dual-band headroom` },
    { key: 'storage', label: 'Storage', why: (p) => 'Fast Gen4 NVMe boot & project loads' },
    { key: 'psu', label: 'Power Supply', why: (p) => `${p.watts}W rated for stable headroom` },
    { key: 'cooler', label: 'Cooler', why: (p) => getPrice(p) === 0 ? 'Included box cooler saves budget' : `Rated up to ${p.maxTdp}W TDP` },
    { key: 'pcCase', label: 'Case', why: (p) => 'High-airflow clean cable layout' }
  ];

  function updateSummaryAndAnalytics(build) {
    const m = computeMetrics(build);
    document.getElementById('buildTotal').textContent = formatMoney(m.total);

    const deltaEl = document.getElementById('buildDelta');
    const diff = build.budgetInr - m.total;
    if (diff >= 0) {
      deltaEl.textContent = `${formatMoney(diff)} under budget`;
      deltaEl.className = 'build-delta under';
    } else {
      deltaEl.textContent = `${formatMoney(Math.abs(diff))} over budget`;
      deltaEl.className = 'build-delta over';
    }

    // Budget Allocation Stacked Bar
    document.getElementById('allocBar').innerHTML = m.alloc.map(a => {
      const pct = m.total > 0 ? Math.max(0, (a.value / m.total) * 100) : 0;
      return `<div class="alloc-seg" style="width:${pct.toFixed(1)}%;background:${a.color}" title="${a.label}: ${Math.round(pct)}%"></div>`;
    }).join('');

    document.getElementById('allocLegend').innerHTML = m.alloc.map(a => {
      const pct = m.total > 0 ? Math.round((a.value / m.total) * 100) : 0;
      return `
        <div class="alloc-item">
          <span class="alloc-item-left"><span class="alloc-dot" style="background:${a.color}"></span>${a.label}</span>
          <span class="alloc-pct">${pct}%</span>
        </div>
      `;
    }).join('');

    // Refresh share % tags next to each row without tearing down focused inputs
    document.querySelectorAll('#partsRows .part-share').forEach(span => {
      const part = build.parts[span.dataset.slot];
      const share = m.total > 0 ? Math.round((getPrice(part) / m.total) * 100) : 0;
      span.textContent = `${share}% of build`;
    });

    // Manage Prices toolbar state
    const resetPricesBtn = document.getElementById('resetPricesBtn');
    const toggleBtn = document.getElementById('togglePriceEditBtn');
    if (resetPricesBtn) resetPricesBtn.hidden = Object.keys(state.priceOverrides).length === 0;
    if (toggleBtn) {
      toggleBtn.classList.toggle('active', state.editPrices);
      toggleBtn.setAttribute('aria-pressed', String(state.editPrices));
      toggleBtn.textContent = state.editPrices ? 'Done Editing' : 'Manage Prices';
    }

    // Pre-fill Mailto action with current build
    const emailBtn = document.getElementById('emailBuildBtn');
    const subject = encodeURIComponent(`PC Build Review Request — ${formatMoney(build.budgetInr)} (${PURPOSES[build.purposeKey].label})`);
    const body = encodeURIComponent(formatBuildText(build, m));
    emailBtn.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    return m;
  }

  function renderBuild() {
    const build = state.currentBuild;
    if (!build) return;
    const m = computeMetrics(build);
    const cfg = CURRENCIES[state.currency] || CURRENCIES.INR;

    document.getElementById('buildArchetype').textContent = `${PURPOSES[build.purposeKey].label} · ${build.parts.cpu.socket} / ${build.parts.mobo.ddr}`;
    document.getElementById('buildTitle').textContent = build.archetype;
    document.getElementById('buildNote').textContent = build.note;

    // Alerts
    const alertsEl = document.getElementById('buildAlerts');
    alertsEl.innerHTML = build.alerts.map(a => `
      <div class="build-alert ${a.type}">
        <span class="build-alert-tag">${escapeHtml(a.tag)}</span>
        <span>${escapeHtml(a.text)}</span>
      </div>
    `).join('');

    // Telemetry
    document.getElementById('telCompat').textContent = `${build.parts.cpu.socket} · ${build.parts.mobo.ddr} Verified`;
    document.getElementById('telWatts').textContent = `~${m.estWatts}W / ${build.parts.psu.watts}W (${m.psuLoadPct}%)`;
    const psuBar = document.getElementById('psuMeterFill');
    psuBar.style.width = `${m.psuLoadPct}%`;
    psuBar.style.background = m.psuLoadPct > 85 ? 'var(--copper)' : 'var(--cyan)';
    document.getElementById('telPlatform').textContent = build.parts.cpu.socket === 'AM5' ? 'High (AM5 Zen 4/5+)' : build.parts.cpu.socket === 'LGA1700' ? 'Moderate (LGA1700)' : 'Mature Value (AM4)';

    // Parts list
    const listEl = document.getElementById('partsRows');
    listEl.innerHTML = PART_META.map(meta => {
      const part = build.parts[meta.key];
      const effPrice = getPrice(part);
      const displayVal = Math.round(effPrice / cfg.rate);
      const share = m.total > 0 ? Math.round((effPrice / m.total) * 100) : 0;
      const isLocked = Boolean(build.lockedFlags[meta.key]);
      const isCustom = hasCustomPrice(part);
      const options = getSwapOptions(meta.key, build);
      const canEdit = part.id !== 'igpu-only';
      return `
        <div class="part-row">
          <div class="part-cat">${meta.label}</div>
          <div class="part-main">
            <div class="part-name-line">
              <span class="part-name">${escapeHtml(part.name)}</span>
              ${isLocked ? '<span class="part-badge">Your Pick</span>' : ''}
              ${isCustom ? '<span class="part-badge custom">Custom Price</span>' : ''}
            </div>
            <div class="part-spec">${escapeHtml(part.spec)}</div>
            <div class="part-why">${escapeHtml(isLocked ? 'Locked from your suggestion' : meta.why(part))}</div>
            ${buildStoreLinks(part)}
          </div>
          <select class="part-swap-select" data-slot="${meta.key}" aria-label="Swap ${meta.label}">
            ${options.map(opt => `<option value="${opt.id}" ${opt.id === part.id ? 'selected' : ''}>${escapeHtml(truncate(opt.name, 26))} (${formatMoney(getPrice(opt))})</option>`).join('')}
          </select>
          <div class="part-price">
            ${state.editPrices && canEdit
              ? `<div class="price-edit-wrap"><span class="price-edit-sym">${cfg.symbol}</span><input type="number" class="price-edit-input" data-part-id="${part.id}" data-slot="${meta.key}" min="0" step="${state.currency === 'INR' ? 100 : 1}" value="${displayVal}" aria-label="Custom price for ${escapeHtml(part.name)}" /></div>`
              : `<strong>${effPrice === 0 ? 'Included' : formatMoney(effPrice)}</strong>`}
            <span class="part-share" data-slot="${meta.key}">${share}% of build</span>
          </div>
        </div>
      `;
    }).join('');

    // Wire swap selectors
    listEl.querySelectorAll('.part-swap-select').forEach(sel => {
      sel.addEventListener('change', (e) => {
        const slot = e.target.dataset.slot;
        const picked = DB[slot].find(item => item.id === e.target.value);
        if (!picked) return;
        build.parts[slot] = picked;
        build.lockedFlags[slot] = true;
        // Keep motherboard & RAM consistent on CPU/mobo manual swaps
        if (slot === 'cpu' && build.parts.mobo.socket !== picked.socket) {
          build.parts.mobo = DB.mobo.find(mb => mb.socket === picked.socket && mb.ddr === picked.ddr) || DB.mobo.find(mb => mb.socket === picked.socket);
          if (build.parts.ram.ddr !== build.parts.mobo.ddr) {
            build.parts.ram = DB.ram.find(r => r.ddr === build.parts.mobo.ddr && r.gb >= 16) || DB.ram.find(r => r.ddr === build.parts.mobo.ddr);
          }
        }
        if (slot === 'mobo' && build.parts.ram.ddr !== picked.ddr) {
          build.parts.ram = DB.ram.find(r => r.ddr === picked.ddr && r.gb === build.parts.ram.gb) || DB.ram.find(r => r.ddr === picked.ddr);
        }
        renderBuild();
        showToast(`Swapped ${slot.toUpperCase()} to ${picked.name}`);
      });
    });

    // Wire live inline price inputs
    listEl.querySelectorAll('.price-edit-input').forEach(inp => {
      inp.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        const partId = e.target.dataset.partId;
        if (isNaN(val) || val < 0) return;
        const inrVal = Math.round(val * cfg.rate);
        state.priceOverrides[partId] = inrVal;
        savePriceOverrides(state.priceOverrides);
        updateSummaryAndAnalytics(build);
      });
    });

    // Performance Profile Bars
    const perfData = [
      { label: '1080p Gaming', value: m.g1080, cls: '' },
      { label: '1440p / 4K Gaming', value: m.g1440, cls: '' },
      { label: 'Video Editing & Render', value: m.editing, cls: 'copper' },
      { label: 'Coding, Multitask & AI', value: m.dev, cls: 'copper' },
      { label: 'Future Upgrade Path', value: m.upgradePath, cls: '' }
    ];
    document.getElementById('perfBars').innerHTML = perfData.map(item => `
      <div>
        <div class="perf-row-top">
          <span>${item.label}</span>
          <span>${item.value} / 100</span>
        </div>
        <div class="perf-track">
          <div class="perf-fill ${item.cls}" style="width:${item.value}%"></div>
        </div>
      </div>
    `).join('');

    updateSummaryAndAnalytics(build);
  }

  function formatBuildText(build, metrics) {
    const lines = [
      `pc·tech_tips — Custom PC Build List`,
      `====================================`,
      `Archetype: ${build.archetype}`,
      `Purpose:   ${PURPOSES[build.purposeKey].label}`,
      `Budget:    ${formatMoney(build.budgetInr)}`,
      `Est Total: ${formatMoney(metrics.total)}`,
      `Est Power: ~${metrics.estWatts}W (PSU: ${build.parts.psu.watts}W)`,
      state.suggestion ? `Your Note: ${state.suggestion}` : null,
      ``,
      `Components:`,
      ...PART_META.map(meta => {
        const pt = build.parts[meta.key];
        const eff = getPrice(pt);
        const tag = hasCustomPrice(pt) ? ' [custom]' : '';
        return `- ${meta.label.padEnd(12)}: ${pt.name} (${eff === 0 ? 'Included' : formatMoney(eff)})${tag}`;
      }),
      ``,
      `Base prices use verified Amazon.in snapshots (Q3–Q4 2026) with Dec 2026 Indian retail fallbacks. Verify live prices on Amazon.in, Flipkart, MDComputers, Vedant, or PrimeABGB.`,
      `Sent via pc·tech_tips Build Studio (@pctech_tips)`
    ].filter(line => line !== null);
    return lines.join('\n');
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  function truncate(str, n) {
    return str.length > n ? str.slice(0, n - 1) + '…' : str;
  }

  /* ---------- UI Helpers ---------- */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  const PRESET_INR = [65000, 100000, 150000, 250000, 400000];

  function syncBudgetControls() {
    const input = document.getElementById('budgetInput');
    const slider = document.getElementById('budgetSlider');
    const prefix = document.getElementById('budgetPrefix');
    const cfg = CURRENCIES[state.currency] || CURRENCIES.INR;

    prefix.textContent = cfg.symbol;
    const val = Math.round(state.budgetInr / cfg.rate);
    input.min = cfg.inputMin;
    input.max = cfg.inputMax;
    input.step = cfg.step;
    input.value = val;
    slider.min = cfg.inputMin;
    slider.max = cfg.sliderMax;
    slider.step = cfg.step;
    slider.value = Math.min(cfg.sliderMax, val);

    const chips = document.getElementById('budgetPresets');
    chips.innerHTML = PRESET_INR.map(amt => `
      <button type="button" class="chip-btn ${Math.abs(state.budgetInr - amt) < 2500 ? 'active' : ''}" data-amt="${amt}">
        ${formatPreset(amt)}
      </button>
    `).join('');
    chips.querySelectorAll('.chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.budgetInr = parseInt(btn.dataset.amt, 10);
        syncBudgetControls();
        runRecommendation();
      });
    });
  }

  function runRecommendation() {
    state.currentBuild = generateBuild(state.budgetInr, state.purpose, state.suggestion);
    renderBuild();
  }

  /* ---------- Init ---------- */
  function init() {
    // Sticky header shadow
    const header = document.getElementById('siteHeader');
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Mobile drawer
    const menuBtn = document.getElementById('menuToggle');
    const mobileNav = document.getElementById('mobileNav');
    menuBtn.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Currency toggle
    document.querySelectorAll('.currency-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.currency === btn.dataset.currency) return;
        state.currency = btn.dataset.currency;
        document.querySelectorAll('.currency-btn').forEach(b => b.classList.toggle('active', b === btn));
        syncBudgetControls();
        renderBuild();
      });
    });

    // Budget numeric + slider
    const budgetInput = document.getElementById('budgetInput');
    const budgetSlider = document.getElementById('budgetSlider');

    budgetInput.addEventListener('input', () => {
      const raw = parseFloat(budgetInput.value);
      if (isNaN(raw) || raw <= 0) return;
      const cfg = CURRENCIES[state.currency] || CURRENCIES.INR;
      state.budgetInr = Math.round(raw * cfg.rate);
      budgetSlider.value = Math.min(cfg.sliderMax, raw);
      runRecommendation();
    });

    budgetSlider.addEventListener('input', () => {
      const raw = parseFloat(budgetSlider.value);
      const cfg = CURRENCIES[state.currency] || CURRENCIES.INR;
      budgetInput.value = raw;
      state.budgetInr = Math.round(raw * cfg.rate);
      runRecommendation();
      syncBudgetPresetHighlight();
    });

    function syncBudgetPresetHighlight() {
      document.querySelectorAll('#budgetPresets .chip-btn').forEach(btn => {
        btn.classList.toggle('active', Math.abs(state.budgetInr - parseInt(btn.dataset.amt, 10)) < 2500);
      });
    }

    // Purpose buttons
    const purposeWrap = document.getElementById('purposeGrid');
    purposeWrap.innerHTML = Object.entries(PURPOSES).map(([key, info]) => `
      <button type="button" class="purpose-btn ${key === state.purpose ? 'active' : ''}" data-purpose="${key}">
        <strong>${info.label}</strong>
        <span>${info.short}</span>
      </button>
    `).join('');
    purposeWrap.querySelectorAll('.purpose-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.purpose = btn.dataset.purpose;
        purposeWrap.querySelectorAll('.purpose-btn').forEach(b => b.classList.toggle('active', b === btn));
        runRecommendation();
      });
    });

    // Suggested part input & chips
    const suggestInput = document.getElementById('suggestInput');
    document.querySelectorAll('.suggest-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const val = chip.dataset.suggest;
        const current = suggestInput.value.trim();
        if (!current) {
          suggestInput.value = val;
        } else if (!current.toLowerCase().includes(val.toLowerCase())) {
          suggestInput.value = current + ', ' + val;
        }
        state.suggestion = suggestInput.value;
        runRecommendation();
      });
    });

    document.getElementById('builderForm').addEventListener('submit', (e) => {
      e.preventDefault();
      state.suggestion = suggestInput.value;
      runRecommendation();
      if (window.innerWidth < 1080) {
        document.getElementById('buildOutput').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      showToast('Updated your recommended PC build');
    });

    document.getElementById('resetBuilderBtn').addEventListener('click', () => {
      suggestInput.value = '';
      state.suggestion = '';
      state.budgetInr = 125000;
      state.purpose = 'gaming';
      purposeWrap.querySelectorAll('.purpose-btn').forEach(b => b.classList.toggle('active', b.dataset.purpose === 'gaming'));
      syncBudgetControls();
      runRecommendation();
      showToast('Build studio reset');
    });

    // Manage / Reset live store prices
    document.getElementById('togglePriceEditBtn').addEventListener('click', () => {
      state.editPrices = !state.editPrices;
      renderBuild();
      if (state.editPrices) {
        const first = document.querySelector('#partsRows .price-edit-input');
        if (first) first.focus();
        showToast('Enter live prices from Amazon, Flipkart, or other stores');
      } else {
        showToast('Saved custom prices locally');
      }
    });

    document.getElementById('resetPricesBtn').addEventListener('click', () => {
      state.priceOverrides = {};
      savePriceOverrides({});
      runRecommendation();
      showToast('Restored default Dec 2026 prices');
    });

    // Copy build button
    document.getElementById('copyBuildBtn').addEventListener('click', async () => {
      const m = computeMetrics(state.currentBuild);
      const text = formatBuildText(state.currentBuild, m);
      try {
        await navigator.clipboard.writeText(text);
        showToast('Build list copied to clipboard');
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast('Build list copied to clipboard');
      }
    });

    // Download .txt build sheet
    document.getElementById('downloadBuildBtn').addEventListener('click', () => {
      const m = computeMetrics(state.currentBuild);
      const text = formatBuildText(state.currentBuild, m);
      const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `pctech-tips-build-${state.purpose}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Downloaded build sheet (.txt)');
    });

    // Copy email button
    document.getElementById('copyEmailBtn').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } catch { /* silent fallback */ }
      showToast(`Copied ${CONTACT_EMAIL}`);
    });

    // Quick inquiry mailto composer
    document.getElementById('contactForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('inqName').value.trim();
      const topic = document.getElementById('inqTopic').value;
      const msg = document.getElementById('inqMessage').value.trim();
      const subject = encodeURIComponent(`[pc·tech_tips] ${topic} — ${name || 'Inquiry'}`);
      const body = encodeURIComponent(`Hi Himank & Purnansh,\n\n${msg}\n\n— ${name || 'Visitor'}`);
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      showToast('Opening your email app…');
    });

    // Scroll reveal observer
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));

    // Initial render
    syncBudgetControls();
    runRecommendation();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
