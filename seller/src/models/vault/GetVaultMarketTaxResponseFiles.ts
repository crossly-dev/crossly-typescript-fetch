export interface GetVaultMarketTaxResponseFiles {
	csv: string;
	pdf: string;
}
export function GetVaultMarketTaxResponseFilesFromJSON(json: any): GetVaultMarketTaxResponseFiles {
	return GetVaultMarketTaxResponseFilesFromJSONTyped(json, false);
}
export function GetVaultMarketTaxResponseFilesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxResponseFiles {
	if (json == null) return json;
	return {
		'csv': json['csv'],
		'pdf': json['pdf'],
	};
}
export function GetVaultMarketTaxResponseFilesToJSON(value?: GetVaultMarketTaxResponseFiles | null): any {
	if (value == null) return value;
	return {
		'csv': value.csv,
		'pdf': value.pdf,
	};
}
