interface Props {
	handleSearch: (e: React.ChangeEvent<HTMLInputElement>) => void;
	onSearch: (e: React.SyntheticEvent) => void;
	search: string | undefined;
}

const Search = ({ handleSearch, onSearch, search }: Props) => {
	return (
		<section className="relative bg-gray-100">
			<div className="max-w-4xl mx-auto p-6 space-y-6">
				<form
					onSubmit={onSearch}
					className="form relative h-full items-center flex flex-col w-full p-10 space-y-4 bg-darkBlue rounded-lg md:flex-row md:space-y-0 md:space-x-3"
				>
					<label htmlFor="search" className="text-center">
						Search by symbol:
					</label>
					<input
						id="search"
						type="text"
						value={search}
						onChange={handleSearch}
						placeholder="e.g. TSLA"
						className="flex-1 p-3 border-2 rounded-lg placeholder-lightgrey focus:outline-none"
					/>
				</form>
			</div>
		</section>
	);
};

export default Search;
