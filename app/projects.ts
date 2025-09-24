export interface Project {
  id: string
  title: string
  description: string
  tech: string
  url: string
  githubUrl?: string
  detail: string
  overview: string
  features: string[]
  technologies: {
    frontend: string[]
    backend: string[]
    tools: string[]
  }
  duration: string
  role: string
  teamSize: string
  imageUrl?: string
  screenshots: {
    desktop: string[]
    mobile?: string | string[]
    tablet?: string
  }
}

export const projects: Project[] = [
    {
      id: "music",
      title: "ザッパワールディリア",
      description: "個人活動による、作詞作曲・音響編集の成果を紹介するWEBサイトです。",
      tech: "HTML、CSS、JavaScript、PHP、MySQL",
      url: "https://zappaworldillia.com/",
      githubUrl: "https://github.com/ZAPPAGREAT/zappaworldillia",
      detail: "音楽制作活動の成果を紹介するポートフォリオサイト。",
      overview: "個人の音楽制作活動を紹介するポートフォリオサイトです。オリジナル楽曲の公開、音響編集作品の紹介、フリーBGMの配布、PHPを使ったご依頼フォームなど、音楽関係の業務のWEBサイトを現在も運営しています。レスポンシブデザインを採用し、様々なデバイスで快適に閲覧できるよう配慮しました。",
      features: [
        "オリジナル楽曲のストリーミング再生",
        "制作過程の詳細な解説",
        "音響技術に関するブログ機能",
        "レスポンシブデザイン対応",
        "SEO最適化"
      ],
      technologies: {
        frontend: ["HTML5", "CSS3", "JavaScript"],
        backend: ["PHP", "MySQL"],
        tools: ["Git", "Cursor", "ChatGPT"]
      },
      duration: "4ヶ月",
      role: "フルスタック開発",
      teamSize: "個人",
      screenshots: {
        desktop: [
          "/images/zappaworldillia-top.png",
          "/images/zappaworldillia-works.png",
          "/images/zappaworldillia-free-BGM.png",
          "/images/zappaworldillia-commission.png"
        ],
        mobile: [
          "/images/zappaworldillia-top-rpv.png",
          "/images/zappaworldillia-works-rpv.png",
          "/images/zappaworldillia-free-BGM-rps.png",
          "/images/zappaworldillia-commission-rpv.png"
        ]
      }
    },
    {
      id: "novel",
      title: "【非公式二次創作】Fate/Singular",
      description: "版権作品、Fateシリーズを基盤とした非公式二次創作小説を公開するWebサイトです。",
      tech: "HTML、CSS、JavaScript、PHP、MySQL",
      url: "https://fate-singular-inf.online/",
      githubUrl: "https://github.com/ZAPPAGREAT/Fate-Singular",
      detail: "二次創作小説の公開プラットフォーム。",
      overview: "Fateシリーズの二次創作小説を公開するWebサイトです。MySQLを使用して、現時点で毎週月曜日と木曜日にストーリーを更新しつつ、現在も運営しています。なお、type-moon様公式ガイドラインは確認済みです。",
      features: [
        "Markdown形式での執筆支援",
        "章立て管理システム",
        "読者コメント機能",
        "タグ分類システム",
        "検索・フィルタリング機能"
      ],
      technologies: {
        frontend: ["HTML5", "CSS3", "JavaScript", "jQuery"],
        backend: ["PHP", "MySQL",],
        tools: ["Git", "Cursor", "ChatGPT"]
      },
      duration: "3ヶ月",
      role: "フルスタック開発",
      teamSize: "個人",
      screenshots: {
        desktop: [
            "/images/fate-s-top.png",
            "/images/fate-s-contents.png",
            "/images/fate-s-story.png",
            "/images/fate-s-characters.png",
            "/images/fate-s-about.png"
          ],
        mobile:  [
            "/images/fate-s-top-rpv.png",
            "/images/fate-s-contents-rpv.png",
            "/images/fate-s-story-rpv.png",
            "/images/fate-s-characters-rpv.png",
            "/images/fate-s-about-rpv.png"
          ],
      }
    },
    {
      id: "hey-button",
      title: "へぇボタンしみゅれーたー",
      description: "React実践の過程で作成した、フジテレビ番組「トリビアの泉」に出ていた「へぇボタン」を再現した簡易的なお遊びアプリです。",
      tech: "React、HTML、CSS",
      url: "https://hey-button-simulator.vercel.app/",
      githubUrl: "https://github.com/ZAPPAGREAT/-hey--button--simulator",
      detail: "シンプルなカウントアプリ。",
      overview: "「トリビアの泉」で使われていた、「へぇ」という感嘆詞をカウントするへぇボタンを再現したシンプルなWebアプリケーションです。ユーザーがボタンを押すたびにカウントが増加し、最大20へぇまで押せて、リセット機能も付いています。クリップスタジオで本体を簡易的に再現してデザインしました。",
      features: [
        "リアルタイムカウント機能",
        "アニメーション効果",
        "レスポンシブデザイン",
        "サーバーレスアーキテクチャ",
        "軽量・高速動作"
      ],
      technologies: {
        frontend: ["React", "JavaScript", "CSS", "HTML"],
        backend: ["Vercel Functions"],
        tools: ["Git", "Cursor", "ChatGPT", "ClipStudio",]
      },
      duration: "1週間",
      role: "フロントエンド開発",
      teamSize: "個人",
      screenshots: {
        desktop: ["/images/hey-button-scs.png"],
        mobile: ["/images/hey-button-scs-rpv.png"]
      }
    }
  ]
  