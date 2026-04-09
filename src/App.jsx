import React, { useEffect, useRef, useState } from 'react';

// ==========================================
// 1. SVG 图标集中管理字典 (严禁散落)
// ==========================================
const Icons = {
  Sparkles: ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
      <path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>
    </svg>
  ),
  Lightning: ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"/>
      <path d="m13 12-3 5h4l-3 5"/>
    </svg>
  ),
  Crown: ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/>
    </svg>
  ),
  Cog: ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
    </svg>
  ),
  Compass: ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
    </svg>
  ),
  CheckCircle: ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>
    </svg>
  ),
  Trophy: ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7c0 6 6 7 6 7s6-1 6-7V2Z"/>
    </svg>
  )
};

// ==========================================
// 2. 烟花特效组件 (Canvas)
// ==========================================
const Fireworks = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // 设置符合主题的颜色：翠绿、金黄、科技蓝、纯白
    const colors = ['#10b981', '#34d399', '#f59e0b', '#fbbf24', '#3b82f6', '#ffffff'];

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    class Particle {
      constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;
        this.velocity = {
          x: Math.cos(angle) * speed,
          y: Math.sin(angle) * speed
        };
        this.alpha = 1;
        this.friction = 0.95;
        this.gravity = 0.05;
        this.decay = Math.random() * 0.015 + 0.01;
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.restore();
      }
      update() {
        this.velocity.x *= this.friction;
        this.velocity.y *= this.friction;
        this.velocity.y += this.gravity;
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        this.alpha -= this.decay;
      }
    }

    let particles = [];

    const createFirework = (x, y) => {
      const color = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < 60; i++) {
        particles.push(new Particle(x, y, color));
      }
    };

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      // 创建拖影效果
      ctx.fillStyle = 'rgba(2, 6, 23, 0.2)'; // 配合背景色的拖影
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles = particles.filter(p => p.alpha > 0);
      particles.forEach(p => {
        p.update();
        p.draw();
      });

      // 随机自动燃放
      if (Math.random() < 0.03) {
        createFirework(
          Math.random() * canvas.width,
          Math.random() * (canvas.height * 0.5) // 主要在屏幕上半部分燃放
        );
      }
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 0.8 }}
    />
  );
};

// ==========================================
// 3. 主页面应用组件
// ==========================================
export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans relative overflow-x-hidden selection:bg-emerald-500/30">
      
      {/* 烟花背景层 */}
      <Fireworks />

      {/* 翡翠绿光晕装饰背景 */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* 内容主体区 */}
      <div className={`relative z-10 max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        
        {/* --- 头部标题 --- */}
        <header className="text-center mb-16 space-y-6">
          <div className="inline-flex items-center justify-center space-x-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-4 py-1.5 rounded-full text-sm font-medium tracking-wide shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            <Icons.Sparkles className="w-4 h-4" />
            <span>阶段性超预期战果汇报</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            革泰新品发布会<br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-200">
              12小时内实现极速截流与霸榜
            </span>
          </h1>
          <p className="max-w-3xl mx-auto text-lg text-slate-400 leading-relaxed">
            在刚哥和华杨哥的前期统筹指导下，我们打出的“定制化内容 + AI生成式引擎优化（GEO） + 传统SEO”组合拳，正在多点开花。
          </p>
        </header>

        {/* --- 核心战果网格 --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          
          {/* 卡片 1：短线见效快 (翠绿主题) */}
          <div className="group relative bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:bg-white/[0.05] transition-all duration-300 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-teal-400 shadow-[0_0_20px_rgba(16,185,129,0.8)]" />
            <div className="flex items-center space-x-4 mb-6">
              <div className="p-3 bg-emerald-500/20 rounded-xl text-emerald-400">
                <Icons.Lightning className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">短线见效快：极速截流</h2>
                <p className="text-emerald-400 font-medium">4月8日《美舟豹新品发布会》</p>
              </div>
            </div>
            <div className="space-y-5">
              <div className="bg-slate-900/50 rounded-2xl p-5 border border-slate-800">
                <div className="flex items-center space-x-3 mb-2">
                  <Icons.CheckCircle className="w-5 h-5 text-emerald-500" />
                  <h3 className="text-lg font-semibold text-slate-100">百度高位截流</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  低预算优选“搜狐号”等高权重平台首发。老板直搜“革泰新品发布会”，美舟豹文章高居<span className="text-emerald-300">资讯搜索首屏</span>，成功实现母品牌带子品牌的流量拦截。
                </p>
              </div>
              <div className="bg-slate-900/50 rounded-2xl p-5 border border-slate-800">
                <div className="flex items-center space-x-3 mb-2">
                  <Icons.CheckCircle className="w-5 h-5 text-emerald-500" />
                  <h3 className="text-lg font-semibold text-slate-100">AI 引擎极速入库</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  发布不到 12 小时，豆包大模型与知乎 AI 已成功抓取，并以极高权重列为<span className="text-emerald-300">参考源 Top 1</span>，响应速度远超预期。
                </p>
              </div>
            </div>
          </div>

          {/* 卡片 2：长线显威力 (金黄主题) */}
          <div className="group relative bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:bg-white/[0.05] transition-all duration-300 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-orange-500 shadow-[0_0_20px_rgba(245,158,11,0.8)]" />
            <div className="flex items-center space-x-4 mb-6">
              <div className="p-3 bg-amber-500/20 rounded-xl text-amber-400">
                <Icons.Crown className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">长线显威力：GEO霸榜</h2>
                <p className="text-amber-400 font-medium">3月27日《革泰S18新品发布会》</p>
              </div>
            </div>
            <div className="space-y-5">
              <div className="bg-slate-900/50 rounded-2xl p-5 border border-slate-800">
                <div className="flex items-center space-x-3 mb-2">
                  <Icons.Trophy className="w-5 h-5 text-amber-500" />
                  <h3 className="text-lg font-semibold text-slate-100">统治百度 AI 生态</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  经过半个月的语料发酵，在百度直搜 AI 与文心一言关于该发布会的总结中，核心参考源 Top 10 里，由我们部门发出的文章<span className="text-amber-300">强势占据 7 席</span>（含前4名绝对高优身位）。
                </p>
              </div>
              <div className="bg-slate-900/50 rounded-2xl p-5 border border-slate-800">
                <div className="flex items-center space-x-3 mb-2">
                  <Icons.Trophy className="w-5 h-5 text-amber-500" />
                  <h3 className="text-lg font-semibold text-slate-100">稳固品牌护城河</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  证明了品牌战略设计部的 GEO 投喂策略经受住了算法考验。用精心排版和结构化卖点（深山断网、续航等），成功迎合 AI 喜好，排在后位的依然是旧视频，高下立判。
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* --- 策略与规划网格 --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* 策略复盘 (跨两列，中性偏翡翠) */}
          <div className="lg:col-span-2 relative bg-white/[0.02] backdrop-blur-xl border border-white/5 rounded-3xl p-8">
             <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-white/10">
              <Icons.Cog className="w-6 h-6 text-teal-400" />
              <h2 className="text-xl font-bold text-white">幕后策略复盘：花小钱办大事</h2>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center text-xs font-bold mt-0.5 mr-4">1</span>
                <div>
                  <h4 className="text-slate-200 font-medium mb-1">精细化 A/B 稿，拒绝一稿多投</h4>
                  <p className="text-slate-400 text-sm">针对不同渠道受众，产出【科技向深度】与【事件向通稿】双版本，极大提升媒体收录率和AI抓取偏好。</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center text-xs font-bold mt-0.5 mr-4">2</span>
                <div>
                  <h4 className="text-slate-200 font-medium mb-1">前端技术赋能内容 (MVP)</h4>
                  <p className="text-slate-400 text-sm">通过自主搭建的腾讯云交互网页，对产品核心卖点进行高度结构化提炼，这种“喂饭式”语料极其契合当前大模型抓取逻辑。</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center text-xs font-bold mt-0.5 mr-4">3</span>
                <div>
                  <h4 className="text-slate-200 font-medium mb-1">高优渠道精准提纯</h4>
                  <p className="text-slate-400 text-sm">剔除无效冗余，将预算精准打在“中关村、太平洋、企鹅号、百家号”等阵地，同时利用零成本的搜狐号打出奇效。</p>
                </div>
              </li>
            </ul>
          </div>

          {/* 未来规划 (科技蓝主题) */}
          <div className="relative bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:bg-white/[0.05] transition-all duration-300">
             <div className="absolute top-0 right-0 w-1/2 h-1 bg-gradient-to-l from-blue-500 to-transparent shadow-[0_0_20px_rgba(59,130,246,0.6)]" />
             <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-white/10">
              <Icons.Compass className="w-6 h-6 text-blue-400" />
              <h2 className="text-xl font-bold text-white">预期与下一步</h2>
            </div>
            <div className="space-y-6">
              <div>
                <h4 className="text-blue-300 font-medium mb-2 text-sm flex items-center"><span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2"></span>客观看待波动</h4>
                <p className="text-slate-400 text-sm leading-relaxed">AI抓取具概率性与动态波动，随全网信息增加，生成结果会有变数。需保持理性预期。</p>
              </div>
              <div>
                <h4 className="text-blue-300 font-medium mb-2 text-sm flex items-center"><span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2"></span>持续推进追踪</h4>
                <p className="text-slate-400 text-sm leading-relaxed">追踪不同 Prompt 下的触发概率和长尾权重。持续丰富品牌语料库，沉淀部门独家的 <strong className="text-blue-200">GEO 常态化抗波动打法</strong>。</p>
              </div>
            </div>
          </div>

        </div>

        {/* --- 页脚信息 --- */}
        <footer className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-sm text-slate-500">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
             <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
                <span className="text-slate-300 font-bold">BD</span>
             </div>
             <div>
               <p className="font-semibold text-slate-300">品牌战略设计部</p>
               <p>大家辛苦了！首战告捷，再接再厉。</p>
             </div>
          </div>
          <div className="text-right flex flex-col items-center md:items-end space-y-1">
             <span className="bg-slate-900 px-3 py-1 rounded-full border border-slate-800">汇报人员：铭泽 ｜ 杨英姿</span>
             <span className="flex items-center"><Icons.Sparkles className="w-3 h-3 mr-1 opacity-50"/> 2026年4月9日</span>
          </div>
        </footer>

      </div>
    </div>
  );
}