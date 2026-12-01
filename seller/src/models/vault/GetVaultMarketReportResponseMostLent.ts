export interface GetVaultMarketReportResponseMostLent {
	bookKey: string;
	loans: number;
	name?: string | null;
	label?: string | null;
	imageUrl?: string | null;
}
export function GetVaultMarketReportResponseMostLentFromJSON(json: any): GetVaultMarketReportResponseMostLent {
	return GetVaultMarketReportResponseMostLentFromJSONTyped(json, false);
}
export function GetVaultMarketReportResponseMostLentFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketReportResponseMostLent {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'loans': json['loans'],
		'name': json['name'] ?? undefined,
		'label': json['label'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
	};
}
export function GetVaultMarketReportResponseMostLentToJSON(value?: GetVaultMarketReportResponseMostLent | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'loans': value.loans,
		'name': value.name,
		'label': value.label,
		'imageUrl': value.imageUrl,
	};
}
