interface Props {
	data: any;
	config: any;
}
const RatioTemp = ({ data, config }: Props) => {
	return (
		<div className="big-white shadow rounded-lg ml-4 mt-4 mb-4 p-4 sm:p-6 w-full">
			<ul className="divide-y divide-gray-200">
				{config.map((row: any, index: number) => (
					<li className="py-3 sm:py-4" key={index}>
						<div className="flex items-center space-x-4 ">
							<div className="flex-1 min-w-0">
								<p className="text-sm font-medium text-gray-900 truncate">
									{row.label}
								</p>
								<p className="text-sm text-gray-500 truncate">
									{row.subTitle && row.subTitle}
								</p>
							</div>
							<div className="inline-flex items-center font-semibold text-gray-900 text-base">
								{data && row.render(data)}
							</div>
						</div>
					</li>
				))}
			</ul>
		</div>
	);
};

export default RatioTemp;
