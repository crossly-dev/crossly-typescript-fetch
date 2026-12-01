export interface CreateRestockOrderReceiveResponseDataItems {
	inventoryItemId: string;
	title: string;
	received: number;
	available: number;
	unitCostCents?: number | null;
}
export function CreateRestockOrderReceiveResponseDataItemsFromJSON(json: any): CreateRestockOrderReceiveResponseDataItems {
	return CreateRestockOrderReceiveResponseDataItemsFromJSONTyped(json, false);
}
export function CreateRestockOrderReceiveResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockOrderReceiveResponseDataItems {
	if (json == null) return json;
	return {
		'inventoryItemId': json['inventoryItemId'],
		'title': json['title'],
		'received': json['received'],
		'available': json['available'],
		'unitCostCents': json['unitCostCents'] ?? undefined,
	};
}
export function CreateRestockOrderReceiveResponseDataItemsToJSON(value?: CreateRestockOrderReceiveResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'inventoryItemId': value.inventoryItemId,
		'title': value.title,
		'received': value.received,
		'available': value.available,
		'unitCostCents': value.unitCostCents,
	};
}
