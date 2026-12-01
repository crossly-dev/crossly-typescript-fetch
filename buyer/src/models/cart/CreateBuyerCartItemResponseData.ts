export interface CreateBuyerCartItemResponseData {
	id: string;
	quantity: number;
	unitPriceCents: number;
}
export function CreateBuyerCartItemResponseDataFromJSON(json: any): CreateBuyerCartItemResponseData {
	return CreateBuyerCartItemResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerCartItemResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCartItemResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'quantity': json['quantity'],
		'unitPriceCents': json['unitPriceCents'],
	};
}
export function CreateBuyerCartItemResponseDataToJSON(value?: CreateBuyerCartItemResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'quantity': value.quantity,
		'unitPriceCents': value.unitPriceCents,
	};
}
