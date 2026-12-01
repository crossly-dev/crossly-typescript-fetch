import { CreateLoyaltyTierResponseDataPerksItem, CreateLoyaltyTierResponseDataPerksItemFromJSON, CreateLoyaltyTierResponseDataPerksItemToJSON } from './CreateLoyaltyTierResponseDataPerksItem.ts';
export interface CreateLoyaltyTierResponseData {
	id: string;
	name: string;
	description?: string | null;
	color: string;
	badge: string;
	minSpendCents: number;
	minOrders: number;
	minPoints: number;
	perks: Array<CreateLoyaltyTierResponseDataPerksItem>;
	sort: number;
}
export function CreateLoyaltyTierResponseDataFromJSON(json: any): CreateLoyaltyTierResponseData {
	return CreateLoyaltyTierResponseDataFromJSONTyped(json, false);
}
export function CreateLoyaltyTierResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLoyaltyTierResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'description': json['description'] ?? undefined,
		'color': json['color'],
		'badge': json['badge'],
		'minSpendCents': json['minSpendCents'],
		'minOrders': json['minOrders'],
		'minPoints': json['minPoints'],
		'perks': ((json['perks'] as Array<any>).map(CreateLoyaltyTierResponseDataPerksItemFromJSON)),
		'sort': json['sort'],
	};
}
export function CreateLoyaltyTierResponseDataToJSON(value?: CreateLoyaltyTierResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'description': value.description,
		'color': value.color,
		'badge': value.badge,
		'minSpendCents': value.minSpendCents,
		'minOrders': value.minOrders,
		'minPoints': value.minPoints,
		'perks': ((value.perks as Array<any>).map(CreateLoyaltyTierResponseDataPerksItemToJSON)),
		'sort': value.sort,
	};
}
