import React from 'react'
import { article1,article2 } from '../assets'

const articles = [
  {
    id: 1,
    tag: 'CORONAVIRUS',
    title: '12 Coronavirus Myths and Facts That You Should Be Aware Of',
    author: 'Dr. Diana Borgio',
    image: article1,
  },
  {
    id: 2,
    tag: 'VITAMINS AND SUPPLEMENTS',
    title: 'Eating Right to Build Immunity Against Cold and Viral Infections',
    author: 'Dr. Diana Borgio',
    image: article2,
  },
]

function ArticleCard({ item }) {
  return (
    <article className="flex-1 bg-white">
      <div className="rounded-md overflow-hidden shadow-sm">
        <img src={item.image} alt={item.title} className="w-full h-40 sm:h-45 object-cover" />
      </div>
      <div className="mt-3 sm:mt-4">
        <div className="text-xs text-cyan-600 font-semibold tracking-wide">{item.tag}</div>
        <h3 className="mt-2 text-base sm:text-lg font-semibold text-gray-800">{item.title}</h3>
        <div className="mt-2 text-xs sm:text-sm text-gray-600">{item.author}</div>
      </div>
    </article>
  )
}

export default function Articles() {
  return (
    <section className="bg-white py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 border-b border-t border-neutral-300">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-start py-6 sm:py-10">
          <div className="lg:col-span-1">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-800">Read top articles from health experts</h2>
            <p className="text-gray-500 mt-3 text-sm sm:text-base">Health articles that keep you informed about good health practices and achieve your goals.</p>
            <div className="mt-4 sm:mt-6">
              <button className="w-full sm:w-auto px-6 py-3 bg-cyan-400 text-white rounded shadow text-sm sm:text-base">See all articles</button>
            </div>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {articles.map((a) => (
              <ArticleCard key={a.id} item={a} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
