export interface CreateInventoryStockCountApplyResponseDataSummary {
	itemsAdjusted: number;
	unitsAdded: number;
	unitsRemoved: number;
	unitsMarkedLost: number;
	onlyCounted: boolean;
}
export function CreateInventoryStockCountApplyResponseDataSummaryFromJSON(json: any): CreateInventoryStockCountApplyResponseDataSummary {
	return CreateInventoryStockCountApplyResponseDataSummaryFromJSONTyped(json, false);
}
export function CreateInventoryStockCountApplyResponseDataSummaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryStockCountApplyResponseDataSummary {
	if (json == null) return json;
	return {
		'itemsAdjusted': json['itemsAdjusted'],
		'unitsAdded': json['unitsAdded'],
		'unitsRemoved': json['unitsRemoved'],
		'unitsMarkedLost': json['unitsMarkedLost'],
		'onlyCounted': json['onlyCounted'],
	};
}
export function CreateInventoryStockCountApplyResponseDataSummaryToJSON(value?: CreateInventoryStockCountApplyResponseDataSummary | null): any {
	if (value == null) return value;
	return {
		'itemsAdjusted': value.itemsAdjusted,
		'unitsAdded': value.unitsAdded,
		'unitsRemoved': value.unitsRemoved,
		'unitsMarkedLost': value.unitsMarkedLost,
		'onlyCounted': value.onlyCounted,
	};
}
