export interface GetBulkBatchResponseSkus {
	id: string;
	name: string;
	brand?: string | null;
	imageUrl?: string | null;
}
export function GetBulkBatchResponseSkusFromJSON(json: any): GetBulkBatchResponseSkus {
	return GetBulkBatchResponseSkusFromJSONTyped(json, false);
}
export function GetBulkBatchResponseSkusFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBulkBatchResponseSkus {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'brand': json['brand'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
	};
}
export function GetBulkBatchResponseSkusToJSON(value?: GetBulkBatchResponseSkus | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'brand': value.brand,
		'imageUrl': value.imageUrl,
	};
}
