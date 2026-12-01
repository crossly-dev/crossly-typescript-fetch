export interface CreateSandboxSimulateOrderRequestLines {
	listingId?: string;
	sku?: string;
	quantity?: number;
	unitPrice?: number;
}
export function CreateSandboxSimulateOrderRequestLinesFromJSON(json: any): CreateSandboxSimulateOrderRequestLines {
	return CreateSandboxSimulateOrderRequestLinesFromJSONTyped(json, false);
}
export function CreateSandboxSimulateOrderRequestLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateOrderRequestLines {
	if (json == null) return json;
	return {
		'listingId': json['listingId'] ?? undefined,
		'sku': json['sku'] ?? undefined,
		'quantity': json['quantity'] ?? undefined,
		'unitPrice': json['unitPrice'] ?? undefined,
	};
}
export function CreateSandboxSimulateOrderRequestLinesToJSON(value?: CreateSandboxSimulateOrderRequestLines | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'sku': value.sku,
		'quantity': value.quantity,
		'unitPrice': value.unitPrice,
	};
}
