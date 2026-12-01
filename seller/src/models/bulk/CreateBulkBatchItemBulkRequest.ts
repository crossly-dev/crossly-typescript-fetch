import { CreateBulkBatchItemBulkRequestPatch, CreateBulkBatchItemBulkRequestPatchFromJSON, CreateBulkBatchItemBulkRequestPatchToJSON } from './CreateBulkBatchItemBulkRequestPatch.ts';
export interface CreateBulkBatchItemBulkRequest {
	itemIds: Array<string>;
	patch: CreateBulkBatchItemBulkRequestPatch;
}
export function CreateBulkBatchItemBulkRequestFromJSON(json: any): CreateBulkBatchItemBulkRequest {
	return CreateBulkBatchItemBulkRequestFromJSONTyped(json, false);
}
export function CreateBulkBatchItemBulkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBulkBatchItemBulkRequest {
	if (json == null) return json;
	return {
		'itemIds': json['itemIds'],
		'patch': CreateBulkBatchItemBulkRequestPatchFromJSON(json['patch']),
	};
}
export function CreateBulkBatchItemBulkRequestToJSON(value?: CreateBulkBatchItemBulkRequest | null): any {
	if (value == null) return value;
	return {
		'itemIds': value.itemIds,
		'patch': CreateBulkBatchItemBulkRequestPatchToJSON(value.patch),
	};
}
