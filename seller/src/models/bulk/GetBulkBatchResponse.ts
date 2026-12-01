import { CreateBulkBatchItemResponse, CreateBulkBatchItemResponseFromJSON, CreateBulkBatchItemResponseToJSON } from './CreateBulkBatchItemResponse.ts';
import { GetBulkBatchResponseSkus, GetBulkBatchResponseSkusFromJSON, GetBulkBatchResponseSkusToJSON } from './GetBulkBatchResponseSkus.ts';
import { ListBulkBatchesItem, ListBulkBatchesItemFromJSON, ListBulkBatchesItemToJSON } from './ListBulkBatchesItem.ts';
export interface GetBulkBatchResponse {
	batch: ListBulkBatchesItem;
	items: Array<CreateBulkBatchItemResponse>;
	skus: Array<GetBulkBatchResponseSkus>;
}
export function GetBulkBatchResponseFromJSON(json: any): GetBulkBatchResponse {
	return GetBulkBatchResponseFromJSONTyped(json, false);
}
export function GetBulkBatchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBulkBatchResponse {
	if (json == null) return json;
	return {
		'batch': ListBulkBatchesItemFromJSON(json['batch']),
		'items': ((json['items'] as Array<any>).map(CreateBulkBatchItemResponseFromJSON)),
		'skus': ((json['skus'] as Array<any>).map(GetBulkBatchResponseSkusFromJSON)),
	};
}
export function GetBulkBatchResponseToJSON(value?: GetBulkBatchResponse | null): any {
	if (value == null) return value;
	return {
		'batch': ListBulkBatchesItemToJSON(value.batch),
		'items': ((value.items as Array<any>).map(CreateBulkBatchItemResponseToJSON)),
		'skus': ((value.skus as Array<any>).map(GetBulkBatchResponseSkusToJSON)),
	};
}
