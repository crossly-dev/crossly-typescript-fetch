/** One marketplace's own price. */
export interface CreateListingBulkUpdatePreviewRequestUpdatesPlatformPrice {
	platform: string;
	op: CreateListingBulkUpdatePreviewRequestUpdatesPlatformPriceOpEnum;
	value?: number;
	rounding?: CreateListingBulkUpdatePreviewRequestUpdatesPlatformPriceRoundingEnum;
}
export enum CreateListingBulkUpdatePreviewRequestUpdatesPlatformPriceOpEnum {
	Amount = 'amount',
	Set = 'set',
	Percent = 'percent',
	FromRule = 'from_rule'
}/**
*/
export enum CreateListingBulkUpdatePreviewRequestUpdatesPlatformPriceRoundingEnum {
	None = 'none',
	Up = 'up',
	Down = 'down'
}
export function CreateListingBulkUpdatePreviewRequestUpdatesPlatformPriceFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesPlatformPrice {
	return CreateListingBulkUpdatePreviewRequestUpdatesPlatformPriceFromJSONTyped(json, false);
}
export function CreateListingBulkUpdatePreviewRequestUpdatesPlatformPriceFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesPlatformPrice {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'op': json['op'],
		'value': json['value'] ?? undefined,
		'rounding': json['rounding'] ?? undefined,
	};
}
export function CreateListingBulkUpdatePreviewRequestUpdatesPlatformPriceToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesPlatformPrice | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'op': value.op,
		'value': value.value,
		'rounding': value.rounding,
	};
}
