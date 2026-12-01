export interface UpdateWorldExperienceProductRequest {
	kind?: UpdateWorldExperienceProductRequestKindEnum;
	name?: string;
	description?: string;
	iconUrl?: string | null;
	priceCents?: number;
	regionalPrices?: { [key: string]: any; };
	placeId?: string;
	paidRandom?: boolean;
	hourlyLimit?: number;
	active?: boolean;
	tradeable?: boolean;
	dropTableId?: string;
}
export enum UpdateWorldExperienceProductRequestKindEnum {
	Product = 'product',
	Pass = 'pass',
	Subscription = 'subscription',
	PrivateServer = 'private_server',
	PaidAccess = 'paid_access'
}
export function UpdateWorldExperienceProductRequestFromJSON(json: any): UpdateWorldExperienceProductRequest {
	return UpdateWorldExperienceProductRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperienceProductRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceProductRequest {
	if (json == null) return json;
	return {
		'kind': json['kind'] ?? undefined,
		'name': json['name'] ?? undefined,
		'description': json['description'] ?? undefined,
		'iconUrl': json['iconUrl'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'regionalPrices': json['regionalPrices'] ?? undefined,
		'placeId': json['placeId'] ?? undefined,
		'paidRandom': json['paidRandom'] ?? undefined,
		'hourlyLimit': json['hourlyLimit'] ?? undefined,
		'active': json['active'] ?? undefined,
		'tradeable': json['tradeable'] ?? undefined,
		'dropTableId': json['dropTableId'] ?? undefined,
	};
}
export function UpdateWorldExperienceProductRequestToJSON(value?: UpdateWorldExperienceProductRequest | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'name': value.name,
		'description': value.description,
		'iconUrl': value.iconUrl,
		'priceCents': value.priceCents,
		'regionalPrices': value.regionalPrices,
		'placeId': value.placeId,
		'paidRandom': value.paidRandom,
		'hourlyLimit': value.hourlyLimit,
		'active': value.active,
		'tradeable': value.tradeable,
		'dropTableId': value.dropTableId,
	};
}
