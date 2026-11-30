'use strict';
(function () {
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let observer;
  window.disposeRrcProject = () => { observer?.disconnect(); observer = null; document.body.classList.remove('rrc-active'); };
  window.renderRRCProject = function (project) {
    window.disposeRrcProject();
    const lang = window.ROXIE_LANGUAGE === 'en' ? 'en' : 'zh';
    const t = value => typeof value === 'string' ? value : value?.[lang] || '';
    const data = window.RRC_CASEFILE;
    const dossierURL = 'assets/rrc-design-dossier.pdf?v=20261201-r4';
    const processNumber = String(data.sections.length + 2).padStart(2,'0');
    const fileMeta = data.dossier ? `${data.dossier.pages} ${lang==='en'?'pages':'頁'} · ${lang==='en'?'Approximately':'約'} ${data.dossier.sizeMB} MB` : '';
    const subtitle = lang === 'zh' ? escape(t(data.subtitle)).replace('，','，<br>') : escape(t(data.subtitle));
    const words = lang === 'en' ? {
      back:'← Design / Back to works', type:'SUMMER INTERNSHIP / HEALTH PROMOTION DESIGN',
      role:'MY CONTRIBUTION', tools:'TOOLS', brief:'The context & my role', responsibilities:'What I worked on',
      index:'Project chapters', view:'View full artwork ↗', figure:'Enlarge: ', process:'Working process',
      processTitle:'From supplied copy to connected visual materials.', download:'Download the bilingual design dossier',
      downloadNote:'A structured PDF with original artwork, project context and design explanations in Chinese and English.',
      closing:'WHAT CONNECTS THE WORK', more:'Continue exploring Design', file:'PROJECT FILE / PDF'
    } : {
      back:'← Design / 返回設計作品', type:'暑期實習 / 健康推廣視覺設計',
      role:'我的工作', tools:'設計工具', brief:'項目背景與工作內容', responsibilities:'我負責的工作',
      index:'項目章節', view:'放大閱讀完整原圖 ↗', figure:'放大：', process:'工作方式',
      processTitle:'從團隊提供的文字，到互相連繫的視覺物料。', download:'下載中英雙語設計檔案',
      downloadNote:'按類型整理的 PDF，包含原圖、項目背景，以及中英文設計說明。',
      closing:'連起整個項目的設計思考', more:'繼續探索 Design', file:'項目檔案 / PDF'
    };
    const figure = image => {
      const size = data.dimensions[image.file];
      const ratio = size[0] / size[1];
      const display = ['compact','small','narrow','calendar','ensemble'].includes(image.display) ? 'rrc-'+image.display : '';
      const quote = image.quote ? `<blockquote class="rrc-quote" lang="en">“${escape(image.quote)}”</blockquote>` : '';
      return `<figure class="rrc-figure ${display} ${ratio < .85 ? 'rrc-portrait' : ratio > 2.3 ? 'rrc-strip' : ''}">${quote}<button class="image-zoom" data-zoom="${escape(image.file)}" aria-label="${escape(words.figure+t(image.caption))}"><img src="assets/${escape(image.file)}" width="${size[0]}" height="${size[1]}" alt="${escape(t(image.caption))}" loading="lazy" decoding="async"><span>${words.view}</span></button><figcaption>${escape(t(image.caption))}</figcaption></figure>`;
    };
    const main = document.querySelector('main');
    document.body.classList.add('rrc-active');
    main.className = 'rrc-detail';
    main.innerHTML = `<div class="rrc-shell"><section class="rrc-top"><a class="back-link" href="#/design">${words.back}</a><span>ROXIE WANG / RED RIBBON CENTRE</span></section><section class="rrc-hero"><div><p class="rrc-eyebrow">${words.type}</p><h1>Red Ribbon<br><em>Centre</em><i aria-hidden="true">✳</i></h1><p class="rrc-subtitle">${subtitle}</p><p class="rrc-organisation">${escape(t(data.organisation))}</p></div><figure class="rrc-cover"><img src="assets/rrc-cover.png" width="367" height="316" alt="${lang==='en'?'Roxie’s original waving yellow character':'Roxie 原創的黃色揮手角色'}" fetchpriority="high"></figure></section><section class="rrc-overview" id="rrc-brief"><div><p class="rrc-eyebrow">01 / ${words.brief}</p><p class="rrc-lead">${escape(t(data.intro))}</p><p class="rrc-credit">${escape(t(data.credit))}</p></div><dl><dt>${words.role}</dt><dd>${escape(t(data.role))}</dd><dt>${words.tools}</dt><dd>Adobe Photoshop<br>Adobe Illustrator<br>Adobe InDesign</dd></dl><div class="rrc-responsibilities"><h2>${words.responsibilities}</h2><ol>${data.responsibilities.map(r=>`<li>${escape(t(r))}</li>`).join('')}</ol></div></section></div><nav class="rrc-index" aria-label="${words.index}"><div><button data-rrc-target="rrc-brief">01 ${lang==='en'?'Overview':'項目背景'}</button>${data.sections.map((s,i)=>`<button data-rrc-target="rrc-${s.id}">${String(i+2).padStart(2,'0')} ${escape(t(s.label))}</button>`).join('')}<button data-rrc-target="rrc-process">${processNumber} ${words.process}</button><a href="${dossierURL}" download>PDF ↓</a></div></nav><div class="rrc-shell">${data.sections.map((section,i)=>`<section class="rrc-chapter" id="rrc-${section.id}" aria-labelledby="rrc-heading-${section.id}"><header class="rrc-chapter-head"><p class="rrc-eyebrow">${String(i+2).padStart(2,'0')} / ${escape(t(section.label))}</p><h2 id="rrc-heading-${section.id}">${escape(t(section.title))}</h2><p>${escape(t(section.intro))}</p></header>${section.blocks.map(block=>`<article class="rrc-block ${escape(block.layout||'')}"><div class="rrc-block-copy"><h3>${escape(t(block.title))}</h3><div><p>${escape(t(block.text))}</p>${block.points?`<ul>${block.points.map(point=>`<li>${escape(t(point))}</li>`).join('')}</ul>`:''}</div></div><div class="rrc-figures">${block.images.map(figure).join('')}</div></article>`).join('')}</section>`).join('')}<section class="rrc-process" id="rrc-process"><header class="rrc-chapter-head"><p class="rrc-eyebrow">${processNumber} / ${words.process}</p><h2>${words.processTitle}</h2></header><div class="rrc-process-steps">${data.process.map((step,i)=>`<article><span>${String(i+1).padStart(2,'0')}</span><h3>${escape(t(step.title))}</h3><p>${escape(t(step.text))}</p></article>`).join('')}</div><div class="rrc-closing"><p class="rrc-eyebrow">${words.closing}</p><p>${escape(t(data.closing))}</p></div></section><section class="rrc-download"><div><p class="rrc-eyebrow">${words.file}</p><h2>${words.download}</h2><p>${words.downloadNote}</p><p class="rrc-file-meta">${fileMeta}</p></div><a href="${dossierURL}" download>${lang==='en'?'Download PDF':'下載 PDF'}<span>↓</span></a></section><a class="rrc-end" href="#/design">${words.more}<span>↗</span></a></div>`;
    main.querySelectorAll('[data-rrc-target]').forEach(button => button.addEventListener('click', () => {
      document.getElementById(button.dataset.rrcTarget)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth', block:'start'});
    }));
    observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      main.querySelectorAll('[data-rrc-target]').forEach(button => {
        if (button.dataset.rrcTarget === entry.target.id) button.setAttribute('aria-current','location');
        else button.removeAttribute('aria-current');
      });
    }), {rootMargin:'-80px 0px -68% 0px'});
    main.querySelectorAll('#rrc-brief,.rrc-chapter,.rrc-process').forEach(section=>observer.observe(section));
  };
})();
