import Link from "next/link"
import { Github, Twitter, Mail, Linkedin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* プロフィール情報 */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">K</span>
              </div>
              <span className="text-xl font-bold">釘子翼</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              就労移行支援事業所での訓練で取得した技術を使って
              様々なWebサイトやアプリケーションを制作し、現在も運営しています。
            </p>
          </div>

          {/* ナビゲーション */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">ナビゲーション</h3>
            <nav className="space-y-2">
              <Link 
                href="/" 
                className="block text-gray-300 hover:text-white transition-colors duration-200"
              >
                ホーム
              </Link>
              <Link 
                href="#works" 
                className="block text-gray-300 hover:text-white transition-colors duration-200"
              >
                作品一覧
              </Link>
            </nav>
          </div>

          {/* ソーシャルリンク */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">お問い合わせ</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-gray-400" />
                <p 
                  className="text-gray-300 transition-colors duration-200"
                >
                  zappagreat@yahoo.co.jp
                </p>
              </div>
              <div className="flex space-x-4">
                <a 
                  href="https://github.com/ZAPPAGREAT" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                  aria-label="GitHub"
                >
                  <Github size={20} />
                </a>
                <a 
                  href="https://x.com/zappa_great" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                  aria-label="Twitter"
                >
                  <Twitter size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* コピーライト */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 釘子翼. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
