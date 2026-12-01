export interface GetBuyerEventResponseDataHostStore {
	id: string;
	name: string;
	slug: string;
	logoUrl?: string | null;
}
export function GetBuyerEventResponseDataHostStoreFromJSON(json: any): GetBuyerEventResponseDataHostStore {
	return GetBuyerEventResponseDataHostStoreFromJSONTyped(json, false);
}
export function GetBuyerEventResponseDataHostStoreFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerEventResponseDataHostStore {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'slug': json['slug'],
		'logoUrl': json['logoUrl'] ?? undefined,
	};
}
export function GetBuyerEventResponseDataHostStoreToJSON(value?: GetBuyerEventResponseDataHostStore | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'slug': value.slug,
		'logoUrl': value.logoUrl,
	};
}
