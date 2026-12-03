/* Technical drawings, project-wise. Images: assets/drawings/td_<sheet>.jpg (large) and td_<sheet>_s.jpg (thumbnail). */
const DRAWINGS = [
  { name: 'Regalia Residences', slug: 'regalia-residences', office: 'Talati & Partners', place: 'Kings Circle, Mumbai',
    note: 'Podium, amenity and terrace floor plans with area statements, and the schematic section through the tower.',
    sheets: [[109, 'Terrace floor plan'], [112, '8th floor amenity plan'], [114, 'Typical podium plan (2nd–6th)'], [116, 'Schematic section']] },
  { name: 'Mon Repos', slug: 'mon-repos', office: 'Talati & Partners', place: 'Bandra, Mumbai',
    note: 'Residential and refuge floor plans set on the irregular sea-facing plot, ground-level arrival and the schematic section.',
    sheets: [[100, '16th–25th residential floor plan'], [103, 'Podium floor plan'], [105, 'Ground floor plan'], [107, 'Schematic section']] },
  { name: 'Bhaktiyog', slug: 'bhaktiyog', office: 'Talati & Partners', place: 'Borivali, Mumbai',
    note: 'Unit layouts with RERA carpet areas and room dimensions, the first floor and the building sections of both towers.',
    sheets: [[90, 'Typical floor plan'], [91, 'Typical floor layout (sale)'], [96, 'First floor plan'], [97, 'Building sections']] },
  { name: 'Tilak Niwas', slug: 'tilak-niwas', office: 'Associated Architects', place: 'Chembur, Mumbai',
    note: 'GFC drawings: floor plans, ground floor with car lifts and elevations, plus the terrace package: pool deck plan with details, terrace elevations, and the lift, OHT and fire tank sections.',
    sheets: [[38, 'Even floor plans (4th–10th)'], [42, 'Ground floor plan'], [43, 'Front elevation'], [45, 'South side elevation'], ['tn4', 'Terrace floor plan with pool details'], ['tn2', 'Terrace: east & west elevations'], ['tn3', 'Terrace: north & south elevations'], ['tn1', 'Lift, OHT & fire tank: plans & sections']] },
  { name: 'Seabird Logistics Center', slug: 'seabird-logistics', office: 'Associated Architects', place: 'Surat',
    note: 'Office plan with the glass staircase, sections through the office block and all four elevations.',
    sheets: [[29, 'Ground floor plan'], [32, 'Sections C–C & D–D'], [34, 'South & east elevations'], [35, 'North & west elevations']] },
  { name: 'Shivaji Park Residences', link: 'revit.html', office: 'Talati & Partners', place: 'Dadar, Mumbai', extra: 'Also modelled in Revit',
    note: 'Area-coloured unit plans for a 41-level tower: typical, refuge and service floors, and the staircase section.',
    sheets: [[59, 'Typical floor: unit plan'], [64, '9th floor (refuge)'], [65, 'Service floor 1'], [69, 'Staircase section']] },
  { name: 'Elmer Office Interior', office: 'Associated Architects', place: 'Mumbai', extra: 'Interior working drawings',
    note: 'A 20-sheet interior set: furniture layout, conference room elevations and ceiling, cabin and workstation joinery details.',
    sheets: [[6, '4th floor furniture layout'], [8, 'Conference room'], [9, 'Conference room: elevation & detail'], [11, 'Cabin 2: elevations & details'], [13, 'Workstation detail'], [17, 'Flowerbed unit: elevation & section']] },
  { name: 'Happy Homes', office: 'Talati & Partners', place: 'Matunga, Mumbai',
    note: 'Redevelopment with members’ and sale towers: typical floor plans, ground and landscape plan, and the tower section.',
    sheets: [[71, 'Typical floor plan'], [77, 'Ground floor plan'], [80, 'Sale tower: 48th floor penthouse'], [87, 'Sale tower: section']] },
  { name: 'Sindh Society Bungalow', office: 'Talati & Partners', place: 'Pune',
    note: 'A private bungalow around a triple-height courtyard: ground and first floor plans and the landscaped site plan.',
    sheets: [[118, 'Ground floor plan'], [120, 'Site & landscape plan'], [121, 'Basement floor plan']] },
  { name: 'Palatina', office: 'Associated Architects', place: 'Mumbai',
    note: 'Residential complex: ground floor site layout, podium parking and the series of building sections.',
    sheets: [[48, 'Ground floor plan'], [51, 'Podium plan'], [54, 'Sections']] },
  { name: 'Mangalam', office: 'Talati & Partners', place: 'Malabar Hill, Mumbai',
    note: 'Redevelopment on a sloping site: floor plans with the FSI statement and the schematic section across the hill.',
    sheets: [[123, 'Floor plan'], [126, 'Ground floor & landscape plan'], [129, 'Schematic section']] },
  { name: 'Pawna Bungalow', office: 'Associated Architects', place: 'Pawna, Maharashtra',
    note: 'A weekend bungalow on a contoured site: ground floor plan with levels and the electrical switch-board schedule for each block.',
    sheets: [[26, 'Ground floor plan'], [27, 'Electrical switch-board schedule']] },
];

(() => {
  const el = document.getElementById('td');
  if (!el) return;
  const A = 'assets/drawings/td_';
  const total = DRAWINGS.reduce((n, p) => n + p.sheets.length, 0);
  el.innerHTML = `<section class="td">
    <p class="td__lab">Technical drawings · ${DRAWINGS.length} projects · ${total} sheets</p>
    <h1>Working drawings, plans, sections &amp; details</h1>
    <p class="td__lead">The finished images on this site show what was built. These sheets show how: GFC plans, sections, elevations, area statements and interior joinery details from my work at Talati &amp; Partners and Associated Architects.</p>
    <nav class="td__idx">${DRAWINGS.map((p, i) => `<a href="#p${i + 1}"><span>${String(i + 1).padStart(2, '0')}</span>${p.name}</a>`).join('')}</nav>
    ${DRAWINGS.map((p, i) => {
      const href = p.slug ? `project.html?p=${p.slug}` : p.link;
      return `<article class="td__p" id="p${i + 1}">
        <header class="td__h">
          <div class="td__no">${String(i + 1).padStart(2, '0')}</div>
          <div><h2>${p.name}</h2><p class="td__meta">${p.office} · ${p.place}${p.extra ? ` · ${p.extra}` : ''}</p></div>
          <p class="td__note">${p.note}${href ? ` <a class="u" href="${href}">${p.slug ? 'View project' : 'View BIM model'} →</a>` : ''}</p>
        </header>
        <div class="td__grid td__grid--${p.sheets.length === 6 ? 3 : Math.min(p.sheets.length, 4)}">${p.sheets.map(([n, cap]) => `<figure class="td__f" data-src="${A}${n}.jpg"><div class="td__ph"><img src="${A}${n}_s.jpg" alt="${p.name}: ${cap}" loading="lazy"></div><figcaption>${cap}</figcaption></figure>`).join('')}</div>
      </article>`;
    }).join('')}
  </section>`;
  const box = document.getElementById('tdbox');
  const img = box.querySelector('img');
  el.addEventListener('click', (e) => { const f = e.target.closest('.td__f'); if (!f) return; img.src = f.dataset.src; box.classList.add('on'); });
  box.addEventListener('click', () => { box.classList.remove('on'); img.removeAttribute('src'); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') box.click(); });
})();
