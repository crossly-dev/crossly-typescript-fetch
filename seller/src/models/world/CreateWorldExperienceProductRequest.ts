export interface CreateWorldExperienceProductRequest {
	kind: CreateWorldExperienceProductRequestKindEnum;
	name: string;
	priceCents: number;
	description?: string;
	iconUrl?: string | null;
	regionalPrices?: { [key: string]: any; };
	placeId?: string;
	paidRandom?: boolean;
	dropTableId?: string;
	hourlyLimit?: number;
	active?: boolean;
	tradeable?: boolean;
}
export enum CreateWorldExperienceProductRequestKindEnum {
	Product = 'product',
	Pass = 'pass',
	Subscription = 'subscription',
	PrivateServer = 'private_server',
	PaidAccess = 'paid_access'
}
export function CreateWorldExperienceProductRequestFromJSON(json: any): CreateWorldExperienceProductRequest {
	return CreateWorldExperienceProductRequestFromJSONTyped(json, false);
}
export function CreateWorldExperienceProductRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceProductRequest {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'name': json['name'],
		'priceCents': json['priceCents'],
		'description': json['description'] ?? undefined,
		'iconUrl': json['iconUrl'] ?? undefined,
		'regionalPrices': json['regionalPrices'] ?? undefined,
		'placeId': json['placeId'] ?? undefined,
		'paidRandom': json['paidRandom'] ?? undefined,
		'dropTableId': json['dropTableId'] ?? undefined,
		'hourlyLimit': json['hourlyLimit'] ?? undefined,
		'active': json['active'] ?? undefined,
		'tradeable': json['tradeable'] ?? undefined,
	};
}
export function CreateWorldExperienceProductRequestToJSON(value?: CreateWorldExperienceProductRequest | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'name': value.name,
		'priceCents': value.priceCents,
		'description': value.description,
		'iconUrl': value.iconUrl,
		'regionalPrices': value.regionalPrices,
		'placeId': value.placeId,
		'paidRandom': value.paidRandom,
		'dropTableId': value.dropTableId,
		'hourlyLimit': value.hourlyLimit,
		'active': value.active,
		'tradeable': value.tradeable,
	};
}
