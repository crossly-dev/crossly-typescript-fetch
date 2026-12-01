export interface GetTaxScheduleCResponseCounts {
	sales: number;
	refunds: number;
	mileageEntries: number;
}
export function GetTaxScheduleCResponseCountsFromJSON(json: any): GetTaxScheduleCResponseCounts {
	return GetTaxScheduleCResponseCountsFromJSONTyped(json, false);
}
export function GetTaxScheduleCResponseCountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTaxScheduleCResponseCounts {
	if (json == null) return json;
	return {
		'sales': json['sales'],
		'refunds': json['refunds'],
		'mileageEntries': json['mileageEntries'],
	};
}
export function GetTaxScheduleCResponseCountsToJSON(value?: GetTaxScheduleCResponseCounts | null): any {
	if (value == null) return value;
	return {
		'sales': value.sales,
		'refunds': value.refunds,
		'mileageEntries': value.mileageEntries,
	};
}
