interface Props {
	config: any;
	data: any;
}

const TableTemp = ({ config, data }: Props) => {
	return (
		<div className="bg-white shadow rounded-lg p-4 sm:p-6 xl:p-8">
			<table className="w-full divide-y divide-gray-300 m-5 ">
				<thead className="bg-gray-50">
					<tr>
						{config.map((c: any) => (
							<th
								className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
								key={c.label}
							>
								{c.label}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{data.map((company: any, index: number) => (
						<tr key={index}>
							{config.map((row: any, index: number) => (
								<td key={index} className="p-3 text-left">
									{row.render(company)}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
};

export default TableTemp;
