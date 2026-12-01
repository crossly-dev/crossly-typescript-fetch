export interface GetAnalyticCompareResponseDataDifferences {
	field: GetAnalyticCompareResponseDataDifferencesFieldEnum;
	values: Array<any>;
}
export enum GetAnalyticCompareResponseDataDifferencesFieldEnum {
	Description = 'description',
	Category = 'category',
	Shipping = 'shipping',
	Condition = 'condition',
	Title = 'title',
	Price = 'price',
	Photos = 'photos',
	Channels = 'channels'
}
export function GetAnalyticCompareResponseDataDifferencesFromJSON(json: any): GetAnalyticCompareResponseDataDifferences {
	return GetAnalyticCompareResponseDataDifferencesFromJSONTyped(json, false);
}
export function GetAnalyticCompareResponseDataDifferencesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticCompareResponseDataDifferences {
	if (json == null) return json;
	return {
		'field': json['field'],
		'values': json['values'],
	};
}
export function GetAnalyticCompareResponseDataDifferencesToJSON(value?: GetAnalyticCompareResponseDataDifferences | null): any {
	if (value == null) return value;
	return {
		'field': value.field,
		'values': value.values,
	};
}
