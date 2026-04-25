import { useState, useMemo } from 'react'
import { Search, Filter, X } from 'lucide-react'
import EventCard from '../components/EventCard'
import { eventService } from '../data'
import type { Event } from '../types'

const categories = ['全部', '科技', '商业', '健康', '艺术']

const Home: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('全部')

  const events = eventService.getAllEvents()

  const filteredEvents = useMemo(() => {
    let result: Event[] = events

    if (searchTerm.trim()) {
      result = eventService.searchEvents(searchTerm)
    }

    if (selectedCategory !== '全部') {
      result = eventService.filterEventsByCategory(selectedCategory)
    }

    return result
  }, [events, searchTerm, selectedCategory])

  const clearFilters = () => {
    setSearchTerm('')
    setSelectedCategory('全部')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          探索精彩活动
        </h1>
        <p className="text-gray-600">
          发现并参与您感兴趣的各类活动，开启精彩体验
        </p>
      </div>

      <div className="card p-4 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <div className="w-full lg:w-80 xl:w-96 flex-shrink-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="搜索活动名称、描述或分类..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10 w-full"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Filter className="w-5 h-5 text-gray-400 flex-shrink-0" />
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            
            {(searchTerm || selectedCategory !== '全部') && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 whitespace-nowrap"
              >
                <X className="w-4 h-4" />
                清除筛选
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-gray-600">
          共找到 <span className="font-semibold text-gray-900">{filteredEvents.length}</span> 个活动
        </p>
      </div>

      {filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            未找到相关活动
          </h3>
          <p className="text-gray-500 mb-4">
            请尝试调整搜索条件或筛选分类
          </p>
          <button onClick={clearFilters} className="btn-primary">
            清除所有筛选
          </button>
        </div>
      )}
    </div>
  )
}

export default Home
