export interface UpdateChannelInventoryRequest {
	quantityCap?: number | null;
	quantityBuffer?: number;
	syncQuantity?: boolean;
	outOfStockAction?: UpdateChannelInventoryRequestOutOfStockActionEnum;
	excludedListingIds?: Array<string>;
	excludedCategories?: Array<string>;
	excludedSetIds?: Array<string>;
	/** "Republish automatically when stock returns" for this account. */
	autoRepublish?: boolean;
	/** "Push stock changes" for a manual stock edit on this account; null = follow the store default. */
	stockPush?: UpdateChannelInventoryRequestStockPushEnum;
}
export enum UpdateChannelInventoryRequestOutOfStockActionEnum {
	delete = 'delete',
	endOption = 'end',
	zero = 'zero'
}/**
*/
export enum UpdateChannelInventoryRequestStockPushEnum {
	Always = 'always',
	Never = 'never',
	Ask = 'ask'
}
export function UpdateChannelInventoryRequestFromJSON(json: any): UpdateChannelInventoryRequest {
	return UpdateChannelInventoryRequestFromJSONTyped(json, false);
}
export function UpdateChannelInventoryRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateChannelInventoryRequest {
	if (json == null) return json;
	return {
		'quantityCap': json['quantityCap'] ?? undefined,
		'quantityBuffer': json['quantityBuffer'] ?? undefined,
		'syncQuantity': json['syncQuantity'] ?? undefined,
		'outOfStockAction': json['outOfStockAction'] ?? undefined,
		'excludedListingIds': json['excludedListingIds'] ?? undefined,
		'excludedCategories': json['excludedCategories'] ?? undefined,
		'excludedSetIds': json['excludedSetIds'] ?? undefined,
		'autoRepublish': json['autoRepublish'] ?? undefined,
		'stockPush': json['stockPush'] ?? undefined,
	};
}
export function UpdateChannelInventoryRequestToJSON(value?: UpdateChannelInventoryRequest | null): any {
	if (value == null) return value;
	return {
		'quantityCap': value.quantityCap,
		'quantityBuffer': value.quantityBuffer,
		'syncQuantity': value.syncQuantity,
		'outOfStockAction': value.outOfStockAction,
		'excludedListingIds': value.excludedListingIds,
		'excludedCategories': value.excludedCategories,
		'excludedSetIds': value.excludedSetIds,
		'autoRepublish': value.autoRepublish,
		'stockPush': value.stockPush,
	};
}
