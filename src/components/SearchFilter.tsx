type SearchFilterProps = {
    searchTerm: string
    setSearchTerm: (value: string) => void
    selectedTag: string
    setSelectedTag: (value: string) => void
    allTags: string[]
}

function SearchFilter(
    { searchTerm,
        setSearchTerm,
        selectedTag,
        setSelectedTag,
        allTags }: SearchFilterProps
) {
    return (
        <div>
            <input
                type="text"
                placeholder="🔎Search nots by title or content ...."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <select
                value={selectedTag}
                onChange={(e) => setSelectedTag(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
            >
                <option value = "">All Tag</option>
                {allTags.map((tag, index) => (
                    <option key={index} value={tag}>
                        #{tag}
                    </option>
                )
            )}
            </select>

        </div>
    )
}

export default SearchFilter