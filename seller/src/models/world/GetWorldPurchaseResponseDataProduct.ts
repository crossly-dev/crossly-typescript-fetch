export interface GetWorldPurchaseResponseDataProduct {
	id: string;
	kind: string;
	name: string;
	description: string;
	iconUrl?: string | null;
	paidRandom: boolean;
	recurring: boolean;
}
export function GetWorldPurchaseResponseDataProductFromJSON(json: any): GetWorldPurchaseResponseDataProduct {
	return GetWorldPurchaseResponseDataProductFromJSONTyped(json, false);
}
export function GetWorldPurchaseResponseDataProductFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPurchaseResponseDataProduct {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'name': json['name'],
		'description': json['description'],
		'iconUrl': json['iconUrl'] ?? undefined,
		'paidRandom': json['paidRandom'],
		'recurring': json['recurring'],
	};
}
export function GetWorldPurchaseResponseDataProductToJSON(value?: GetWorldPurchaseResponseDataProduct | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'name': value.name,
		'description': value.description,
		'iconUrl': value.iconUrl,
		'paidRandom': value.paidRandom,
		'recurring': value.recurring,
	};
}
