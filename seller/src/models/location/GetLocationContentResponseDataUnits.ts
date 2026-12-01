export interface GetLocationContentResponseDataUnits {
	id: string;
	inventoryItemId: string;
	title?: string | null;
	sku?: string | null;
	status: string;
}
export function GetLocationContentResponseDataUnitsFromJSON(json: any): GetLocationContentResponseDataUnits {
	return GetLocationContentResponseDataUnitsFromJSONTyped(json, false);
}
export function GetLocationContentResponseDataUnitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLocationContentResponseDataUnits {
	if (json == null) return json;
	return {
		'id': json['id'],
		'inventoryItemId': json['inventoryItemId'],
		'title': json['title'] ?? undefined,
		'sku': json['sku'] ?? undefined,
		'status': json['status'],
	};
}
export function GetLocationContentResponseDataUnitsToJSON(value?: GetLocationContentResponseDataUnits | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'inventoryItemId': value.inventoryItemId,
		'title': value.title,
		'sku': value.sku,
		'status': value.status,
	};
}
