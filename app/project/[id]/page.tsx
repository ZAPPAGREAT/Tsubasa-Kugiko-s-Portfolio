import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Github, ExternalLink, Calendar, Code, Users, Monitor, Smartphone } from "lucide-react"
import { projects } from "@/app/projects"
import { Card, CardContent } from "@/components/ui/card"

interface ProjectDetailPageProps {
  params: {
    id: string
  }
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const project = projects.find(p => p.id === id)
  
  if (!project) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* ヘッダーセクション */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Link 
            href="/" 
            className="inline-flex items-center text-gray-600 hover:text-blue-600 transition-colors duration-200 mb-6"
          >
            <ArrowLeft className="mr-2" size={20} />
            ポートフォリオに戻る
          </Link>
          
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="mb-6">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{project.title}</h1>
              <p className="text-xl text-gray-600 leading-relaxed">{project.description}</p>
            </div>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <span className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                <Code className="mr-2" size={16} />
                {project.tech}
              </span>
              <span className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                <Calendar className="mr-2" size={16} />
                2025年制作
              </span>
              <span className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                <Users className="mr-2" size={16} />
                個人制作
              </span>
            </div>
            
             <div className="flex flex-col sm:flex-row gap-4">
               <a 
                 href={project.url} 
                 target="_blank"
                 rel="noopener noreferrer"
                 className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
               >
                 <ExternalLink className="mr-2" size={20} />
                 サイトを見る
               </a>
               {project.githubUrl && (
                 <a 
                   href={project.githubUrl} 
                   target="_blank"
                   rel="noopener noreferrer"
                   className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                 >
                   <Github className="mr-2" size={20} />
                   GitHub
                 </a>
               )}
             </div>
          </div>
        </div>
      </section>

       {/* スクリーンショットセクション */}
       <section className="py-12 px-4 sm:px-6 lg:px-8">
         <div className="max-w-6xl mx-auto">
           <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">スクリーンショット</h2>
           <div className="grid gap-8 md:grid-cols-2">
             {/* デスクトップ版 */}
             <div className="space-y-4">
               <div className="flex items-center space-x-2 mb-4">
                 <Monitor className="text-gray-600" size={20} />
                 <h3 className="text-lg font-semibold text-gray-900">デスクトップ版</h3>
               </div>
              <div className="grid gap-6">
                {project.screenshots.desktop.map((src, idx) => (
                  <div key={idx} className="relative rounded-2xl overflow-hidden shadow-lg">
                    <Image
                      src={src}
                      alt={`${project.title} デスクトップ版スクリーンショット ${idx + 1}`}
                      width={1200}
                      height={800}
                      className="w-full h-auto"
                      priority={idx === 0}
                    />
                  </div>
                ))}
              </div>
             </div>

             {/* モバイル版 */}
            {project.screenshots.mobile && (
              <div className="space-y-4">
                <div className="flex items-center space-x-2 mb-4">
                  <Smartphone className="text-gray-600" size={20} />
                  <h3 className="text-lg font-semibold text-gray-900">モバイル版</h3>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
                  {(Array.isArray(project.screenshots.mobile)
                    ? project.screenshots.mobile
                    : [project.screenshots.mobile]
                  ).map((src, idx) => (
                    <div key={idx} className="flex justify-center">
                      <div className="relative w-64 h-auto rounded-2xl overflow-hidden shadow-lg">
                        <Image
                          src={src}
                          alt={`${project.title} モバイル版スクリーンショット ${idx + 1}`}
                          width={400}
                          height={800}
                          className="w-full h-auto"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
           </div>
         </div>
       </section>

       {/* プロジェクト詳細セクション */}
       <section className="py-12 px-4 sm:px-6 lg:px-8">
         <div className="max-w-4xl mx-auto">
           <div className="grid gap-8 lg:grid-cols-3">
            {/* メインコンテンツ */}
            <div className="lg:col-span-2 space-y-8">
              <Card className="rounded-2xl shadow-lg">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">プロジェクト概要</h2>
                  <div className="prose prose-gray max-w-none">
                    {project.overview}
                  </div>
                </CardContent>
              </Card>

               <Card className="rounded-2xl shadow-lg">
                 <CardContent className="p-8">
                   <h2 className="text-2xl font-bold text-gray-900 mb-4">技術スタック</h2>
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                     <div className="space-y-3">
                       <h3 className="font-semibold text-gray-900">フロントエンド</h3>
                       <ul className="text-gray-600 space-y-1">
                         {project.technologies.frontend.map((tech, index) => (
                           <li key={index}>• {tech}</li>
                         ))}
                       </ul>
                     </div>
                     <div className="space-y-3">
                       <h3 className="font-semibold text-gray-900">バックエンド</h3>
                       <ul className="text-gray-600 space-y-1">
                         {project.technologies.backend.map((tech, index) => (
                           <li key={index}>• {tech}</li>
                         ))}
                       </ul>
                     </div>
                     <div className="space-y-3">
                       <h3 className="font-semibold text-gray-900">ツール</h3>
                       <ul className="text-gray-600 space-y-1">
                         {project.technologies.tools.map((tech, index) => (
                           <li key={index}>• {tech}</li>
                         ))}
                       </ul>
                     </div>
                   </div>
                 </CardContent>
               </Card>
            </div>

            {/* サイドバー */}
            <div className="space-y-6">
              <Card className="rounded-2xl shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">プロジェクト情報</h3>
                   <div className="space-y-3">
                     <div className="flex justify-between">
                       <span className="text-gray-600">制作期間</span>
                       <span className="font-medium">{project.duration}</span>
                     </div>
                     <div className="flex justify-between">
                       <span className="text-gray-600">チーム規模</span>
                       <span className="font-medium">{project.teamSize}</span>
                     </div>
                     <div className="flex justify-between">
                       <span className="text-gray-600">役割</span>
                       <span className="font-medium">{project.role}</span>
                     </div>
                   </div>
                </CardContent>
              </Card>

              <Card className="rounded-2xl shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">関連作品</h3>
                  <div className="space-y-3">
                    {projects.filter(p => p.id !== project.id).slice(0, 2).map((relatedProject) => (
                      <Link 
                        key={relatedProject.id}
                        href={`/project/${relatedProject.id}`}
                        className="block p-3 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors duration-200"
                      >
                        <h4 className="font-medium text-gray-900">{relatedProject.title}</h4>
                        <p className="text-sm text-gray-600 mt-1">{relatedProject.tech}</p>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
