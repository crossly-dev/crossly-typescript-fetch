import { CreateInventoryStockCountApplyResponseDataSummary, CreateInventoryStockCountApplyResponseDataSummaryFromJSON, CreateInventoryStockCountApplyResponseDataSummaryToJSON } from './CreateInventoryStockCountApplyResponseDataSummary.ts';
import { ListInventoryStockCountsItem, ListInventoryStockCountsItemFromJSON, ListInventoryStockCountsItemToJSON } from './ListInventoryStockCountsItem.ts';
export interface CreateInventoryStockCountApplyResponseData {
	count: ListInventoryStockCountsItem;
	summary: CreateInventoryStockCountApplyResponseDataSummary;
	/** The bulk job the marketplace cascade reports to; null when nothing moved or sync was off. */
	bulkJobId?: string | null;
}
export function CreateInventoryStockCountApplyResponseDataFromJSON(json: any): CreateInventoryStockCountApplyResponseData {
	return CreateInventoryStockCountApplyResponseDataFromJSONTyped(json, false);
}
export function CreateInventoryStockCountApplyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryStockCountApplyResponseData {
	if (json == null) return json;
	return {
		'count': ListInventoryStockCountsItemFromJSON(json['count']),
		'summary': CreateInventoryStockCountApplyResponseDataSummaryFromJSON(json['summary']),
		'bulkJobId': json['bulkJobId'] ?? undefined,
	};
}
export function CreateInventoryStockCountApplyResponseDataToJSON(value?: CreateInventoryStockCountApplyResponseData | null): any {
	if (value == null) return value;
	return {
		'count': ListInventoryStockCountsItemToJSON(value.count),
		'summary': CreateInventoryStockCountApplyResponseDataSummaryToJSON(value.summary),
		'bulkJobId': value.bulkJobId,
	};
}
