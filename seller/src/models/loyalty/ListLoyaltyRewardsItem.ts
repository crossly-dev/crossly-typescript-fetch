import { ListLoyaltyRewardsItemPerk, ListLoyaltyRewardsItemPerkFromJSON, ListLoyaltyRewardsItemPerkToJSON } from './ListLoyaltyRewardsItemPerk.ts';
export interface ListLoyaltyRewardsItem {
	redeemed: number;
	/** Stock left (null = unlimited). */
	left?: number | null;
	id: string;
	perk: ListLoyaltyRewardsItemPerk;
	pointsCost: number;
	/** How many times one member may redeem it (null = no limit). */
	perMemberLimit?: number | null;
	/** How many are left across every member (null = unlimited). */
	stock?: number | null;
	active: boolean;
}
export function ListLoyaltyRewardsItemFromJSON(json: any): ListLoyaltyRewardsItem {
	return ListLoyaltyRewardsItemFromJSONTyped(json, false);
}
export function ListLoyaltyRewardsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLoyaltyRewardsItem {
	if (json == null) return json;
	return {
		'redeemed': json['redeemed'],
		'left': json['left'] ?? undefined,
		'id': json['id'],
		'perk': ListLoyaltyRewardsItemPerkFromJSON(json['perk']),
		'pointsCost': json['pointsCost'],
		'perMemberLimit': json['perMemberLimit'] ?? undefined,
		'stock': json['stock'] ?? undefined,
		'active': json['active'],
	};
}
export function ListLoyaltyRewardsItemToJSON(value?: ListLoyaltyRewardsItem | null): any {
	if (value == null) return value;
	return {
		'redeemed': value.redeemed,
		'left': value.left,
		'id': value.id,
		'perk': ListLoyaltyRewardsItemPerkToJSON(value.perk),
		'pointsCost': value.pointsCost,
		'perMemberLimit': value.perMemberLimit,
		'stock': value.stock,
		'active': value.active,
	};
}
