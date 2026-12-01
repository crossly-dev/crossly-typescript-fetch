export interface GetVaultMarketCompareResponseSeries {
	values: Array<number>;
	changeBps?: number | null;
	id: string;
	kind: GetVaultMarketCompareResponseSeriesKindEnum;
	name?: string | null;
	label?: string | null;
	imageUrl?: string | null;
	last?: number | null;
}
export enum GetVaultMarketCompareResponseSeriesKindEnum {
	Key = 'key',
	Index = 'index'
}
export function GetVaultMarketCompareResponseSeriesFromJSON(json: any): GetVaultMarketCompareResponseSeries {
	return GetVaultMarketCompareResponseSeriesFromJSONTyped(json, false);
}
export function GetVaultMarketCompareResponseSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCompareResponseSeries {
	if (json == null) return json;
	return {
		'values': json['values'],
		'changeBps': json['changeBps'] ?? undefined,
		'id': json['id'],
		'kind': json['kind'],
		'name': json['name'] ?? undefined,
		'label': json['label'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'last': json['last'] ?? undefined,
	};
}
export function GetVaultMarketCompareResponseSeriesToJSON(value?: GetVaultMarketCompareResponseSeries | null): any {
	if (value == null) return value;
	return {
		'values': value.values,
		'changeBps': value.changeBps,
		'id': value.id,
		'kind': value.kind,
		'name': value.name,
		'label': value.label,
		'imageUrl': value.imageUrl,
		'last': value.last,
	};
}
