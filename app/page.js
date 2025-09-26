'use client'

import { useEffect, useState } from 'react'
import BusinessChart from './components/Chart'

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [isLightTheme, setIsLightTheme] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleTheme = () => {
    setIsLightTheme(!isLightTheme)
    document.body.classList.toggle('light-theme', !isLightTheme)
  }

  if (!mounted) return null

  return (
    <>
      {/* 主题切换按钮 */}
      <button 
        onClick={toggleTheme}
        className="fixed top-4 right-4 z-50 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center transition-all hover:bg-white/20"
        style={{ border: '1px solid rgba(255, 255, 255, 0.1)' }}
      >
        <i className={`fas text-xl ${isLightTheme ? 'fa-moon text-indigo-600' : 'fa-sun text-yellow-400'}`}></i>
      </button>
      
      <main className="bento-grid">
      {/* 主标题区域 - 固定深色背景确保文字清晰 */}
      <div className="bento-item flex flex-col justify-center p-8 relative overflow-hidden" style={{gridColumn: '1 / 3', gridRow: '1 / 2', background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)', border: '2px solid #4f46e5', boxShadow: '0 4px 20px rgba(79, 70, 229, 0.4)'}}>
        <div className="relative z-10">
          <h1 className="text-6xl font-black mb-4 leading-tight" style={{color: '#ffffff !important'}}>
            <span style={{color: '#ffffff !important', fontWeight: '950', textShadow: '0 3px 6px rgba(0,0,0,0.5)', fontSize: '1.1em', letterSpacing: '0.1em'}}>久溢</span>
          </h1>
          <p className="text-2xl font-bold mb-2" style={{color: '#a5b4fc'}}>十年两家工行汽车分期TOP3全国助贷合作机构</p>
          <p className="text-xl font-semibold" style={{color: '#c7d2fe'}}>技术负责人</p>
        </div>
        <div className="absolute top-4 right-4 float-animation">
          <i className="fas fa-code text-4xl text-white opacity-80"></i>
        </div>
      </div>

      {/* 专业技能区域 */}
      <div className="bento-item p-6 relative" style={{gridColumn: '3 / 4', gridRow: '1 / 2'}}>
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20"></div>
        <div className="relative z-10 h-full flex flex-col">
          <h3 className="text-2xl font-bold mb-4 text-white">专业技能</h3>
          <div className="space-y-3 flex-1">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mr-3"></div>
              <span className="text-lg font-semibold">全链路系统设计</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full mr-3"></div>
              <span className="text-lg font-semibold">0到1产品开发</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mr-3"></div>
              <span className="text-lg font-semibold">助贷信息系统</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mr-3"></div>
              <span className="text-lg font-semibold">技术架构设计</span>
            </div>
          </div>
        </div>
      </div>

      {/* 数据可视化区域 */}
      <div className="bento-item p-6 relative" style={{gridColumn: '4 / 5', gridRow: '1 / 2'}}>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10"></div>
        <div className="relative z-10 h-full">
          <h3 className="text-2xl font-bold mb-4 text-white">业务数据（季度业务增长率）</h3>
          <div className="chart-container">
            <BusinessChart />
          </div>
        </div>
        <div className="absolute bottom-4 right-4 pulse-animation">
          <i className="fas fa-chart-line text-2xl text-cyan-400"></i>
        </div>
      </div>

      {/* 项目经验区域 */}
      <div className="bento-item p-8 relative" style={{gridColumn: '1 / 3', gridRow: '2 / 4'}}>
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10"></div>
        <div className="relative z-10 h-full">
          <h3 className="text-3xl font-bold mb-6 text-white">核心项目经验</h3>
          <div className="grid grid-cols-2 gap-6 h-full">
            <div className="space-y-4">
              <div className="bg-white/5 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex items-center mb-2">
                  <i className="fas fa-rocket text-xl text-green-400 mr-3"></i>
                  <h4 className="text-lg font-bold">助贷平台架构</h4>
                </div>
                <p className="text-gray-300 text-sm">从零设计并开发完整的汽车分期助贷信息系统</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex items-center mb-2">
                  <i className="fas fa-shield-alt text-xl text-blue-400 mr-3"></i>
                  <h4 className="text-lg font-bold">风控系统</h4>
                </div>
                <p className="text-gray-300 text-sm">构建智能化风险评估与控制系统</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex items-center mb-2">
                  <i className="fas fa-certificate text-xl text-yellow-400 mr-3"></i>
                  <h4 className="text-lg font-bold">国家高新技术企业认定</h4>
                </div>
                <p className="text-gray-300 text-sm">主导技术创新与研发体系建设，成功获得2022年国家高新技术认证</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex items-center mb-2">
                  <i className="fas fa-database text-xl text-purple-400 mr-3"></i>
                  <h4 className="text-lg font-bold">数据处理平台</h4>
                </div>
                <p className="text-gray-300 text-sm">高效处理海量金融数据，支持实时决策</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-white/5 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex items-center mb-2">
                  <i className="fas fa-mobile-alt text-xl text-cyan-400 mr-3"></i>
                  <h4 className="text-lg font-bold">移动端应用</h4>
                </div>
                <p className="text-gray-300 text-sm">开发用户友好的移动端助贷应用</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex items-center mb-2">
                  <i className="fas fa-robot text-xl text-pink-400 mr-3"></i>
                  <h4 className="text-lg font-bold">智能体系统</h4>
                </div>
                <p className="text-gray-300 text-sm">智能体可以训练成企业的'数字分身'</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex items-center mb-2">
                  <i className="fas fa-file-invoice-dollar text-xl text-teal-400 mr-3"></i>
                  <h4 className="text-lg font-bold">AI流水解析平台</h4>
                </div>
                <p className="text-gray-300 text-sm">利用人工智能技术自动解析和分析企业流水数据，提供智能财务洞察</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex items-center mb-2">
                  <i className="fas fa-server text-xl text-amber-400 mr-3"></i>
                  <h4 className="text-lg font-bold">企业AI私有化解决方案</h4>
                </div>
                <p className="text-gray-300 text-sm">为企业提供安全可控的AI技术私有化部署与定制化开发服务</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 技术栈区域 */}
      <div className="bento-item p-6 relative" style={{gridColumn: '3 / 4', gridRow: '2 / 4'}}>
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-red-500/10"></div>
        <div className="relative z-10">
          <h3 className="text-2xl font-bold mb-4 text-white">技术栈</h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/10 rounded-lg p-3 text-center backdrop-blur-sm">
              <i className="fab fa-node-js text-2xl text-green-400 mb-2"></i>
              <p className="text-sm font-semibold">Node.js</p>
            </div>
            <div className="bg-white/10 rounded-lg p-3 text-center backdrop-blur-sm">
              <i className="fab fa-python text-2xl text-blue-400 mb-2"></i>
              <p className="text-sm font-semibold">Python</p>
            </div>
            <div className="bg-white/10 rounded-lg p-3 text-center backdrop-blur-sm">
              <i className="fab fa-java text-2xl text-orange-400 mb-2"></i>
              <p className="text-sm font-semibold">Java</p>
            </div>
            <div className="bg-white/10 rounded-lg p-3 text-center backdrop-blur-sm">
              <i className="fas fa-leaf text-2xl text-green-500 mb-2"></i>
              <p className="text-sm font-semibold">Spring</p>
            </div>
            <div className="bg-white/10 rounded-lg p-3 text-center backdrop-blur-sm">
              <i className="fab fa-php text-2xl text-purple-600 mb-2"></i>
              <p className="text-sm font-semibold">PHP</p>
            </div>
            <div className="bg-white/10 rounded-lg p-3 text-center backdrop-blur-sm">
              <i className="fas fa-code text-2xl text-red-400 mb-2"></i>
              <p className="text-sm font-semibold">Laravel</p>
            </div>
            <div className="bg-white/10 rounded-lg p-3 text-center backdrop-blur-sm">
              <i className="fas fa-database text-2xl text-purple-400 mb-2"></i>
              <p className="text-sm font-semibold">PostgreSQL</p>
            </div>
            <div className="bg-white/10 rounded-lg p-3 text-center backdrop-blur-sm">
              <i className="fas fa-database text-2xl text-blue-600 mb-2"></i>
              <p className="text-sm font-semibold">MySQL</p>
            </div>
            <div className="bg-white/10 rounded-lg p-3 text-center backdrop-blur-sm">
              <i className="fab fa-react text-2xl text-cyan-400 mb-2"></i>
              <p className="text-sm font-semibold">React</p>
            </div>
            <div className="bg-white/10 rounded-lg p-3 text-center backdrop-blur-sm">
              <i className="fas fa-robot text-2xl text-blue-400 mb-2"></i>
              <p className="text-sm font-semibold">Coze</p>
            </div>
            <div className="bg-white/10 rounded-lg p-3 text-center backdrop-blur-sm">
              <i className="fas fa-brain text-2xl text-violet-400 mb-2"></i>
              <p className="text-sm font-semibold">Dify</p>
            </div>
            <div className="bg-white/10 rounded-lg p-3 text-center backdrop-blur-sm">
              <i className="fas fa-network-wired text-2xl text-indigo-400 mb-2"></i>
              <p className="text-sm font-semibold">N8N</p>
            </div>
            <div className="bg-white/10 rounded-lg p-3 text-center backdrop-blur-sm">
              <i className="fas fa-images text-2xl text-pink-400 mb-2"></i>
              <p className="text-sm font-semibold">ComfyUI</p>
            </div>
            <div className="bg-white/10 rounded-lg p-3 text-center backdrop-blur-sm">
              <i className="fas fa-network-wired text-2xl text-orange-400 mb-2"></i>
              <p className="text-sm font-semibold">API</p>
            </div>
            <div className="bg-white/10 rounded-lg p-3 text-center backdrop-blur-sm">
              <i className="fas fa-puzzle-piece text-2xl text-green-400 mb-2"></i>
              <p className="text-sm font-semibold">插件</p>
            </div>
          </div>
        </div>
      </div>

      {/* 联系方式区域 */}
      <div className="bento-item p-6 relative" style={{gridColumn: '4 / 5', gridRow: '2 / 3'}}>
        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-green-500/10"></div>
        <div className="relative z-10 h-full flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white mb-2">联系方式</h3>
            <p className="text-gray-300 text-sm">技术交流与合作</p>
          </div>
          <div className="flex space-x-4">
            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-white/20 transition-all cursor-pointer">
              <i className="fab fa-weixin text-xl text-green-400"></i>
            </div>
            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-white/20 transition-all cursor-pointer">
              <i className="fas fa-envelope text-xl text-green-400"></i>
            </div>
            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-white/20 transition-all cursor-pointer">
              <i className="fab fa-github text-xl text-gray-400"></i>
            </div>
          </div>
        </div>
      </div>

      {/* 装饰性元素 */}
      <div className="bento-item relative overflow-hidden" style={{gridColumn: '4 / 5', gridRow: '3 / 4'}}>
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-rose-500/20"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-24 h-24 border-2 border-pink-400/30 rounded-full animate-spin" style={{animationDuration: '8s'}}></div>
          <div className="absolute w-16 h-16 border-2 border-rose-400/40 rounded-full animate-spin" style={{animationDuration: '6s', animationDirection: 'reverse'}}></div>
        </div>
      </div>
    </main>
    </>
  )
}