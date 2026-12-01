export interface GetWeb3PortfolioTaxResponse {
	year: number;
	filename: string;
	csv: string;
}
export function GetWeb3PortfolioTaxResponseFromJSON(json: any): GetWeb3PortfolioTaxResponse {
	return GetWeb3PortfolioTaxResponseFromJSONTyped(json, false);
}
export function GetWeb3PortfolioTaxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3PortfolioTaxResponse {
	if (json == null) return json;
	return {
		'year': json['year'],
		'filename': json['filename'],
		'csv': json['csv'],
	};
}
export function GetWeb3PortfolioTaxResponseToJSON(value?: GetWeb3PortfolioTaxResponse | null): any {
	if (value == null) return value;
	return {
		'year': value.year,
		'filename': value.filename,
		'csv': value.csv,
	};
}
