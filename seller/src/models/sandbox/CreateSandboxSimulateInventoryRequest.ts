export interface CreateSandboxSimulateInventoryRequest {
	mode: CreateSandboxSimulateInventoryRequestModeEnum;
	value: number;
	inventoryItemId?: string;
	sku?: string;
}
export enum CreateSandboxSimulateInventoryRequestModeEnum {
	Set = 'set',
	Increase = 'increase',
	Decrease = 'decrease'
}
export function CreateSandboxSimulateInventoryRequestFromJSON(json: any): CreateSandboxSimulateInventoryRequest {
	return CreateSandboxSimulateInventoryRequestFromJSONTyped(json, false);
}
export function CreateSandboxSimulateInventoryRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateInventoryRequest {
	if (json == null) return json;
	return {
		'mode': json['mode'],
		'value': json['value'],
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'sku': json['sku'] ?? undefined,
	};
}
export function CreateSandboxSimulateInventoryRequestToJSON(value?: CreateSandboxSimulateInventoryRequest | null): any {
	if (value == null) return value;
	return {
		'mode': value.mode,
		'value': value.value,
		'inventoryItemId': value.inventoryItemId,
		'sku': value.sku,
	};
}
