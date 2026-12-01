export interface GetVaultMarketSupplyShipmentResponseItems {
	depositId: string;
	inventoryItemId?: string | null;
	vaultItemId: string;
	name?: string | null;
	imageUrl?: string | null;
	declaredValueCents?: number | null;
	status: GetVaultMarketSupplyShipmentResponseItemsStatusEnum;
	received: boolean;
	receivedAt?: string | null;
}
export enum GetVaultMarketSupplyShipmentResponseItemsStatusEnum {
	Listed = 'listed',
	Received = 'received',
	Graded = 'graded',
	Authenticated = 'authenticated',
	InTransit = 'in_transit',
	ShippingOut = 'shipping_out'
}
export function GetVaultMarketSupplyShipmentResponseItemsFromJSON(json: any): GetVaultMarketSupplyShipmentResponseItems {
	return GetVaultMarketSupplyShipmentResponseItemsFromJSONTyped(json, false);
}
export function GetVaultMarketSupplyShipmentResponseItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSupplyShipmentResponseItems {
	if (json == null) return json;
	return {
		'depositId': json['depositId'],
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'vaultItemId': json['vaultItemId'],
		'name': json['name'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'declaredValueCents': json['declaredValueCents'] ?? undefined,
		'status': json['status'],
		'received': json['received'],
		'receivedAt': json['receivedAt'] ?? undefined,
	};
}
export function GetVaultMarketSupplyShipmentResponseItemsToJSON(value?: GetVaultMarketSupplyShipmentResponseItems | null): any {
	if (value == null) return value;
	return {
		'depositId': value.depositId,
		'inventoryItemId': value.inventoryItemId,
		'vaultItemId': value.vaultItemId,
		'name': value.name,
		'imageUrl': value.imageUrl,
		'declaredValueCents': value.declaredValueCents,
		'status': value.status,
		'received': value.received,
		'receivedAt': value.receivedAt,
	};
}
