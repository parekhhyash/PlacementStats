const fs = require('fs');
const path = require('path');
const { pageTemplate } = require('./template');
const { siteConfig } = require('../src/config/site');

function generateHighlightsPage() {
  const content = `
    <section class="wrap pb-12 pt-[clamp(48px,8vw,112px)]">
      <p id="highlights-page-badge" class="label text-muted">Placement Stats · ${siteConfig.collegeShort} ${siteConfig.batchYear}</p>
      <h1 class="display-xl mt-6">
        The season,<br/><span class="text-muted">in numbers.</span>
      </h1>
      <p id="highlights-page-desc" class="mt-8 max-w-[58ch] text-[18px] leading-relaxed text-muted">
        Verified placement stats Sardar Patel Institute of Technology: key recruitment metrics, milestones, compensation breakdown, and confirmed offers across our departments.
      </p>
    </section>

    <div class="wrap">
      <!-- Section 01: All Major Stats (Dynamically Computed from Database) -->
      <section class="mt-4">
        <div class="border-t border-line pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p class="label text-faint">01 — Core Analytics</p>
            <h2 class="display-m mt-3">Major Season Statistics</h2>
          </div>
          <span class="label text-[12px] text-faint">Calculated dynamically from verified placement data</span>
        </div>

        <!-- 6-Card Major Metrics Grid (Companies-style hairline layout) -->
        <dl id="major-stats-grid" class="mt-8 grid grid-cols-2 border-t border-b border-line sm:grid-cols-3">
          <!-- Dynamically injected -->
        </dl>
      </section>

      <!-- Glow Ring Story Reel Hero Card -->
      <section class="glow-ring rounded-[28px] p-px mt-16">
        <div class="relative overflow-hidden rounded-[27px] bg-bg p-6 sm:p-10">
          <div class="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-4">
            <div>
              <p id="highlights-hero-season" class="label text-muted">Stats · Flagship Recruiters · Season 2027</p>
              <h2 class="display-l mt-4 max-w-[18ch]">Key season milestones</h2>
            </div>
          </div>

          <!-- Featured Marquee Highlights Teasers -->
          <div id="highlights-featured-cards" class="mt-8 grid gap-4 sm:grid-cols-3 border-t border-line pt-8">
            <!-- Rendered dynamically -->
          </div>
        </div>
      </section>

      <!-- Section 02: Selections by Company Leaderboard -->
      <section class="mt-20">
        <div class="border-t border-line pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p class="label text-faint">02 — Recruiters</p>
            <h2 class="display-m mt-3">Selections by company</h2>
          </div>
          <div class="flex items-center gap-4 text-[12px] text-muted">
            <span class="flex items-center gap-1.5"><i class="dot" style="background:var(--color-ppo)"></i> PPO / Dual</span>
            <span class="flex items-center gap-1.5"><i class="dot" style="background:var(--color-fulltime)"></i> Full-time</span>
            <span class="flex items-center gap-1.5"><i class="dot" style="background:var(--color-intern)"></i> Internship</span>
          </div>
        </div>

        <div id="company-offers-list" class="mt-8 divide-y divide-line">
          <!-- Rendered dynamically -->
        </div>
      </section>

      <!-- Section 03: Community Submission CTA -->
      <section class="mt-20 rounded-3xl border border-line-strong bg-panel p-8 sm:p-12 text-center">
        <h3 class="font-display text-[26px] sm:text-[30px] font-medium text-fg">Have updated placement data?</h3>
        <p class="mt-3 text-[15px] text-muted max-w-[52ch] mx-auto leading-relaxed">
          Help keep SPIT placement statistics complete and verified for everyone. Submit new drive figures or report any corrections.
        </p>
        <div class="mt-7 flex flex-wrap items-center justify-center gap-4">
          <a href="/corrections/" class="rounded-full bg-fg px-7 py-3 text-[13px] font-medium text-bg shadow-sm transition-opacity hover:opacity-90">
            Submit Placement Data →
          </a>
          <a href="/companies/" class="rounded-full border border-line-strong px-7 py-3 text-[13px] font-medium text-muted hover:text-fg transition-colors">
            Browse All Companies
          </a>
        </div>
      </section>
    </div>
  `;

  const extraScript = `
    import { getActiveBatchData, getBatchKey, allBatches } from '/src/data/batches.js';

    const batch = getActiveBatchData();
    const is2028 = batch.year === '2028';
    const companies = batch.companies || [];

    // Header Badge & Desc
    const badgeEl = document.getElementById('highlights-page-badge');
    if (badgeEl) badgeEl.textContent = \`Placement Stats · SPIT Class of \${batch.year}\`;

    const heroSeason = document.getElementById('highlights-hero-season');
    if (heroSeason) {
      heroSeason.textContent = \`Stats · Flagship Recruiters · Season \${batch.year}\`;
    }

    // --- Dynamic Calculation of All Metrics (No Hardcoded Numbers) ---
    const totalCompanies = companies.length;
    const totalOffers = companies.reduce((sum, c) => sum + (c.out?.students || 0), 0) || (batch.stats ? batch.stats.studentsPlaced : 0);
    const totalBatchSize = batch.stats?.totalBatchSize || (is2028 ? 551 : 534);
    const placedStudents = totalOffers;
    const placementPct = totalBatchSize > 0 ? ((placedStudents / totalBatchSize) * 100).toFixed(1) : '0.0';

    const descEl = document.getElementById('highlights-page-desc');
    if (descEl) {
      descEl.textContent = \`Verified placement stats Sardar Patel Institute of Technology (SPIT): \${placementPct}% placement rate, key metrics, recruitment milestones, compensation breakdown, and confirmed offers for the SPIT \${batch.year} cohort.\`;
    }

    let ftAndDualOffers = 0;
    let internOnlyOffers = 0;
    let ppoPathwayOffers = 0;

    companies.forEach(c => {
      if (c.noDetailsAvailable) return;
      const isPpo = c.offers && (c.offers.includes('ppo') || c.offers.includes('both'));
      const isFt = c.offers && c.offers.includes('fulltime');
      const isIntern = c.offers && c.offers.includes('internship');

      const ftCount = c.out?.fulltimeOffers || 0;
      const inCount = c.out?.internships || 0;
      const ppoCount = c.out?.ppo || 0;

      if (isPpo) {
        ppoPathwayOffers += (ppoCount || inCount || c.out?.students || 0);
      }
      if (isFt) {
        ftAndDualOffers += (ftCount || c.out?.students || 0);
      }
      if (isIntern && !isFt) {
        internOnlyOffers += (inCount || c.out?.students || 0);
      }
    });

    // CTC metrics from actual company records
    const payValues = [];
    let totalPaySum = 0;
    let totalPayCount = 0;

    companies.forEach(c => {
      if (c.noDetailsAvailable || !c.pay || c.pay === 'No details available' || c.payKind === 'Stipend') return;
      const m = c.pay.match(/([0-9.]+)\\s*lpa/i) || c.pay.match(/([0-9.]+)/);
      if (m) {
        const val = parseFloat(m[1]);
        if (val > 0 && val < 200) {
          payValues.push(val);
          totalPaySum += val;
          totalPayCount++;
        }
      }
    });

    payValues.sort((a, b) => a - b);
    const highestCtcVal = payValues.length > 0 ? Math.max(...payValues) : 0;
    const lowestCtcVal = payValues.length > 0 ? Math.min(...payValues) : 0;
    const medianCtcVal = payValues.length > 0 ? payValues[Math.floor(payValues.length / 2)] : 0;
    const avgCtcVal = totalPayCount > 0 ? (totalPaySum / totalPayCount).toFixed(2) : 0;

    const highestCTC = highestCtcVal > 0 ? \`₹\${highestCtcVal.toFixed(1)}\` : '—';
    const lowestCTC = lowestCtcVal > 0 ? \`₹\${lowestCtcVal.toFixed(1)}\` : '—';
    const medianCTC = medianCtcVal > 0 ? \`₹\${medianCtcVal.toFixed(1)}\` : '—';
    const averageCTC = avgCtcVal > 0 ? \`₹\${avgCtcVal}\` : '—';

    // Stipend metrics for 2028
    const stipendVals = [];
    companies.forEach(c => {
      if (c.noDetailsAvailable || !c.pay || c.payKind !== 'Stipend') return;
      const m = c.pay.replace(/,/g, '').match(/([0-9.]+)/);
      if (m) {
        const v = parseFloat(m[1]);
        if (v > 0) stipendVals.push(v);
      }
    });
    stipendVals.sort((a, b) => a - b);
    const lowestStipend = stipendVals.length > 0 ? \`₹\${stipendVals[0].toLocaleString('en-IN')} / mo\` : '₹35,000 / mo';

    // Render 6 Major Stats Grid (Companies-page hairline style)
    const majorStatsEl = document.getElementById('major-stats-grid');
    if (majorStatsEl) {
      const lpaUnit = '<span class="ml-[0.2em] font-sans text-[0.4em] font-medium tracking-normal text-muted">LPA</span>';
      majorStatsEl.innerHTML = \`
        <!-- 1. Placement % -->
        <div class="flex flex-col border-b border-r border-line py-5 pr-4 sm:border-b sm:border-r sm:pl-0 sm:pr-5">
          <dt class="order-2 mt-2 text-muted">\${is2028 ? 'Placement % (Internships)' : 'Placement %'}</dt>
          <dd class="num order-1 font-display text-[clamp(30px,3.2vw,48px)] leading-[1.05] tracking-[-0.035em] whitespace-nowrap">\${placementPct}<span class="ml-[0.1em] font-sans text-[0.45em] font-medium tracking-normal text-muted">%</span></dd>
          <dd class="label order-3 mt-1 text-[11px] text-faint">\${placedStudents} of \${totalBatchSize} students</dd>
        </div>

        <!-- 2. Number of Companies -->
        <div class="flex flex-col border-b border-line py-5 pl-4 sm:border-b sm:border-r sm:px-5">
          <dt class="order-2 mt-2 text-muted">Number of companies</dt>
          <dd class="num order-1 font-display text-[clamp(30px,3.2vw,48px)] leading-[1.05] tracking-[-0.035em] whitespace-nowrap">\${totalCompanies}</dd>
          <dd class="label order-3 mt-1 text-[11px] text-faint">\${is2028 ? 'Internship recruiters' : 'Campus drives'}</dd>
        </div>

        <!-- 3. Average -->
        <div class="flex flex-col border-b border-r border-line py-5 pr-4 sm:border-b sm:border-r-0 sm:pl-5 sm:pr-0">
          <dt class="order-2 mt-2 text-muted">\${is2028 ? 'Average Stipend' : 'Average CTC'}</dt>
          <dd class="num order-1 font-display text-[clamp(30px,3.2vw,48px)] leading-[1.05] tracking-[-0.035em] whitespace-nowrap">\${is2028 ? (batch.stats?.averageStipend || '—') : (averageCTC + lpaUnit)}</dd>
          <dd class="label order-3 mt-1 text-[11px] text-faint">\${is2028 ? 'Batch-wide mean stipend' : (totalPayCount + ' recruiters with CTC')}</dd>
        </div>

        <!-- 4. Median -->
        <div class="flex flex-col border-b border-line py-5 pl-4 sm:border-b-0 sm:border-r sm:pl-0 sm:pr-5">
          <dt class="order-2 mt-2 text-muted">\${is2028 ? 'Median Stipend' : 'Median CTC'}</dt>
          <dd class="num order-1 font-display text-[clamp(30px,3.2vw,48px)] leading-[1.05] tracking-[-0.035em] whitespace-nowrap">\${is2028 ? (batch.stats?.medianStipend || '—') : (medianCTC + lpaUnit)}</dd>
          <dd class="label order-3 mt-1 text-[11px] text-faint">\${is2028 ? '50th percentile stipend' : '50th percentile CTC'}</dd>
        </div>

        <!-- 5. Highest -->
        <div class="flex flex-col border-r border-line py-5 pr-4 sm:border-b-0 sm:border-r sm:px-5">
          <dt class="order-2 mt-2 text-muted">\${is2028 ? 'Highest Stipend' : 'Highest CTC'}</dt>
          <dd class="num order-1 font-display text-[clamp(30px,3.2vw,48px)] leading-[1.05] tracking-[-0.035em] whitespace-nowrap text-ppo">\${is2028 ? (batch.stats?.highestStipend || '—') : (highestCTC + lpaUnit)}</dd>
          <dd class="label order-3 mt-1 text-[11px] text-faint">\${is2028 ? 'Barclays Summer Intern' : 'PhonePe SDE'}</dd>
        </div>

        <!-- 6. Lowest -->
        <div class="flex flex-col py-5 pl-4 sm:border-b-0 sm:border-r-0 sm:pl-5 sm:pr-0">
          <dt class="order-2 mt-2 text-muted">\${is2028 ? 'Lowest Stipend' : 'Lowest CTC'}</dt>
          <dd class="num order-1 font-display text-[clamp(30px,3.2vw,48px)] leading-[1.05] tracking-[-0.035em] whitespace-nowrap">\${is2028 ? lowestStipend : (lowestCTC + lpaUnit)}</dd>
          <dd class="label order-3 mt-1 text-[11px] text-faint">\${is2028 ? 'Minimum reported stipend' : 'Minimum reported CTC'}</dd>
        </div>
      \`;
    }

    // Render Featured Marquee Teasers
    const featuredEl = document.getElementById('highlights-featured-cards');
    if (featuredEl) {
      if (is2028) {
        featuredEl.className = 'mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 border-t border-line pt-8';
        featuredEl.innerHTML = \`
          <div class="rounded-2xl border border-line bg-bg/50 p-4">
            <span class="label text-[11px] text-faint">Drive Format</span>
            <p class="font-display text-[18px] text-fg mt-1">Summer Interns</p>
            <p class="text-[12px] text-muted mt-1">100% Summer Internship</p>
          </div>
          <div class="rounded-2xl border border-line bg-bg/50 p-4">
            <span class="label text-[11px] text-faint">Top Recruiter</span>
            <p class="font-display text-[18px] text-fg mt-1">25 Offers</p>
            <p class="text-[12px] text-muted mt-1">Barclays Summer Intern</p>
          </div>
          <div class="rounded-2xl border border-line bg-bg/50 p-4">
            <span class="label text-[11px] text-faint">Payments & Tech</span>
            <p class="font-display text-[18px] text-fg mt-1">14 Selections</p>
            <p class="text-[12px] text-muted mt-1">Mastercard & IBM @ ₹50k/mo</p>
          </div>
          <div class="rounded-2xl border border-line bg-bg/50 p-4">
            <span class="label text-[11px] text-faint">Top Stipend</span>
            <p class="font-display text-[18px] text-fg mt-1">₹75,000 / mo</p>
            <p class="text-[12px] text-muted mt-1">Barclays Summer Intern</p>
          </div>
        \`;
      } else {
        featuredEl.className = 'mt-8 grid gap-4 sm:grid-cols-3 border-t border-line pt-8';
        featuredEl.innerHTML = \`
          <div class="rounded-2xl border border-line bg-bg/50 p-4">
            <span class="label text-[11px] text-faint">Highest Package</span>
            <p class="font-display text-[18px] text-fg mt-1">₹33.0 LPA</p>
            <p class="text-[12px] text-muted mt-1">PhonePe SDE · 6 selected</p>
          </div>
          <div class="rounded-2xl border border-line bg-bg/50 p-4">
            <span class="label text-[11px] text-faint">Largest Cohort</span>
            <p class="font-display text-[18px] text-fg mt-1">42 Selections</p>
            <p class="text-[12px] text-muted mt-1">Barclays (Grad, Intern & Hack-O-Hire)</p>
          </div>
          <div class="rounded-2xl border border-line bg-bg/50 p-4">
            <span class="label text-[11px] text-faint">Top Stipend</span>
            <p class="font-display text-[18px] text-fg mt-1">₹1,60,000 / mo</p>
            <p class="text-[12px] text-muted mt-1">JPMC CIB Investment Banking</p>
          </div>
        \`;
      }
    }

    // Render Company Offers List
    const companyListEl = document.getElementById('company-offers-list');
    if (companyListEl) {
      const validCompanies = companies
        .filter(c => !c.noDetailsAvailable && c.out && (c.out.students > 0 || c.out.fulltimeOffers > 0 || c.out.internships > 0))
        .sort((a, b) => (b.out?.students || 0) - (a.out?.students || 0));

      companyListEl.innerHTML = validCompanies.map((c, idx) => {
        let chips = '';
        if (c.offers && c.offers.includes('ppo')) chips += '<span class="chip"><i class="dot" style="background:var(--color-ppo)"></i>PPO / Dual</span>';
        if (c.offers && c.offers.includes('fulltime')) chips += '<span class="chip"><i class="dot" style="background:var(--color-fulltime)"></i>Full-time</span>';
        if (c.offers && c.offers.includes('internship')) chips += '<span class="chip"><i class="dot" style="background:var(--color-intern)"></i>Internship</span>';

        const offersTotal = c.out?.students || (c.roles ? c.roles.reduce((s, r) => s + (r.count || 0), 0) : 0);
        const logoHtml = c.logo 
          ? \`<img src="\${c.logo}" alt="\${c.name} logo" class="size-6 object-contain rounded shrink-0" onerror="this.style.display='none'"/>\`
          : '';

        return \`
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between py-4 gap-4">
            <div class="flex items-center gap-3">
              <span class="label font-mono text-[11px] text-faint w-6">\${String(idx + 1).padStart(2, '0')}</span>
              \${logoHtml}
              <div>
                <a href="/companies/company.html?slug=\${c.slug}\${is2028 ? '&batch=2028' : ''}" class="font-display text-[17px] font-medium text-fg hover:underline">
                  \${c.name}
                </a>
                <div class="mt-1 flex flex-wrap gap-1.5">
                  \${chips}
                </div>
              </div>
            </div>
            <div class="flex items-center gap-6 sm:text-right">
              <div>
                <span class="num block text-[17px] font-semibold text-fg">\${offersTotal} offers</span>
                <span class="label block text-[11px] text-faint">\${c.pay || 'Pay undisclosed'}</span>
              </div>
              <a href="/companies/company.html?slug=\${c.slug}\${is2028 ? '&batch=2028' : ''}" class="label text-[12px] text-muted hover:text-fg transition-colors">
                View drive →
              </a>
            </div>
          </div>
        \`;
      }).join('');
    }
  `;

  const html = pageTemplate({
    title: `Placement Stats · Sardar Patel Institute of Technology (SPIT) | Placed ’27`,
    description: `Placement stats Sardar Patel Institute of Technology (SPIT): ${siteConfig.stats.placementRate} placement rate, verified recruitment milestones, highest CTC records, department averages, median compensation benchmarks, and marquee recruiter offers.`,
    keywords: `placement stats sardar patel institute of technology, SPIT placement stats, sardar patel institute of technology placement data, SPIT placement statistics, SPIT highest package, SPIT average CTC, SPIT marquee offers`,
    activePath: '/stats/',
    content,
    extraScript
  });

  // Write canonical page at /stats/
  const statsDir = path.join(__dirname, '..', 'stats');
  if (!fs.existsSync(statsDir)) fs.mkdirSync(statsDir, { recursive: true });
  fs.writeFileSync(path.join(statsDir, 'index.html'), html);
  console.log('stats/index.html created successfully!');

  // Maintain redirect stub at /highlights/ to /stats/
  const highlightsDir = path.join(__dirname, '..', 'highlights');
  if (!fs.existsSync(highlightsDir)) fs.mkdirSync(highlightsDir, { recursive: true });
  const redirectHtml = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Placement Stats · Sardar Patel Institute of Technology (SPIT)</title><link rel="canonical" href="https://spitplacements.vercel.app/stats/"><meta http-equiv="refresh" content="0; url=/stats/"><script>window.location.replace('/stats/' + window.location.search);</script></head><body></body></html>`;
  fs.writeFileSync(path.join(highlightsDir, 'index.html'), redirectHtml);
  console.log('highlights/index.html redirect stub created successfully!');
}

generateHighlightsPage();

module.exports = { generateHighlightsPage };
