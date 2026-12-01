export interface GetVaultMarketProfileByHandleResponseOneOfHoldings {
	bookKey: string;
	name?: string | null;
	label?: string | null;
	imageUrl?: string | null;
	weightBps?: number | null;
	quality: GetVaultMarketProfileByHandleResponseOneOfHoldingsQualityEnum;
}
export enum GetVaultMarketProfileByHandleResponseOneOfHoldingsQualityEnum {
	None = 'none',
	C = 'C',
	A = 'A',
	B = 'B'
}
export function GetVaultMarketProfileByHandleResponseOneOfHoldingsFromJSON(json: any): GetVaultMarketProfileByHandleResponseOneOfHoldings {
	return GetVaultMarketProfileByHandleResponseOneOfHoldingsFromJSONTyped(json, false);
}
export function GetVaultMarketProfileByHandleResponseOneOfHoldingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProfileByHandleResponseOneOfHoldings {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'name': json['name'] ?? undefined,
		'label': json['label'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'weightBps': json['weightBps'] ?? undefined,
		'quality': json['quality'],
	};
}
export function GetVaultMarketProfileByHandleResponseOneOfHoldingsToJSON(value?: GetVaultMarketProfileByHandleResponseOneOfHoldings | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'name': value.name,
		'label': value.label,
		'imageUrl': value.imageUrl,
		'weightBps': value.weightBps,
		'quality': value.quality,
	};
}
