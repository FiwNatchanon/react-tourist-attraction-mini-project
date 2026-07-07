function SearchBar({ value, onChange }) {
  return (
    <section className="mx-auto mb-10 max-w-container px-4">
      <label
        className="mb-2 block text-[0.95rem] text-[#666666]"
        htmlFor="search-input"
      >
        ค้นหาที่เที่ยว
      </label>
      <input
        id="search-input"
        className="w-full border-0 border-b border-[#cccccc] bg-transparent py-3 text-base text-[#333333] outline-none placeholder:text-center placeholder:text-[#aaaaaa] focus:border-primary"
        type="text"
        placeholder="หาที่เที่ยวแล้วไปกัน ..."
        value={value}
        onChange={onChange}
      />
    </section>
  );
}

export default SearchBar;
