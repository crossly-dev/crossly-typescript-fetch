export interface ListWorldExperienceProductsItem {
	id: string;
	experienceId: string;
	kind: ListWorldExperienceProductsItemKindEnum;
	name: string;
	description: string;
	iconUrl?: string | null;
	priceCents: number;
	regionalPrices: { [key: string]: any; };
	placeId?: string | null;
	active: boolean;
	paidRandom: boolean;
	tradeable: boolean;
	dropTableId?: string | null;
	hourlyLimit: number;
	createdAt: string;
	updatedAt: string;
	archivedAt?: string | null;
}
export enum ListWorldExperienceProductsItemKindEnum {
	Product = 'product',
	Pass = 'pass',
	Subscription = 'subscription',
	PrivateServer = 'private_server',
	PaidAccess = 'paid_access'
}
export function ListWorldExperienceProductsItemFromJSON(json: any): ListWorldExperienceProductsItem {
	return ListWorldExperienceProductsItemFromJSONTyped(json, false);
}
export function ListWorldExperienceProductsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceProductsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'experienceId': json['experienceId'],
		'kind': json['kind'],
		'name': json['name'],
		'description': json['description'],
		'iconUrl': json['iconUrl'] ?? undefined,
		'priceCents': json['priceCents'],
		'regionalPrices': json['regionalPrices'],
		'placeId': json['placeId'] ?? undefined,
		'active': json['active'],
		'paidRandom': json['paidRandom'],
		'tradeable': json['tradeable'],
		'dropTableId': json['dropTableId'] ?? undefined,
		'hourlyLimit': json['hourlyLimit'],
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
		'archivedAt': json['archivedAt'] ?? undefined,
	};
}
export function ListWorldExperienceProductsItemToJSON(value?: ListWorldExperienceProductsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'experienceId': value.experienceId,
		'kind': value.kind,
		'name': value.name,
		'description': value.description,
		'iconUrl': value.iconUrl,
		'priceCents': value.priceCents,
		'regionalPrices': value.regionalPrices,
		'placeId': value.placeId,
		'active': value.active,
		'paidRandom': value.paidRandom,
		'tradeable': value.tradeable,
		'dropTableId': value.dropTableId,
		'hourlyLimit': value.hourlyLimit,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
		'archivedAt': value.archivedAt,
	};
}
