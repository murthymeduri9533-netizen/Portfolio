/* ==========================================================================
   PORTFOLIO INTERACTIVE APPLICATION LOGIC (MULTI-PAGE + APACHE ECHARTS)
   Depends on: PORTFOLIO_DATA (js/data.js) and Apache ECharts (CDN)
   ========================================================================== */

(function () {
  'use strict';

  const ICONS = {
    kanban: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 7v7M12 7v4M16 7v10"/></svg>',
    book: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
    calendar: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    flow: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M9 6h4a2 2 0 0 1 2 2v7"/></svg>',
    diagram: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/></svg>',
    nodes: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="9" width="6" height="6" rx="1"/><rect x="16" y="4" width="6" height="6" rx="1"/><rect x="16" y="14" width="6" height="6" rx="1"/><path d="M8 12h4M12 7v10M12 7h4M12 17h4"/></svg>',
    bot: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M12 2v6M8 14h.01M16 14h.01"/></svg>',
    workflow: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    table: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/></svg>',
    database: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/></svg>',
    layers: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    server: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><path d="M6 7h.01M6 17h.01"/></svg>',
    doc: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="16" y2="17"/></svg>',
    code: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    list: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
    check: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    layout: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>',
    shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>'
  };

  const state = {
    activeProjectFilter: 'all',
    selectedTool: null,
    focusedProjectId: null,
    ganttSelectedProject: 'all',
    orbitAngleOffset: 0,
    orbitPaused: false,
    toolOrbitAngleOffset: 0,
    toolOrbitPaused: false,
    orbitRafId: null,
    flipIntervalId: null,
    centerFlipTimeoutId: null,
    kpiColorIntervalId: null,
    pieAnimIntervalId: null,
    charts: { bar: null, comparison: null, gantt: null },
    echartsInstances: []
  };

  function getIconSvg(type) {
    return ICONS[type] || ICONS.doc;
  }

  function getThemeVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  const DEFAULT_PROJECTS = (typeof PORTFOLIO_DATA !== 'undefined' && PORTFOLIO_DATA.projects)
    ? JSON.parse(JSON.stringify(PORTFOLIO_DATA.projects))
    : [];

  document.addEventListener('DOMContentLoaded', async () => {
    initTheme();
    initMobileMenu();
    initResumeLinks();
    initProfilePhotoCentering();
    initHeroCardAutoFlip();
    initCopyButtons();
    initBackToTop();

    await loadProjectsSource();

    renderCurrentCompany();
    renderEChartsKpiCards();
    renderImpactCharts();
    renderGanttChart();
    renderProjectFilters();
    renderToolsGrid();
    renderDocumentationGrid();
    renderProjectsGrid();
    initProjectManager();
    initSubpageRouter();
    initScrollReveal();

    const clearBtn = document.getElementById('clearToolFilterBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.selectedTool = null;
        updateToolBanner();
        renderToolsGrid();
        renderProjectsGrid();
        updateHeaderHighlights();
      });
    }

    const ganttAllBtn = document.getElementById('ganttShowAllBtn');
    if (ganttAllBtn) {
      ganttAllBtn.addEventListener('click', () => {
        state.ganttSelectedProject = 'all';
        state.activeProjectFilter = 'all';
        state.selectedTool = null;
        updateToolBanner();
        renderProjectFilters();
        renderToolsGrid();
        renderProjectsGrid();
        renderGanttChart();
        updateHeaderHighlights();
      });
    }

    window.addEventListener('resize', () => {
      state.echartsInstances.forEach(inst => {
        if (inst && !inst.isDisposed()) inst.resize();
      });
    });
  });

  /* ========================================================================
     SUB-PAGE ROUTER (#home, #impact, #tools, #documentation, #projects, #contact)
     ======================================================================== */
  function initSubpageRouter() {
    const validPages = ['home', 'impact', 'gantt', 'tools', 'documentation', 'projects', 'project-detail'];

    function routeFromHash() {
      const rawHash = (window.location.hash || '#home').replace('#', '').toLowerCase();
      const targetPage = rawHash === 'contact' ? 'home' : (validPages.includes(rawHash) ? rawHash : 'home');

      // Auto-clear Timeline selection when navigating away from the Timeline page
      if (targetPage !== 'gantt') {
        state.ganttSelectedProject = 'all';
      }

      document.querySelectorAll('.subpage').forEach(section => {
        const isTarget = section.getAttribute('data-page') === targetPage;
        section.classList.toggle('active', isTarget);
      });

      document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href').replace('#', '').toLowerCase();
        const isProjectsDetail = targetPage === 'project-detail' && href === 'projects';
        link.classList.toggle('active', href === rawHash || (rawHash === '' && href === 'home') || isProjectsDetail);
      });
      updateHeaderHighlights();

      if (rawHash === 'contact') {
        const contactEl = document.getElementById('contact');
        if (contactEl) {
          setTimeout(() => contactEl.scrollIntoView({ behavior: 'smooth' }), 60);
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      // Resize or re-trigger entrance animations when sub-page becomes visible
      setTimeout(() => {
        if (targetPage === 'gantt') {
          renderGanttChart();
        }
        if (targetPage === 'project-detail') {
          renderProjectDetail(state.focusedProjectId);
        }
        if (targetPage === 'impact') {
          disposeAllCharts();
          renderEChartsKpiCards();
          renderImpactCharts();
        }
        state.echartsInstances.forEach(inst => {
          if (inst && !inst.isDisposed()) inst.resize();
        });
      }, 60);
    }

    window.addEventListener('hashchange', routeFromHash);
    routeFromHash();
  }

  function updateHeaderHighlights() {
    const toolsLink = document.querySelector('.nav-links a[href="#tools"]');
    const projectsLink = document.querySelector('.nav-links a[href="#projects"]');
    if (!toolsLink || !projectsLink) return;

    const hasToolSelection = Boolean(state.selectedTool);
    const hasProjectFilter = state.activeProjectFilter !== 'all';

    // When a tool is selected: highlight Tools AND Projects in header
    // When filtering data by project: highlight Projects (and Tools) in header
    toolsLink.classList.toggle('cross-highlight', hasToolSelection || hasProjectFilter);
    projectsLink.classList.toggle('cross-highlight', hasToolSelection || hasProjectFilter);
  }

  /* ========================================================================
     THEME MANAGEMENT (Light / Dark / High-Contrast + localStorage)
     ======================================================================== */
  function initTheme() {
    const saved = localStorage.getItem('ba_portfolio_theme') || 'light';
    applyTheme(saved, false);

    document.querySelectorAll('.theme-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const theme = btn.getAttribute('data-theme-value');
        applyTheme(theme, true);
      });
    });
  }

  function applyTheme(theme, refreshCharts) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ba_portfolio_theme', theme);

    document.querySelectorAll('.theme-btn').forEach(btn => {
      const isCurrent = btn.getAttribute('data-theme-value') === theme;
      btn.setAttribute('aria-pressed', String(isCurrent));
    });

    if (refreshCharts) {
      disposeAllCharts();
      renderEChartsKpiCards();
      renderImpactCharts();
      renderGanttChart();
    }
  }

  function disposeAllCharts() {
    if (state.kpiColorIntervalId) {
      clearInterval(state.kpiColorIntervalId);
      state.kpiColorIntervalId = null;
    }
    if (state.pieAnimIntervalId) {
      clearInterval(state.pieAnimIntervalId);
      state.pieAnimIntervalId = null;
    }
    state.echartsInstances.forEach(inst => {
      if (inst && !inst.isDisposed()) inst.dispose();
    });
    state.echartsInstances = [];
  }

  /* ========================================================================
     MOBILE NAVIGATION & RESUME LINK
     ======================================================================== */
  function initMobileMenu() {
    const btn = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileDrawer');
    if (!btn || !drawer) return;

    btn.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
      drawer.setAttribute('aria-hidden', String(!isOpen));
    });

    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        drawer.setAttribute('aria-hidden', 'true');
      });
    });
  }

  function initProfilePhotoCentering() {
    const img = document.querySelector('.profile-photo');
    if (!img) return;

    const applyCenter = () => {
      if (!img.naturalWidth || !img.naturalHeight) return;
      // Portrait photos focus upper-center (face/head); landscape/square center evenly
      const isPortrait = img.naturalHeight > img.naturalWidth;
      img.style.objectPosition = isPortrait ? '46% 18%' : '50% 50%';
    };

    if (img.complete) {
      applyCenter();
    } else {
      img.addEventListener('load', applyCenter);
    }
  }

  async function initResumeLinks() {
    if (typeof PORTFOLIO_DATA === 'undefined') return;
    let resolvedPath = PORTFOLIO_DATA.resumePath;

    // When served over HTTP/HTTPS (e.g., Live Server or hosting), try auto-detecting any .pdf inside ./resume/
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      try {
        const res = await fetch('./resume/');
        if (res.ok) {
          const html = await res.text();
          const match = html.match(/href=["']([^"']+\.pdf)["']/i);
          if (match && match[1]) {
            const found = decodeURIComponent(match[1].split('/').pop());
            resolvedPath = `./resume/${found}`;
          }
        }
      } catch {
        // Fallback to PORTFOLIO_DATA.resumePath when directory listing is disabled
      }
    }

    const fileName = resolvedPath.split('/').pop() || 'Resume.pdf';
    const encoded = encodeURI(resolvedPath);
    document.querySelectorAll('[data-resume-link]').forEach(el => {
      el.setAttribute('href', encoded);
      el.setAttribute('download', fileName);
    });
  }

  /* ========================================================================
     APACHE ECHARTS KPI CARDS (MULTIPLE RADIAL GAUGE CARDS)
     ======================================================================== */
  function getActiveMetrics() {
    const optedInMetrics = PORTFOLIO_DATA.projects
      .filter(p => p.includeInCharts && p.chartMetric && typeof p.chartMetric.value === 'number')
      .map(p => ({
        shortLabel: p.chartMetric.shortLabel || p.title,
        label: p.chartMetric.label || p.title,
        value: p.chartMetric.value,
        sourceProject: p.title
      }));
    return [...PORTFOLIO_DATA.chartMetrics, ...optedInMetrics];
  }

  function renderEChartsKpiCards() {
    const containers = document.querySelectorAll('[data-kpi-grid]');
    if (!containers.length || typeof PORTFOLIO_DATA === 'undefined') return;

    const metrics = getActiveMetrics();
    const blueDeep = '#1d4ed8';
    const blueBright = '#60a5fa';
    const trackColor = getThemeVar('--border-subtle');
    const textColor = getThemeVar('--text-primary');
    const allKpiCharts = [];

    containers.forEach((container, cIdx) => {
      container.innerHTML = metrics.map((m, idx) => `
        <article class="kpi-echarts-card">
          <div id="kpiGauge-${cIdx}-${idx}" class="kpi-chart-box" aria-label="${m.label}: ${m.value}%"></div>
          <h3 class="kpi-card-title">${m.label}</h3>
          <span class="kpi-card-sub">${m.sourceProject}</span>
        </article>
      `).join('');

      if (typeof echarts === 'undefined') {
        metrics.forEach((m, idx) => {
          const el = document.getElementById(`kpiGauge-${cIdx}-${idx}`);
          if (el) {
            el.innerHTML = `<div style="font-family:var(--font-mono); font-size:2.1rem; font-weight:800; color:var(--accent-primary); padding-top:40px;">${m.value}%</div>`;
          }
        });
        return;
      }

      metrics.forEach((m, idx) => {
        const el = document.getElementById(`kpiGauge-${cIdx}-${idx}`);
        if (!el) return;
        const chart = echarts.init(el);

        chart.setOption({
          animationDurationUpdate: 1400,
          animationEasingUpdate: 'cubicInOut',
          series: [{
            type: 'gauge',
            startAngle: 90,
            endAngle: -270,
            radius: '90%',
            pointer: { show: false },
            progress: {
              show: true,
              overlap: false,
              roundCap: true,
              clip: false,
              itemStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 1, 1, [
                  { offset: 0, color: blueDeep },
                  { offset: 1, color: blueBright }
                ])
              }
            },
            axisLine: {
              lineStyle: { width: 11, color: [[1, trackColor]] }
            },
            splitLine: { show: false },
            axisTick: { show: false },
            axisLabel: { show: false },
            data: [{ value: 0 }],
            detail: {
              valueAnimation: true,
              fontSize: 22,
              fontWeight: 700,
              fontFamily: 'Aldrich, sans-serif',
              color: textColor,
              offsetCenter: [0, '4%'],
              formatter: m.id === 'support-effort' ? '~{value}%' : '{value}%'
            }
          }]
        });

        state.echartsInstances.push(chart);
        allKpiCharts.push({ chart, idx, targetValue: m.value, container });
      });

      // Animate radial blue ring from 0% to target % every time the user scrolls into view on both pages
      const kpiObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          const matching = allKpiCharts.filter(item => item.container === container);
          if (entry.isIntersecting) {
            matching.forEach(({ chart, targetValue }) => {
              if (!chart.isDisposed()) {
                chart.setOption({
                  animationDurationUpdate: 1500,
                  animationEasingUpdate: 'cubicOut',
                  series: [{ data: [{ value: targetValue }] }]
                });
              }
            });
          } else {
            matching.forEach(({ chart }) => {
              if (!chart.isDisposed()) {
                chart.setOption({
                  animationDurationUpdate: 200,
                  series: [{ data: [{ value: 0 }] }]
                });
              }
            });
          }
        });
      }, { threshold: 0.2 });

      kpiObserver.observe(container);
    });

    // Smoothly rotate single-hue Blue LinearGradient around each ECharts KPI gauge ring
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && allKpiCharts.length) {
      let angle = 0;
      if (state.kpiColorIntervalId) clearInterval(state.kpiColorIntervalId);
      state.kpiColorIntervalId = setInterval(() => {
        angle = (angle + 0.14) % (Math.PI * 2);
        const x0 = (0.5 + 0.5 * Math.cos(angle)).toFixed(2);
        const y0 = (0.5 + 0.5 * Math.sin(angle)).toFixed(2);
        const x1 = (0.5 - 0.5 * Math.cos(angle)).toFixed(2);
        const y1 = (0.5 - 0.5 * Math.sin(angle)).toFixed(2);

        allKpiCharts.forEach(({ chart }) => {
          if (chart.isDisposed()) return;
          chart.setOption({
            series: [{
              progress: {
                itemStyle: {
                  color: new echarts.graphic.LinearGradient(Number(x0), Number(y0), Number(x1), Number(y1), [
                    { offset: 0, color: blueDeep },
                    { offset: 1, color: blueBright }
                  ])
                }
              }
            }]
          });
        });
      }, 90);
    }
  }

  /* ========================================================================
     APACHE ECHARTS IMPACT CHARTS (ON IMPACT PAGE)
     ======================================================================== */
  function renderImpactCharts() {
    const barEl = document.getElementById('impactBarChart');
    const compEl = document.getElementById('effortComparisonChart');
    if (!barEl || !compEl || typeof PORTFOLIO_DATA === 'undefined') return;

    const activeMetrics = getActiveMetrics();
    if (typeof echarts === 'undefined') {
      [barEl, compEl].forEach(wrap => {
        wrap.innerHTML = activeMetrics.map(m => `
          <div style="margin-bottom: 14px;">
            <div style="display:flex; justify-content:space-between; font-size:0.84rem; font-weight:600; margin-bottom:4px;">
              <span>${m.label}</span><span>${m.value}%</span>
            </div>
            <div style="height:10px; background:var(--bg-surface-alt); border-radius:999px; overflow:hidden;">
              <div style="height:100%; width:${m.value}%; background:var(--accent-primary);"></div>
            </div>
          </div>
        `).join('');
      });
      return;
    }

    const labels = activeMetrics.map(m => m.shortLabel);
    const values = activeMetrics.map(m => m.value);
    const remaining = values.map(v => Math.max(0, 100 - v));

    const textColor = getThemeVar('--text-secondary');
    const gridColor = getThemeVar('--chart-grid');
    const colors = [
      getThemeVar('--chart-bar-1'),
      getThemeVar('--chart-bar-2'),
      getThemeVar('--chart-bar-3'),
      getThemeVar('--chart-bar-4')
    ];
    const baselineColor = getThemeVar('--chart-baseline');

    const barChart = echarts.init(barEl);
    barChart.setOption({
      tooltip: {
        trigger: 'item',
        formatter: (p) => {
          const m = activeMetrics[p.dataIndex];
          return `<strong>${m.sourceProject}</strong><br/>${m.label}: <strong>${m.value}%</strong>`;
        }
      },
      legend: {
        bottom: 0,
        itemWidth: 10,
        itemHeight: 10,
        textStyle: { color: textColor, fontSize: 11 }
      },
      series: [{
        name: 'Effort & Risk Eliminated',
        type: 'pie',
        radius: ['35%', '55%'],
        center: ['50%', '42%'],
        avoidLabelOverlap: true,
        animationType: 'scale',
        animationEasing: 'elasticOut',
        animationDuration: 1300,
        animationDelay: (idx) => idx * 180,
        emphasis: {
          scale: true,
          scaleSize: 8
        },
        itemStyle: { borderRadius: 8, borderColor: getThemeVar('--bg-surface'), borderWidth: 2 },
        labelLine: { length: 10, length2: 8 },
        label: {
          color: textColor,
          fontSize: 11,
          formatter: (p) => `${p.name}: ${p.value}%`
        },
        data: activeMetrics.map((m, i) => ({
          name: m.shortLabel.replace('\n', ' '),
          value: m.value,
          itemStyle: { color: colors[i % colors.length] }
        }))
      }]
    });

    const compChart = echarts.init(compEl);
    compChart.setOption({
      tooltip: {
        trigger: 'item',
        formatter: (p) => {
          const m = activeMetrics[p.dataIndex];
          return `<strong>${m.sourceProject}</strong><br/>Remaining Workload: <strong>${p.value}%</strong> (Reduced ${m.value}%)`;
        }
      },
      legend: {
        bottom: 0,
        itemWidth: 10,
        itemHeight: 10,
        textStyle: { color: textColor, fontSize: 11 }
      },
      series: [{
        name: 'Remaining Workload',
        type: 'pie',
        radius: '55%',
        center: ['50%', '42%'],
        avoidLabelOverlap: true,
        animationType: 'scale',
        animationEasing: 'elasticOut',
        animationDuration: 1300,
        animationDelay: (idx) => idx * 180,
        emphasis: {
          scale: true,
          scaleSize: 8
        },
        itemStyle: { borderRadius: 6, borderColor: getThemeVar('--bg-surface'), borderWidth: 2 },
        labelLine: { length: 10, length2: 8 },
        label: {
          color: textColor,
          fontSize: 11,
          formatter: (p) => `${p.name}: ${p.value}%`
        },
        data: activeMetrics.map((m, i) => ({
          name: m.shortLabel.replace('\n', ' '),
          value: remaining[i],
          itemStyle: { color: colors[i % colors.length] }
        }))
      }]
    });

    state.echartsInstances.push(barChart, compChart);

    // Subtle continuous slice spotlight animation when not hovered
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && activeMetrics.length) {
      let activeIdx = 0;
      if (state.pieAnimIntervalId) clearInterval(state.pieAnimIntervalId);
      state.pieAnimIntervalId = setInterval(() => {
        const prevIdx = (activeIdx - 1 + activeMetrics.length) % activeMetrics.length;
        [barChart, compChart].forEach(ch => {
          if (ch.isDisposed()) return;
          ch.dispatchAction({ type: 'downplay', seriesIndex: 0, dataIndex: prevIdx });
          ch.dispatchAction({ type: 'highlight', seriesIndex: 0, dataIndex: activeIdx });
        });
        activeIdx = (activeIdx + 1) % activeMetrics.length;
      }, 2400);
    }
  }

  /* ========================================================================
     5-YEAR GANTT CHART TIMELINE (PMO WORKSTREAM MATRIX + ANIMATED CARDS)
     ======================================================================== */
  function renderGanttChart() {
    const chartEl = document.getElementById('ganttChart');
    const milestonesEl = document.getElementById('ganttMilestonesGrid');
    if (!chartEl || typeof PORTFOLIO_DATA === 'undefined' || !PORTFOLIO_DATA.projects) return;

    const paletteCycle = ['blue', 'green', 'amber', 'cyan', 'slate'];

    // Single source of truth: derive Timeline & Gantt directly from PORTFOLIO_DATA.projects
    const items = PORTFOLIO_DATA.projects.map((p, idx) => {
      const g = p.gantt || {};
      return {
        projectId: p.id,
        label: p.title,
        phase: p.timeline,
        startYear: typeof g.startYear === 'number' ? g.startYear : 2021 + (idx % 4),
        endYear: typeof g.endYear === 'number' ? g.endYear : 2022 + (idx % 4),
        outcome: p.achievementLabel ? `${p.achievementPercent} ${p.achievementLabel}` : p.outcome,
        isPlaceholder: p.isPlaceholder
      };
    });

    const allWorkstreams = PORTFOLIO_DATA.projects.map((p, idx) => {
      const g = p.gantt || {};
      const deliverables = (g.deliverables && g.deliverables.length)
        ? g.deliverables
        : [{ task: p.title, startQ: 1, endQ: 4 }];
      return {
        name: `PROJECT ${idx + 1} · ${p.title}`,
        color: g.color || paletteCycle[idx % paletteCycle.length],
        projectId: p.id,
        rows: deliverables.map(d => ({
          task: d.task,
          client: p.client,
          metric: p.achievementPercent ? `${p.achievementPercent} ${p.achievementLabel || ''}`.trim() : p.outcome,
          startQ: d.startQ,
          endQ: d.endQ
        }))
      };
    });

    const showAllBtn = document.getElementById('ganttShowAllBtn');
    const chartTitleEl = document.getElementById('ganttChartTitle');

    if (showAllBtn) {
      showAllBtn.classList.toggle('active', state.ganttSelectedProject === 'all');
    }

    const formatYearQuarter = (decimalYear) => {
      const yr = Math.floor(decimalYear);
      const frac = decimalYear - yr;
      const q = Math.min(4, Math.max(1, Math.floor(frac * 4) + 1));
      return `Q${q} ${yr}`;
    };

    if (milestonesEl) {
      milestonesEl.innerHTML = items.map(item => {
        const spanPct = Math.min(100, Math.round(((item.endYear - item.startYear) / 5) * 100));
        const isSelected = state.ganttSelectedProject === item.projectId;
        const rangeLabel = `${formatYearQuarter(item.startYear)} – ${formatYearQuarter(item.endYear)}`;
        return `
          <article class="gantt-milestone-card ${item.isPlaceholder ? 'is-placeholder' : ''} ${isSelected ? 'is-selected' : ''}" data-gantt-project="${item.projectId}">
            <span class="gantt-years-badge">${rangeLabel}</span>
            <h3 style="font-size:0.95rem; margin-bottom:4px;">${item.label}</h3>
            <p style="font-size:0.82rem; color:var(--text-secondary); margin-bottom:4px;">${item.phase}</p>
            <p style="font-size:0.8rem; font-weight:700; color:var(--accent-primary);">${item.outcome}</p>
            <div class="gantt-bar-track">
              <div class="gantt-bar-fill" style="width:${spanPct}%;"></div>
            </div>
            <div style="margin-top:10px; display:flex; justify-content:flex-end;">
              <button type="button" class="filter-pill" data-open-project="${item.projectId}" style="font-size:0.74rem; padding:4px 10px;">
                View Project →
              </button>
            </div>
          </article>
        `;
      }).join('');

      milestonesEl.querySelectorAll('[data-open-project]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const projId = btn.getAttribute('data-open-project');
          state.focusedProjectId = projId;
          state.activeProjectFilter = 'all';
          state.selectedTool = null;
          state.ganttSelectedProject = 'all';
          window.location.hash = '#projects';
          updateToolBanner();
          renderProjectFilters();
          renderToolsGrid();
          renderProjectsGrid();
          updateHeaderHighlights();
        });
      });

      milestonesEl.querySelectorAll('[data-gantt-project]').forEach(card => {
        card.addEventListener('click', () => {
          const projId = card.getAttribute('data-gantt-project');
          state.ganttSelectedProject = (state.ganttSelectedProject === projId) ? 'all' : projId;
          // Sync Timeline selection with Tools and Projects filters
          state.activeProjectFilter = state.ganttSelectedProject;
          state.focusedProjectId = state.ganttSelectedProject === 'all' ? null : state.ganttSelectedProject;
          state.selectedTool = null;
          updateToolBanner();
          renderProjectFilters();
          renderToolsGrid();
          renderProjectsGrid();
          renderGanttChart();
          updateHeaderHighlights();
        });
      });
    }

    const workstreams = state.ganttSelectedProject === 'all'
      ? allWorkstreams
      : allWorkstreams.filter(ws => ws.projectId === state.ganttSelectedProject);

    if (chartTitleEl) {
      chartTitleEl.textContent = state.ganttSelectedProject === 'all'
        ? '5-Year Engagement Timeline (2021 – 2026)'
        : `${workstreams[0]?.name || 'Selected Project'} — Timeline`;
    }
    const years = ['2021', '2022', '2023', '2024', '2025–26'];
    const colorMap = {
      blue: 'fg-amber',
      green: 'fg-olive',
      amber: 'fg-coral',
      cyan: 'fg-cyan',
      slate: 'fg-rose'
    };

    // Determine visible year range: all 5 years for 'all', or minimized to only the selected project's years
    let minYearIdx = 0;
    let maxYearIdx = years.length - 1;
    if (state.ganttSelectedProject !== 'all' && workstreams.length) {
      const allQs = workstreams.flatMap(ws => ws.rows.flatMap(r => [r.startQ, r.endQ]));
      minYearIdx = Math.max(0, Math.floor((Math.min(...allQs) - 1) / 4));
      maxYearIdx = Math.min(years.length - 1, Math.floor((Math.max(...allQs) - 1) / 4));
    }

    const visibleYears = years.slice(minYearIdx, maxYearIdx + 1);
    const startQBound = minYearIdx * 4 + 1;
    const totalQuarters = visibleYears.length * 4;

    const yearHeadHtml = visibleYears.map((yr, idx) =>
      `<div class="flat-gantt-year ${idx % 2 === 0 ? 'flat-gantt-band-even' : ''}" style="grid-column: span 4;">${yr}</div>`
    ).join('');

    const qHeadHtml = Array.from({ length: totalQuarters }, (_, i) => {
      const q = (i % 4) + 1;
      const yearIdx = Math.floor(i / 4);
      return `<div class="flat-gantt-q ${yearIdx % 2 === 0 ? 'flat-gantt-band-even' : ''}">Q${q}</div>`;
    }).join('');

    // Build alternating vertical year bands dynamically for visibleYears count
    const bandPct = 100 / visibleYears.length;
    const trackBgStops = visibleYears.map((_, i) => {
      const s = (i * bandPct).toFixed(2);
      const e = ((i + 1) * bandPct).toFixed(2);
      const bg = i % 2 === 0 ? 'var(--bg-surface-alt)' : 'transparent';
      return `${bg} ${s}%, ${bg} ${e}%`;
    }).join(', ');
    const trackStyle = `grid-column: 2 / ${totalQuarters + 2}; background-image: linear-gradient(to right, ${trackBgStops});`;
    const gridColsStyle = `grid-template-columns: 260px repeat(${totalQuarters}, 1fr);`;

    let animIdx = 0;
    const rowsHtml = workstreams.map(ws => {
      const fgClass = colorMap[ws.color] || 'fg-amber';
      const minQ = Math.min(...ws.rows.map(r => r.startQ));
      const maxQ = Math.max(...ws.rows.map(r => r.endQ));
      const parentLeftPct = (((minQ - startQBound) / totalQuarters) * 100).toFixed(2);
      const parentWidthPct = (((maxQ - minQ + 1) / totalQuarters) * 100).toFixed(2);
      const parentCaption = ws.rows[ws.rows.length - 1]?.metric || ws.rows[0]?.client || '';
      animIdx += 1;
      const parentDelay = (animIdx * 0.08).toFixed(2);

      const parentRow = `
        <div class="flat-gantt-row is-parent ${fgClass}" style="${gridColsStyle}" data-gantt-project="${ws.projectId}" title="Click to open ${ws.name}">
          <div class="flat-gantt-label">• ${ws.name}</div>
          <div class="flat-gantt-track" style="${trackStyle}">
            <div class="flat-gantt-bar-wrap" style="left:${parentLeftPct}%; width:${parentWidthPct}%;">
              <span class="flat-gantt-caption">${parentCaption}</span>
              <div class="flat-gantt-pill" style="animation-delay:${parentDelay}s, ${(Number(parentDelay) + 0.8).toFixed(2)}s;"></div>
            </div>
          </div>
        </div>
      `;

      const childRows = ws.rows.map((r, rIdx) => {
        animIdx += 1;
        const delay = (animIdx * 0.08).toFixed(2);
        const leftPct = (((r.startQ - startQBound) / totalQuarters) * 100).toFixed(2);
        const widthPct = (((r.endQ - r.startQ + 1) / totalQuarters) * 100).toFixed(2);

        return `
          <div class="flat-gantt-row is-child ${fgClass}" style="${gridColsStyle}" data-gantt-project="${ws.projectId}" title="${r.task} (${r.client} · ${r.metric})">
            <div class="flat-gantt-label">Progress ${rIdx + 1} · ${r.task}</div>
            <div class="flat-gantt-track" style="${trackStyle}">
              <div class="flat-gantt-bar-wrap" style="left:${leftPct}%; width:${widthPct}%;">
                <span class="flat-gantt-connector" aria-hidden="true"></span>
                <div class="flat-gantt-pill" style="animation-delay:${delay}s, ${(Number(delay) + 0.8).toFixed(2)}s;"></div>
              </div>
            </div>
          </div>
        `;
      }).join('');

      return parentRow + childRows;
    }).join('');

    chartEl.classList.remove('visible');
    chartEl.innerHTML = `
      <div class="flat-gantt">
        <div class="flat-gantt-head" style="${gridColsStyle}">
          <div class="flat-gantt-year" style="text-align:left; padding-left:8px;">Projects</div>
          ${yearHeadHtml}
          <div class="flat-gantt-q" style="text-align:left; padding-left:8px;">Deliverables</div>
          ${qHeadHtml}
        </div>
        <div class="flat-gantt-body">
          ${rowsHtml}
        </div>
      </div>
    `;

    chartEl.querySelectorAll('[data-gantt-project]').forEach(row => {
      row.addEventListener('click', () => {
        state.focusedProjectId = row.getAttribute('data-gantt-project');
        state.activeProjectFilter = 'all';
        state.selectedTool = null;
        state.ganttSelectedProject = 'all';
        window.location.hash = '#projects';
        updateToolBanner();
        renderProjectFilters();
        renderToolsGrid();
        renderProjectsGrid();
        updateHeaderHighlights();
      });
    });

    // Wait two animation frames so initial hidden/scaled states paint before IntersectionObserver adds .visible
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        observeScrollElements();
      });
    });
  }

  /* ========================================================================
     TOOLS & PROJECT CROSS-FILTERING
     ======================================================================== */
  function renderProjectFilters() {
    const containers = document.querySelectorAll('[data-project-filter-pills]');
    if (!containers.length || typeof PORTFOLIO_DATA === 'undefined') return;

    const pills = [
      { id: 'all', label: 'All Projects' },
      ...PORTFOLIO_DATA.projects.map(p => ({
        id: p.id,
        label: p.isPlaceholder ? `${p.title} (Placeholder)` : p.title
      }))
    ];

    const html = pills.map(p => `
      <button type="button" class="filter-pill ${state.activeProjectFilter === p.id ? 'active' : ''}" data-filter-id="${p.id}">
        ${p.label}
      </button>
    `).join('');

    containers.forEach(container => {
      container.innerHTML = html;
      container.querySelectorAll('.filter-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          state.activeProjectFilter = btn.getAttribute('data-filter-id');
          state.selectedTool = null;
          updateToolBanner();
          renderProjectFilters();
          renderToolsGrid();
          renderProjectsGrid();
          updateHeaderHighlights();
        });
      });
    });
  }

  function getProjectStack(project) {
    return [
      ...(project.tools || []),
      ...(project.methodologies || []),
      ...(project.frameworks || [])
    ];
  }

  function renderToolsGrid() {
    const grid = document.getElementById('toolsGrid');
    if (!grid || typeof PORTFOLIO_DATA === 'undefined') return;

    const activeProject = PORTFOLIO_DATA.projects.find(p => p.id === state.activeProjectFilter);
    const allowedTools = activeProject ? new Set(getProjectStack(activeProject)) : null;

    grid.innerHTML = PORTFOLIO_DATA.toolCategories.map(cat => {
      const toolsHtml = cat.tools.map(tool => {
        const matchingProjects = PORTFOLIO_DATA.projects.filter(p => getProjectStack(p).includes(tool.name));
        const isMatch = !allowedTools || allowedTools.has(tool.name);
        const isSelected = state.selectedTool === tool.name;

        const classes = [
          'tool-item',
          (isSelected || (allowedTools && isMatch)) ? 'highlighted' : '',
          (allowedTools && !isMatch) ? 'dimmed' : ''
        ].filter(Boolean).join(' ');

        return `
          <button type="button" class="${classes}" data-tool-name="${tool.name}">
            <span class="tool-item-left">
              <span class="tool-icon" aria-hidden="true">${getIconSvg(tool.icon)}</span>
              <span>
                <span class="tool-name">${tool.name}</span>
                <span class="tool-projects-count">Applied in ${matchingProjects.length} project${matchingProjects.length === 1 ? '' : 's'}</span>
              </span>
            </span>
            <span class="tool-arrow">Highlight →</span>
          </button>
        `;
      }).join('');

      return `
        <div class="tool-category-card">
          <div class="tool-category-title">
            <span>${cat.category}</span>
            <span>${cat.tools.length} tools</span>
          </div>
          <div class="tool-list">${toolsHtml}</div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.tool-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const toolName = btn.getAttribute('data-tool-name');
        state.selectedTool = (state.selectedTool === toolName) ? null : toolName;
        state.activeProjectFilter = 'all';
        renderProjectFilters();
        renderToolsGrid();
        renderProjectsGrid();
        updateToolBanner();
        updateHeaderHighlights();
      });
    });
  }

  function updateToolBanner() {
    const banner = document.getElementById('toolSelectionBanner');
    const title = document.getElementById('selectedToolTitle');
    const desc = document.getElementById('selectedToolDesc');
    if (!banner || !title || !desc) return;

    if (!state.selectedTool) {
      banner.classList.remove('visible');
      return;
    }

    const matches = PORTFOLIO_DATA.projects.filter(p => getProjectStack(p).includes(state.selectedTool));
    title.textContent = `${state.selectedTool} Selected`;
    desc.textContent = `Applied across ${matches.length} project${matches.length === 1 ? '' : 's'}: ${matches.map(m => m.title).join(', ')}.`;
    banner.classList.add('visible');
  }

  /* ========================================================================
     DOCUMENTATION & PROJECTS RENDERING
     ======================================================================== */
  function renderDocumentationGrid() {
    const grid = document.getElementById('documentationGrid');
    if (!grid || typeof PORTFOLIO_DATA === 'undefined') return;

    grid.innerHTML = PORTFOLIO_DATA.documentationArtifacts.map(item => `
      <article class="doc-card">
        <div class="doc-icon" aria-hidden="true">${getIconSvg(item.icon)}</div>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <span class="doc-tag">${item.stage}</span>
      </article>
    `).join('');
  }

  function renderCurrentCompany() {
    if (typeof PORTFOLIO_DATA === 'undefined') return;
    const cc = PORTFOLIO_DATA.currentCompany;
    const heroEl = document.getElementById('currentCompanyHero');
    const expListEl = document.getElementById('experienceList');
    const eduListEl = document.getElementById('educationList');

    if (heroEl && cc) {
      heroEl.textContent = cc.name;
    }

    if (expListEl) {
      const currentHtml = cc ? `
        <div class="timeline-item">
          <h4>${cc.role} — ${cc.name}</h4>
          <div class="timeline-meta">${cc.tenure}</div>
          <p>${cc.summary || 'Currently driving Business Analysis, stakeholder alignment, and enterprise IT delivery initiatives.'}</p>
        </div>
      ` : '';

      const expHtml = (PORTFOLIO_DATA.experience || []).map(item => `
        <div class="timeline-item">
          <h4>${item.title}</h4>
          <div class="timeline-meta">${item.meta}</div>
          <p>${item.summary}</p>
        </div>
      `).join('');

      expListEl.innerHTML = currentHtml + expHtml;
    }

    if (eduListEl && PORTFOLIO_DATA.education) {
      eduListEl.innerHTML = PORTFOLIO_DATA.education.map(edu => `
        <div class="edu-item">
          <h4>${edu.degree}</h4>
          <span>${edu.details}</span>
        </div>
      `).join('');
    }
  }

  function initHeroCardAutoFlip() {
    const heroCard = document.getElementById('heroProfileCard');
    if (!heroCard) return;

    heroCard.addEventListener('click', () => {
      heroCard.classList.toggle('is-flipped');
    });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Slow repetition: flips every 8.5s when not hovered
    setInterval(() => {
      if (!heroCard.matches(':hover')) {
        heroCard.classList.toggle('is-flipped');
      }
    }, 8500);
  }

  function renderProjectsGrid() {
    const grid = document.getElementById('projectsGrid');
    if (!grid || typeof PORTFOLIO_DATA === 'undefined') return;

    if (state.orbitRafId) cancelAnimationFrame(state.orbitRafId);
    if (state.flipIntervalId) clearInterval(state.flipIntervalId);
    if (state.centerFlipTimeoutId) clearTimeout(state.centerFlipTimeoutId);

    const matchingProjects = PORTFOLIO_DATA.projects.filter(project => {
      const matchesFilter = state.activeProjectFilter === 'all' || state.activeProjectFilter === project.id;
      const matchesTool = !state.selectedTool || getProjectStack(project).includes(state.selectedTool);
      return matchesFilter && matchesTool;
    });

    const isFiltered = state.activeProjectFilter !== 'all' || Boolean(state.selectedTool);
    const centerProject = matchingProjects.find(p => p.id === state.focusedProjectId) || matchingProjects[0] || PORTFOLIO_DATA.projects[0];
    const satelliteProjects = PORTFOLIO_DATA.projects.filter(p => p.id !== centerProject.id);

    const buildCenterCard = (project) => `
      <article class="flip-card is-center ${project.isPlaceholder ? 'is-placeholder' : ''}" data-project-card-id="${project.id}">
        <div class="flip-card-inner">
          <div class="flip-card-face flip-card-front">
            <div class="project-top" style="margin-bottom:4px;">
              <div>
                <div class="project-meta">${project.client} · ${project.timeline}</div>
                <h3 class="project-title" style="font-size:1.05rem;">${project.title}</h3>
              </div>
              ${project.isPlaceholder
                ? '<span class="badge-placeholder">PLACEHOLDER</span>'
                : '<span class="badge-verified">Highlight</span>'}
            </div>

            <div class="center-flow-viewport">
              <div class="center-flow-track">
                <div class="detail-block">
                  <strong>My Role</strong>
                  <p>${project.role}</p>
                </div>
                <div class="detail-block">
                  <strong>Methodology &amp; Framework</strong>
                  <p>${(project.methodologies || []).join(', ')}${project.frameworks && project.frameworks.length ? ' · ' + project.frameworks.join(', ') : ''}</p>
                </div>
                <div class="detail-block">
                  <strong>Business Problem</strong>
                  <p>${project.problem}</p>
                </div>
                <div class="detail-block">
                  <strong>Approach</strong>
                  <p>${project.approach}</p>
                </div>
                <div class="detail-block">
                  <strong>Measurable Outcome</strong>
                  <p>${project.outcome}</p>
                </div>
                <div class="detail-block">
                  <strong>Tools Applied</strong>
                  <div class="project-tools-row" style="padding-top:4px; border-top:none;">
                    ${project.tools.map(t => `<span class="project-tool-chip">${t}</span>`).join('')}
                  </div>
                </div>
              </div>
            </div>

            <div class="center-card-controls">
              <button type="button" class="center-ctrl-btn" data-toggle-flow>Pause Flow</button>
              <button type="button" class="center-ctrl-btn" data-flip-center>Flip to %</button>
              <button type="button" class="center-ctrl-btn" data-open-detail>Full View →</button>
            </div>
          </div>

          <div class="flip-card-face flip-card-back">
            <div class="achievement-ring">${project.achievementPercent || '—'}</div>
            <strong style="font-size:0.95rem; color:var(--accent-primary); text-transform:uppercase; letter-spacing:0.05em;">
              ${project.achievementLabel || 'Outcome Achievement'}
            </strong>
            <p style="font-size:0.88rem; color:var(--text-primary); font-weight:600; max-width:300px;">
              ${project.outcome}
            </p>
            <div class="center-card-controls" style="border-top:none; padding-top:2px;">
              <button type="button" class="center-ctrl-btn" data-flip-center>Flip Back</button>
              <button type="button" class="center-ctrl-btn" data-open-detail>Full View →</button>
            </div>
          </div>
        </div>
      </article>
    `;

    const buildSatelliteCard = (project, sizeClass) => `
      <article class="flip-card ${sizeClass} ${project.isPlaceholder ? 'is-placeholder' : ''}" data-project-card-id="${project.id}">
        <div class="flip-card-inner">
          <div class="flip-card-face flip-card-front">
            <h3 class="project-title">${project.title}</h3>
          </div>
          <div class="flip-card-face flip-card-back">
            <div class="mini-percent">${project.achievementPercent || '—'}</div>
            <div class="mini-percent-label">${project.achievementLabel || 'Outcome'}</div>
          </div>
        </div>
      </article>
    `;

    const radius = 270;
    const total = satelliteProjects.length || 1;

    const satellitesHtml = satelliteProjects.map((project, idx) => {
      const isMatch = matchingProjects.some(m => m.id === project.id);
      const sizeClass = isFiltered ? (isMatch ? 'is-mini' : 'is-tiny') : 'is-mini';
      const angleDeg = -90 + (idx * (360 / total)) + state.orbitAngleOffset;
      const angleRad = angleDeg * (Math.PI / 180);
      const x = Math.round(Math.cos(angleRad) * radius);
      const y = Math.round(Math.sin(angleRad) * radius);

      return `<div class="orbit-satellite-node" data-orbit-idx="${idx}" style="--orbit-x: ${x}px; --orbit-y: ${y}px;">${buildSatelliteCard(project, sizeClass)}</div>`;
    }).join('');

    grid.innerHTML = `
      <div class="projects-center-slot">${buildCenterCard(centerProject)}</div>
      <div class="projects-satellite-ring" aria-label="Orbiting projects">${satellitesHtml}</div>
    `;

    // Center card controls (Pause/Resume Flow, Manual Flip) & click to open full project
    const centerCard = grid.querySelector('.flip-card.is-center');
    if (centerCard) {
      centerCard.style.cursor = 'pointer';
      centerCard.addEventListener('click', () => {
        state.focusedProjectId = centerProject.id;
        renderProjectDetail(centerProject.id);
        window.location.hash = '#project-detail';
      });

      const flowBtn = centerCard.querySelector('[data-toggle-flow]');
      if (flowBtn) {
        flowBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const paused = centerCard.classList.toggle('is-flow-paused');
          flowBtn.textContent = paused ? 'Resume Flow' : 'Pause Flow';
        });
      }

      centerCard.querySelectorAll('[data-flip-center]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          centerCard.classList.toggle('is-flipped');
        });
      });

      centerCard.querySelectorAll('[data-open-detail]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          state.focusedProjectId = centerProject.id;
          renderProjectDetail(centerProject.id);
          window.location.hash = '#project-detail';
        });
      });
    }

    // Satellite click to bring to center & hover to pause orbit
    grid.querySelectorAll('.orbit-satellite-node').forEach(node => {
      node.addEventListener('mouseenter', () => { state.orbitPaused = true; });
      node.addEventListener('mouseleave', () => { state.orbitPaused = false; });

      const card = node.querySelector('.flip-card');
      if (card) {
        card.addEventListener('click', () => {
          state.focusedProjectId = card.getAttribute('data-project-card-id');
          state.activeProjectFilter = 'all';
          state.selectedTool = null;
          updateToolBanner();
          renderProjectFilters();
          renderToolsGrid();
          renderProjectsGrid();
          updateHeaderHighlights();
        });
      }
    });

    startProjectOrbit(grid, total, radius);
    startCardAutoFlip(grid);
    renderProjectToolsOrbit(centerProject);
  }

  function renderProjectDetail(projectId) {
    const container = document.getElementById('projectDetailContainer');
    const titleEl = document.getElementById('projectDetailTitle');
    const subEl = document.getElementById('projectDetailSubtitle');
    if (!container || typeof PORTFOLIO_DATA === 'undefined') return;

    const project = PORTFOLIO_DATA.projects.find(p => p.id === projectId) || PORTFOLIO_DATA.projects[0];
    if (!project) return;

    if (titleEl) titleEl.textContent = project.title;
    if (subEl) subEl.textContent = `${project.client} · ${project.timeline}`;

    const deliverables = (project.gantt && project.gantt.deliverables) ? project.gantt.deliverables : [];

    container.innerHTML = `
      <article class="project-detail-card">
        <div class="project-detail-hero">
          <div>
            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:10px;">
              ${project.isPlaceholder
                ? '<span class="badge-placeholder">PLACEHOLDER — REPLACE</span>'
                : '<span class="badge-verified">Selected Highlight</span>'}
              <span class="skill-pill">${project.role}</span>
            </div>
            <h2 style="font-size:1.55rem; margin-bottom:8px;">${project.title}</h2>
            <p style="font-size:0.96rem; color:var(--text-secondary);">
              <strong>Client:</strong> ${project.client} &nbsp;·&nbsp; <strong>Domain:</strong> ${project.timeline}
            </p>
          </div>

          <div class="project-detail-kpi">
            <div class="achievement-ring">${project.achievementPercent || '—'}</div>
            <strong style="font-size:0.86rem; color:var(--accent-primary); text-transform:uppercase; letter-spacing:0.05em;">
              ${project.achievementLabel || 'Measurable Impact'}
            </strong>
          </div>
        </div>

        <div class="project-detail-grid">
          <div class="project-detail-section">
            <h3>Business Problem</h3>
            <p>${project.problem}</p>
          </div>
          <div class="project-detail-section">
            <h3>Approach &amp; Execution</h3>
            <p>${project.approach}</p>
          </div>
          <div class="project-detail-section">
            <h3>Measurable Outcome</h3>
            <p style="color:var(--text-primary); font-weight:600;">${project.outcome}</p>
          </div>
          <div class="project-detail-section">
            <h3>Methodologies &amp; Framework</h3>
            <p>
              <strong>Methodologies:</strong> ${(project.methodologies || []).join(', ') || '—'}<br/>
              <strong>Framework:</strong> ${(project.frameworks || []).join(', ') || '—'}
            </p>
          </div>
        </div>

        ${deliverables.length ? `
          <div class="project-detail-section" style="margin-bottom:24px;">
            <h3>Key Deliverables &amp; Timeline</h3>
            <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:8px;">
              ${deliverables.map((d, i) => `<span class="skill-pill">Phase ${i + 1}: ${d.task} (Q${d.startQ}–Q${d.endQ})</span>`).join('')}
            </div>
          </div>
        ` : ''}

        <div class="project-detail-section">
          <h3>Tools &amp; Technologies Applied</h3>
          <div class="project-tools-row" style="border-top:none; padding-top:6px;">
            ${getProjectStack(project).map(t => `<span class="project-tool-chip">${t}</span>`).join('')}
          </div>
        </div>
      </article>
    `;
  }

  function getToolIconByName(toolName) {
    for (const cat of PORTFOLIO_DATA.toolCategories) {
      const found = cat.tools.find(t => t.name === toolName);
      if (found) return getIconSvg(found.icon);
    }
    return getIconSvg('layers');
  }

  function renderProjectToolsOrbit(project) {
    const panel = document.getElementById('projectToolsOrbit');
    if (!panel || !project) return;

    const tools = getProjectStack(project);
    const radius = 155; // Sits along the 310px side circle perimeter
    const total = tools.length || 1;

    const nodesHtml = tools.map((toolName, idx) => {
      const angleDeg = -90 + (idx * (360 / total)) + state.toolOrbitAngleOffset;
      const angleRad = angleDeg * (Math.PI / 180);
      const x = Math.round(Math.cos(angleRad) * radius);
      const y = Math.round(Math.sin(angleRad) * radius);

      return `
        <button type="button" class="tools-orbit-node" data-side-tool="${toolName}" style="--tool-x: ${x}px; --tool-y: ${y}px;" title="Click to filter by ${toolName}">
          <span class="tools-orbit-node-icon" aria-hidden="true">${getToolIconByName(toolName)}</span>
          <span>${toolName}</span>
        </button>
      `;
    }).join('');

    panel.innerHTML = `
      <div class="tools-orbit-center">
        <strong>Project Tools</strong>
        <span>${project.title}</span>
        <small>${tools.length} Tools</small>
      </div>
      ${nodesHtml}
    `;

    panel.classList.remove('pulse-highlight');
    void panel.offsetWidth;
    panel.classList.add('pulse-highlight');

    panel.onmouseenter = () => { state.toolOrbitPaused = true; };
    panel.onmouseleave = () => { state.toolOrbitPaused = false; };

    panel.querySelectorAll('[data-side-tool]').forEach(btn => {
      btn.addEventListener('click', () => {
        const toolName = btn.getAttribute('data-side-tool');
        state.selectedTool = (state.selectedTool === toolName) ? null : toolName;
        state.activeProjectFilter = 'all';
        renderProjectFilters();
        renderToolsGrid();
        renderProjectsGrid();
        updateToolBanner();
        updateHeaderHighlights();
      });
    });
  }

  function startProjectOrbit(grid, total, radius) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const toolsPanel = document.getElementById('projectToolsOrbit');

    function tick() {
      if (!state.orbitPaused && window.innerWidth >= 940) {
        state.orbitAngleOffset = (state.orbitAngleOffset + 0.12) % 360;
        const nodes = grid.querySelectorAll('.orbit-satellite-node');
        nodes.forEach((node, idx) => {
          const angleDeg = -90 + (idx * (360 / total)) + state.orbitAngleOffset;
          const angleRad = angleDeg * (Math.PI / 180);
          const x = (Math.cos(angleRad) * radius).toFixed(1);
          const y = (Math.sin(angleRad) * radius).toFixed(1);
          node.style.setProperty('--orbit-x', `${x}px`);
          node.style.setProperty('--orbit-y', `${y}px`);
        });
      }

      if (toolsPanel && !state.toolOrbitPaused) {
        const toolNodes = toolsPanel.querySelectorAll('.tools-orbit-node');
        const toolTotal = toolNodes.length || 1;
        const toolRadius = 155;
        state.toolOrbitAngleOffset = (state.toolOrbitAngleOffset - 0.22) % 360;
        toolNodes.forEach((node, idx) => {
          const angleDeg = -90 + (idx * (360 / toolTotal)) + state.toolOrbitAngleOffset;
          const angleRad = angleDeg * (Math.PI / 180);
          const x = (Math.cos(angleRad) * toolRadius).toFixed(1);
          const y = (Math.sin(angleRad) * toolRadius).toFixed(1);
          node.style.setProperty('--tool-x', `${x}px`);
          node.style.setProperty('--tool-y', `${y}px`);
        });
      }

      state.orbitRafId = requestAnimationFrame(tick);
    }

    state.orbitRafId = requestAnimationFrame(tick);
  }

  function startCardAutoFlip(grid) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Asymmetric cycle for center card: 14s flowing details -> 5s percentage -> 14s flowing details
    function scheduleCenterCycle(showBack) {
      const delay = showBack ? 14000 : 5000;
      state.centerFlipTimeoutId = setTimeout(() => {
        const centerCard = grid.querySelector('.flip-card.is-center');
        if (centerCard && !centerCard.matches(':hover')) {
          centerCard.classList.toggle('is-flipped', showBack);
          if (!showBack) {
            // Restart upward flow from bottom when returning to front details
            const track = centerCard.querySelector('.center-flow-track');
            if (track) {
              track.style.animation = 'none';
              void track.offsetWidth;
              track.style.animation = '';
            }
          }
          scheduleCenterCycle(!showBack);
        } else {
          // Retry shortly if hovered
          scheduleCenterCycle(showBack);
        }
      }, delay);
    }
    scheduleCenterCycle(true);

    let step = 0;
    state.flipIntervalId = setInterval(() => {
      step += 1;
      // Staggered flip on satellite cards to reveal accuracy/outcome %
      const satellites = grid.querySelectorAll('.orbit-satellite-node .flip-card');
      satellites.forEach((card, idx) => {
        if (!card.matches(':hover')) {
          const shouldFlip = (step + idx) % 2 === 1;
          card.classList.toggle('is-flipped', shouldFlip);
        }
      });
    }, 4500);
  }

  /* ========================================================================
     UTILITIES: COPY BUTTONS, SCROLL REVEAL & BACK TO TOP
     ======================================================================== */
  function initCopyButtons() {
    document.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const text = btn.getAttribute('data-copy');
        try {
          await navigator.clipboard.writeText(text);
          const original = btn.textContent;
          btn.textContent = 'Copied!';
          setTimeout(() => { btn.textContent = original; }, 1600);
        } catch {
          btn.textContent = 'Copy manually';
        }
      });
    });
  }

  let sharedScrollObserver = null;

  function observeScrollElements() {
    if (!sharedScrollObserver) {
      sharedScrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          entry.target.classList.toggle('visible', entry.isIntersecting);
        });
      }, { threshold: 0.05 });
    }

    document.querySelectorAll('.reveal, .gantt-milestone-card, .gantt-chart-wrap, .doc-card, .tool-category-card, .card-surface, .timeline-item, .edu-item, .contact-row').forEach(el => {
      sharedScrollObserver.observe(el);
    });
  }

  function initScrollReveal() {
    // Wait two animation frames so initial hidden/scaled states paint before IntersectionObserver adds .visible
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        observeScrollElements();
      });
    });
  }

  function initBackToTop() {
    const backToTop = document.getElementById('backToTopBtn');
    if (!backToTop) return;

    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
  }

  /* ========================================================================
     PROJECTS.JSON LOADER & VISUAL PROJECT MANAGER EDITOR
     ======================================================================== */
  async function loadProjectsSource() {
    if (typeof PORTFOLIO_DATA === 'undefined') return;

    const savedCustom = localStorage.getItem('ba_portfolio_custom_projects');
    if (savedCustom) {
      try {
        const parsed = JSON.parse(savedCustom);
        if (Array.isArray(parsed) && parsed.length) {
          PORTFOLIO_DATA.projects = parsed;
        }
      } catch {
        localStorage.removeItem('ba_portfolio_custom_projects');
      }
    }
  }

  function initProjectManager() {
    const modal = document.getElementById('projectManagerModal');
    const openBtn = document.getElementById('openProjectManagerBtn');
    const closeBtn = document.getElementById('closeProjectManagerBtn');
    const selectEl = document.getElementById('pmProjectSelect');
    const newBtn = document.getElementById('pmNewProjectBtn');
    const resetBtn = document.getElementById('pmResetBtn');
    const form = document.getElementById('pmForm');
    const dlJsBtn = document.getElementById('pmDownloadJsBtn');
    if (!modal || !openBtn || !form || typeof PORTFOLIO_DATA === 'undefined') return;

    let editingId = null;

    const populateSelect = () => {
      selectEl.innerHTML = PORTFOLIO_DATA.projects.map(p =>
        `<option value="${p.id}">${p.title}${p.isPlaceholder ? ' (Placeholder)' : ''}</option>`
      ).join('');
    };

    const fillForm = (project) => {
      editingId = project ? project.id : null;
      document.getElementById('pmTitle').value = project?.title || '';
      document.getElementById('pmClient').value = project?.client || '';
      document.getElementById('pmTimeline').value = project?.timeline || '';
      document.getElementById('pmRole').value = project?.role || '';
      document.getElementById('pmPercent').value = project?.achievementPercent || '';
      document.getElementById('pmPercentLabel').value = project?.achievementLabel || '';
      document.getElementById('pmProblem').value = project?.problem || '';
      document.getElementById('pmApproach').value = project?.approach || '';
      document.getElementById('pmOutcome').value = project?.outcome || '';
      document.getElementById('pmTools').value = (project?.tools || []).join(', ');
      document.getElementById('pmMethodologies').value = (project?.methodologies || ['Agile']).join(', ');
      document.getElementById('pmFramework').value = (project?.frameworks && project.frameworks[0]) || 'Scrum Board';
      document.getElementById('pmStartYear').value = project?.gantt?.startYear ?? 2024.0;
      document.getElementById('pmEndYear').value = project?.gantt?.endYear ?? 2025.5;
    };

    const refreshAllViews = () => {
      renderProjectFilters();
      renderToolsGrid();
      renderProjectsGrid();
      renderGanttChart();
      updateHeaderHighlights();
    };

    openBtn.addEventListener('click', () => {
      populateSelect();
      const current = PORTFOLIO_DATA.projects.find(p => p.id === state.focusedProjectId) || PORTFOLIO_DATA.projects[0];
      if (current) {
        selectEl.value = current.id;
        fillForm(current);
      }
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });

    closeBtn.addEventListener('click', () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeBtn.click();
    });

    selectEl.addEventListener('change', () => {
      const found = PORTFOLIO_DATA.projects.find(p => p.id === selectEl.value);
      if (found) fillForm(found);
    });

    newBtn.addEventListener('click', () => {
      fillForm(null);
      document.getElementById('pmTitle').focus();
    });

    resetBtn.addEventListener('click', () => {
      localStorage.removeItem('ba_portfolio_custom_projects');
      PORTFOLIO_DATA.projects = JSON.parse(JSON.stringify(DEFAULT_PROJECTS));
      populateSelect();
      if (PORTFOLIO_DATA.projects[0]) {
        selectEl.value = PORTFOLIO_DATA.projects[0].id;
        fillForm(PORTFOLIO_DATA.projects[0]);
      }
      refreshAllViews();
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('pmTitle').value.trim();
      const client = document.getElementById('pmClient').value.trim();
      if (!title || !client) return;

      const splitCsv = (val) => val.split(',').map(s => s.trim()).filter(Boolean);
      const startYear = parseFloat(document.getElementById('pmStartYear').value) || 2024.0;
      const endYear = parseFloat(document.getElementById('pmEndYear').value) || 2025.5;
      const startQ = Math.min(20, Math.max(1, Math.round((startYear - 2021) * 4) + 1));
      const endQ = Math.min(20, Math.max(startQ, Math.round((endYear - 2021) * 4)));

      const existing = editingId ? PORTFOLIO_DATA.projects.find(p => p.id === editingId) : null;
      const newId = existing ? existing.id : `project-${Date.now()}`;

      const updatedObj = {
        id: newId,
        title,
        client,
        timeline: document.getElementById('pmTimeline').value.trim() || 'Enterprise Initiative',
        role: document.getElementById('pmRole').value.trim() || 'Business Analyst',
        problem: document.getElementById('pmProblem').value.trim(),
        approach: document.getElementById('pmApproach').value.trim(),
        outcome: document.getElementById('pmOutcome').value.trim(),
        achievementPercent: document.getElementById('pmPercent').value.trim() || '—',
        achievementLabel: document.getElementById('pmPercentLabel').value.trim() || 'Key Outcome',
        methodologies: splitCsv(document.getElementById('pmMethodologies').value),
        frameworks: [document.getElementById('pmFramework').value],
        tools: splitCsv(document.getElementById('pmTools').value),
        visualSlot: existing?.visualSlot || 'Replaceable Graphic: Project Architecture / Flow',
        isPlaceholder: false,
        includeInCharts: existing?.includeInCharts ?? false,
        chartMetric: existing?.chartMetric ?? null,
        gantt: {
          startYear,
          endYear,
          color: existing?.gantt?.color || 'blue',
          deliverables: (existing?.gantt?.deliverables && existing.gantt.deliverables.length)
            ? existing.gantt.deliverables
            : [{ task: `${title} Delivery`, startQ, endQ }]
        }
      };

      if (existing) {
        const idx = PORTFOLIO_DATA.projects.findIndex(p => p.id === existing.id);
        PORTFOLIO_DATA.projects[idx] = updatedObj;
      } else {
        PORTFOLIO_DATA.projects.push(updatedObj);
      }

      localStorage.setItem('ba_portfolio_custom_projects', JSON.stringify(PORTFOLIO_DATA.projects));
      state.focusedProjectId = updatedObj.id;
      populateSelect();
      selectEl.value = updatedObj.id;
      editingId = updatedObj.id;
      refreshAllViews();
      closeBtn.click();
    });

    const triggerDownload = (filename, content, mime) => {
      const blob = new Blob([content], { type: mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    };

    dlJsBtn.addEventListener('click', () => {
      const content = `const PORTFOLIO_DATA = ${JSON.stringify(PORTFOLIO_DATA, null, 2)};\n`;
      triggerDownload('portfolio-data.js', content, 'application/javascript');
    });
  }
})();
