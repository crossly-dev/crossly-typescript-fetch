export interface CreateInventoryAdjustResponseDataQuantity {
	available: number;
	reserved: number;
	sold: number;
	total: number;
}
export function CreateInventoryAdjustResponseDataQuantityFromJSON(json: any): CreateInventoryAdjustResponseDataQuantity {
	return CreateInventoryAdjustResponseDataQuantityFromJSONTyped(json, false);
}
export function CreateInventoryAdjustResponseDataQuantityFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryAdjustResponseDataQuantity {
	if (json == null) return json;
	return {
		'available': json['available'],
		'reserved': json['reserved'],
		'sold': json['sold'],
		'total': json['total'],
	};
}
export function CreateInventoryAdjustResponseDataQuantityToJSON(value?: CreateInventoryAdjustResponseDataQuantity | null): any {
	if (value == null) return value;
	return {
		'available': value.available,
		'reserved': value.reserved,
		'sold': value.sold,
		'total': value.total,
	};
}
