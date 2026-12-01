import { InventoryItemIdReason, InventoryItemIdReasonFromJSON, InventoryItemIdReasonToJSON } from '../common/InventoryItemIdReason.ts';
export interface CreateVaultMarketSupplySendResponse {
	batchId?: any | null;
	created: any | null;
	skipped: Array<InventoryItemIdReason>;
	label?: any | null;
	labelError?: any | null;
	storefrontId?: string | null;
}
export function CreateVaultMarketSupplySendResponseFromJSON(json: any): CreateVaultMarketSupplySendResponse {
	return CreateVaultMarketSupplySendResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketSupplySendResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketSupplySendResponse {
	if (json == null) return json;
	return {
		'batchId': json['batchId'] ?? undefined,
		'created': json['created'],
		'skipped': ((json['skipped'] as Array<any>).map(InventoryItemIdReasonFromJSON)),
		'label': json['label'] ?? undefined,
		'labelError': json['labelError'] ?? undefined,
		'storefrontId': json['storefrontId'] ?? undefined,
	};
}
export function CreateVaultMarketSupplySendResponseToJSON(value?: CreateVaultMarketSupplySendResponse | null): any {
	if (value == null) return value;
	return {
		'batchId': value.batchId,
		'created': value.created,
		'skipped': ((value.skipped as Array<any>).map(InventoryItemIdReasonToJSON)),
		'label': value.label,
		'labelError': value.labelError,
		'storefrontId': value.storefrontId,
	};
}
