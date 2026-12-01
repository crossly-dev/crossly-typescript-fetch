export interface CreateBulkBatchItemBulkRequestPatch {
	priceCents?: number | null;
	quantity?: number;
	costBasisCents?: number | null;
	condition?: string | null;
	status?: CreateBulkBatchItemBulkRequestPatchStatusEnum;
	identifyRoute?: CreateBulkBatchItemBulkRequestPatchIdentifyRouteEnum;
}
export enum CreateBulkBatchItemBulkRequestPatchStatusEnum {
	Skipped = 'skipped',
	Resolved = 'resolved'
}/**
*/
export enum CreateBulkBatchItemBulkRequestPatchIdentifyRouteEnum {
	Magic = 'magic',
	Market = 'market',
	Auto = 'auto'
}
export function CreateBulkBatchItemBulkRequestPatchFromJSON(json: any): CreateBulkBatchItemBulkRequestPatch {
	return CreateBulkBatchItemBulkRequestPatchFromJSONTyped(json, false);
}
export function CreateBulkBatchItemBulkRequestPatchFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBulkBatchItemBulkRequestPatch {
	if (json == null) return json;
	return {
		'priceCents': json['priceCents'] ?? undefined,
		'quantity': json['quantity'] ?? undefined,
		'costBasisCents': json['costBasisCents'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'status': json['status'] ?? undefined,
		'identifyRoute': json['identifyRoute'] ?? undefined,
	};
}
export function CreateBulkBatchItemBulkRequestPatchToJSON(value?: CreateBulkBatchItemBulkRequestPatch | null): any {
	if (value == null) return value;
	return {
		'priceCents': value.priceCents,
		'quantity': value.quantity,
		'costBasisCents': value.costBasisCents,
		'condition': value.condition,
		'status': value.status,
		'identifyRoute': value.identifyRoute,
	};
}
