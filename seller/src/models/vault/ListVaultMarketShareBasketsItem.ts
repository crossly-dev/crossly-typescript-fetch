export interface ListVaultMarketShareBasketsItem {
	id: string;
	slug: string;
	name: string;
	theme?: string | null;
	description?: string | null;
	imageUrl?: string | null;
	status: ListVaultMarketShareBasketsItemStatusEnum;
	rebalanceEvery: ListVaultMarketShareBasketsItemRebalanceEveryEnum;
	toleranceBps: number;
	liveMembers: number;
	followers: number;
	myPlanId: string;
	lastRebalancedAt?: string | null;
	nextRebalanceAt?: string | null;
}
export enum ListVaultMarketShareBasketsItemStatusEnum {
	Draft = 'draft',
	Live = 'live',
	Retired = 'retired'
}/**
*/
export enum ListVaultMarketShareBasketsItemRebalanceEveryEnum {
	Monthly = 'monthly',
	Quarterly = 'quarterly'
}
export function ListVaultMarketShareBasketsItemFromJSON(json: any): ListVaultMarketShareBasketsItem {
	return ListVaultMarketShareBasketsItemFromJSONTyped(json, false);
}
export function ListVaultMarketShareBasketsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareBasketsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'slug': json['slug'],
		'name': json['name'],
		'theme': json['theme'] ?? undefined,
		'description': json['description'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'status': json['status'],
		'rebalanceEvery': json['rebalanceEvery'],
		'toleranceBps': json['toleranceBps'],
		'liveMembers': json['liveMembers'],
		'followers': json['followers'],
		'myPlanId': json['myPlanId'],
		'lastRebalancedAt': json['lastRebalancedAt'] ?? undefined,
		'nextRebalanceAt': json['nextRebalanceAt'] ?? undefined,
	};
}
export function ListVaultMarketShareBasketsItemToJSON(value?: ListVaultMarketShareBasketsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'slug': value.slug,
		'name': value.name,
		'theme': value.theme,
		'description': value.description,
		'imageUrl': value.imageUrl,
		'status': value.status,
		'rebalanceEvery': value.rebalanceEvery,
		'toleranceBps': value.toleranceBps,
		'liveMembers': value.liveMembers,
		'followers': value.followers,
		'myPlanId': value.myPlanId,
		'lastRebalancedAt': value.lastRebalancedAt,
		'nextRebalanceAt': value.nextRebalanceAt,
	};
}
