'use client';

import { useEffect, useState } from 'react';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const projects = [
  {
    id: 'echoes',
    title: '明日回声',
    cn: '关于记忆与时间的未来寓言',
    type: 'AI微电影',
    category: 'AI微电影',
    image: '/assets/work-orbit.png',
    intro: '一场关于记忆、时间与自我重构的视觉实验。',
    highlight: '从概念、分镜到影像生成，构建完整的未来叙事空间。',
    role: '创意 / 导演 / AI影像 / 剪辑',
    year: '2026',
  },
  {
    id: 'nocturne',
    title: '夜城漫游',
    cn: '雨夜城市里的算法之梦',
    type: 'AI短剧',
    category: 'AI短剧',
    image: '/assets/work-rain.png',
    intro: '雨夜城市里，一段被算法遗忘的相遇。',
    highlight: '持续角色与场景控制，建立具有电影感的连续叙事。',
    role: '策划 / 分镜 / AI视频 / 后期',
    year: '2026',
  },
  {
    id: 'aura',
    title: '光的轨迹',
    cn: '奢华产品概念视觉',
    type: 'AI广告片',
    category: 'AI广告片',
    image: '/assets/work-luxury.png',
    intro: '以光、晶体与流动质感重塑奢华产品表达。',
    highlight: '用AI建立高完成度产品视觉，适配品牌发布与社交传播。',
    role: '视觉创意 / AI制作 / 动态设计',
    year: '2026',
  },
  {
    id: 'frame-zero',
    title: '零号片场',
    cn: '在真实与生成之间',
    type: '品牌视觉',
    category: '品牌视觉',
    image: '/assets/hero-cinema.png',
    intro: '在真实与生成之间，建立品牌的影像宇宙。',
    highlight: '从视觉母题到动态内容，形成可持续扩展的品牌语言。',
    role: '概念 / 艺术指导 / AI工作流',
    year: '2026',
  },
  {
    id: 'silver-rain',
    title: '银雨',
    cn: '东方未来城市漫剧',
    type: 'AI漫剧',
    category: 'AI漫剧',
    image: '/assets/work-rain.png',
    intro: '东方城市想象与成人向图像叙事的融合。',
    highlight: '统一人物风格、镜头语言与节奏，探索漫剧的新质感。',
    role: '编导 / 视觉设定 / AI生成',
    year: '2026',
  },
];

const filters = ['全部', 'AI短剧', 'AI广告片', 'AI微电影', 'AI漫剧', '品牌视觉'];

function Arrow({ diagonal = false }) {
  return <span className={diagonal ? 'arrow diagonal' : 'arrow'} aria-hidden="true">↗</span>;
}

export default function Home() {
  const [filter, setFilter] = useState('全部');
  const [activeProject, setActiveProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeProject || menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [activeProject, menuOpen]);

  const visibleProjects = filter === '全部'
    ? projects
    : projects.filter((item) => item.type === filter);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className={scrolled ? 'nav scrolled' : 'nav'}>
        <a className="brand" href="#top" onClick={closeMenu} aria-label="LULU AI STUDIO 首页">
          <span>LULU</span><span className="brand-light">AI STUDIO</span>
        </a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="主导航">
          <a href="#work" onClick={closeMenu}>作品</a>
          <a href="#about" onClick={closeMenu}>关于我</a>
          <a href="#services" onClick={closeMenu}>创作服务</a>
          <a href="#contact" onClick={closeMenu}>联系</a>
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="打开导航" aria-expanded={menuOpen}>
          <span></span><span></span>
        </button>
      </header>

      <section className="hero" id="top">
        <div className="hero-media" aria-hidden="true">
          <img src={`${basePath}/assets/hero-cinema.png`} alt="" />
          <div className="hero-vignette"></div>
          <div className="hero-glow"></div>
        </div>
        <div className="hero-content">
          <p className="eyebrow reveal">AI影视 · 视觉导演 · 品牌叙事</p>
          <h1 className="hero-title reveal delay-1">
            <span>想象。</span>
            <span>导演。</span>
            <span className="gradient-text">创造。</span>
          </h1>
          <div className="hero-bottom reveal delay-2">
            <p>用 AI 拓展影像叙事的边界。<br />为故事与品牌，创造新的视觉可能。</p>
            <a className="circle-link" href="#work" aria-label="查看作品"><span>查看<br/>作品</span><Arrow /></a>
          </div>
        </div>
        <div className="hero-index"><span>01</span><span className="line"></span><span>05</span></div>
        <div className="scroll-cue">向下探索</div>
      </section>

      <section className="statement section-pad">
        <p className="section-label">创作理念</p>
        <div className="statement-grid">
          <h2>AI 是工具。<br /><span>故事是灵魂。</span></h2>
          <div className="statement-copy">
            <p>从一个想法，到一支完整的影片。</p>
            <p>我将导演思维、视觉设计与生成式技术结合，为短剧、广告、微电影与品牌内容建立独特的影像语言。</p>
          </div>
        </div>
      </section>

      <section className="work section-pad" id="work">
        <div className="section-head">
          <div><p className="section-label">精选案例</p><h2>代表作品</h2></div>
          <span className="work-count">共 {String(visibleProjects.length).padStart(2, '0')} 个项目</span>
        </div>
        <div className="filters" role="group" aria-label="作品筛选">
          {filters.map((item) => (
            <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>
          ))}
        </div>
        <div className="work-grid">
          {visibleProjects.map((project, index) => (
            <button className={`project-card ${index === 0 ? 'featured' : ''}`} key={project.id} onClick={() => setActiveProject(project)}>
              <div className="project-image">
                <img src={`${basePath}${project.image}`} alt={`${project.title} 项目封面`} />
                <div className="project-overlay"><span>查看项目</span><Arrow /></div>
                <span className="project-number">0{projects.indexOf(project) + 1}</span>
              </div>
              <div className="project-meta">
                <div><h3>{project.title}</h3><p>{project.cn}</p></div>
                <div className="project-type"><span>{project.category}</span><span>{project.year}</span></div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="about section-pad" id="about">
        <div className="about-visual">
          <img src={`${basePath}/assets/hero-cinema.png`} alt="LULU AI STUDIO 创作视觉" />
          <div className="about-mark">L</div>
          <p>人的审美判断<br/>× 机器的想象能力</p>
        </div>
        <div className="about-copy">
          <p className="section-label">关于 LULU</p>
          <h2>让技术隐于幕后，<br />让想象抵达银幕。</h2>
          <p className="lead">我是 LULU，一名 AI 影视导演与视觉创作者。</p>
          <p>我关注的不只是“生成画面”，而是如何用新的工具讲好一个故事。从创意策划、广告分镜、视觉设定，到AI视频生成、剪辑与工作流搭建，我提供完整的影像创作解决方案。</p>
          <div className="skills">
            <span>AI视频</span><span>视觉导演</span><span>广告分镜</span><span>短剧策划</span><span>品牌影像</span><span>AI工作流</span>
          </div>
        </div>
      </section>

      <section className="services section-pad" id="services">
        <p className="section-label">创作能力</p>
        <div className="services-head"><h2>从创意到成片</h2><p>独立创作，也能协同团队。<br/>为每个项目匹配合适的AI制作路径。</p></div>
        <div className="service-list">
          {[
            ['01', 'AI 影视创作', '短剧 · 微电影 · 漫剧', '从选题、剧本、分镜到完整成片。'],
            ['02', '品牌视觉内容', '广告片 · 概念片 · 社交内容', '把品牌信息转化为有记忆点的视觉叙事。'],
            ['03', '视觉开发', '概念设计 · 角色 · 场景', '建立统一的美术方向与镜头语言。'],
            ['04', 'AI 工作流', '流程设计 · 效率优化 · 顾问', '为团队搭建稳定、可复用的创作流程。'],
          ].map(([num, title, tags, desc]) => (
            <div className="service-row" key={num}>
              <span>{num}</span><h3>{title}</h3><p>{tags}</p><p>{desc}</p><Arrow />
            </div>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-glow"></div>
        <p className="section-label">开启一次创作对话</p>
        <h2>有一个故事<br/>想要<span>实现？</span></h2>
        <p>开放全职机会、品牌合作与独立项目。</p>
        <a className="contact-button" href="mailto:hello@luluai.studio"><span>联系合作</span><Arrow /></a>
        <div className="contact-details">
          <div><span>邮箱</span><a href="mailto:hello@luluai.studio">hello@luluai.studio</a></div>
          <div><span>社交平台</span><p>小红书 · 抖音 · 微信</p></div>
          <div><span>合作范围</span><p>中国 · 支持全球远程合作</p></div>
        </div>
      </section>

      <footer><a className="brand" href="#top"><span>LULU</span><span className="brand-light">AI STUDIO</span></a><p>© 2026 LULU AI STUDIO</p><a href="#top">返回顶部 ↑</a></footer>

      {activeProject && (
        <div className="modal" role="dialog" aria-modal="true" aria-label={`${activeProject.title} 项目详情`} onMouseDown={(e) => e.target === e.currentTarget && setActiveProject(null)}>
          <div className="modal-panel">
            <button className="modal-close" onClick={() => setActiveProject(null)} aria-label="关闭项目详情">×</button>
            <div className="modal-hero"><img src={`${basePath}${activeProject.image}`} alt={`${activeProject.title} 项目视觉`} /><div className="modal-shade"></div><div className="modal-title"><p>{activeProject.category} · {activeProject.year}</p><h2>{activeProject.title}</h2><span>{activeProject.cn}</span></div></div>
            <div className="modal-body">
              <div className="modal-intro"><p className="section-label">项目概述</p><h3>{activeProject.intro}</h3></div>
              <div className="modal-info"><div><span>负责内容</span><p>{activeProject.role}</p></div><div><span>核心亮点</span><p>{activeProject.highlight}</p></div></div>
              <div className="media-placeholder"><span>▶</span><p>真实视频素材加入后，将在此处播放完整作品</p></div>
              <p className="placeholder-note">当前项目内容为视觉占位案例。替换路径：public/assets 与 app/page.js 项目数据。</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
