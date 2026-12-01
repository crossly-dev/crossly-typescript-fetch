export interface GetWholesaleReserveResponseData {
	inventoryItemId: string;
	title?: string | null;
	quantityAvailable: number;
	wholesaleReserve: number;
	/** What retail channels advertise once the reserve is held back. */
	retailAvailable: number;
}
export function GetWholesaleReserveResponseDataFromJSON(json: any): GetWholesaleReserveResponseData {
	return GetWholesaleReserveResponseDataFromJSONTyped(json, false);
}
export function GetWholesaleReserveResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleReserveResponseData {
	if (json == null) return json;
	return {
		'inventoryItemId': json['inventoryItemId'],
		'title': json['title'] ?? undefined,
		'quantityAvailable': json['quantityAvailable'],
		'wholesaleReserve': json['wholesaleReserve'],
		'retailAvailable': json['retailAvailable'],
	};
}
export function GetWholesaleReserveResponseDataToJSON(value?: GetWholesaleReserveResponseData | null): any {
	if (value == null) return value;
	return {
		'inventoryItemId': value.inventoryItemId,
		'title': value.title,
		'quantityAvailable': value.quantityAvailable,
		'wholesaleReserve': value.wholesaleReserve,
		'retailAvailable': value.retailAvailable,
	};
}
