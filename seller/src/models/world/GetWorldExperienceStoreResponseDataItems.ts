export interface GetWorldExperienceStoreResponseDataItems {
	id: string;
	kind: string;
	name: string;
	description: string;
	iconUrl?: string | null;
	priceCents: number;
	currency: string;
	recurring: boolean;
	paidRandom: boolean;
	tradeable: boolean;
	odds?: Array<{ [key: string]: any; }> | null;
	dropTableHash?: string | null;
	owned: boolean;
}
export function GetWorldExperienceStoreResponseDataItemsFromJSON(json: any): GetWorldExperienceStoreResponseDataItems {
	return GetWorldExperienceStoreResponseDataItemsFromJSONTyped(json, false);
}
export function GetWorldExperienceStoreResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceStoreResponseDataItems {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'name': json['name'],
		'description': json['description'],
		'iconUrl': json['iconUrl'] ?? undefined,
		'priceCents': json['priceCents'],
		'currency': json['currency'],
		'recurring': json['recurring'],
		'paidRandom': json['paidRandom'],
		'tradeable': json['tradeable'],
		'odds': json['odds'] ?? undefined,
		'dropTableHash': json['dropTableHash'] ?? undefined,
		'owned': json['owned'],
	};
}
export function GetWorldExperienceStoreResponseDataItemsToJSON(value?: GetWorldExperienceStoreResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'name': value.name,
		'description': value.description,
		'iconUrl': value.iconUrl,
		'priceCents': value.priceCents,
		'currency': value.currency,
		'recurring': value.recurring,
		'paidRandom': value.paidRandom,
		'tradeable': value.tradeable,
		'odds': value.odds,
		'dropTableHash': value.dropTableHash,
		'owned': value.owned,
	};
}
