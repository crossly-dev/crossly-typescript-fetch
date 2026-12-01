import { exists } from '../../runtime.ts';
import { GetBuyerVaultMarketShareBasketResponseMembers, GetBuyerVaultMarketShareBasketResponseMembersFromJSON, GetBuyerVaultMarketShareBasketResponseMembersToJSON } from './GetBuyerVaultMarketShareBasketResponseMembers.ts';
import { GetBuyerVaultMarketShareBasketResponseMine, GetBuyerVaultMarketShareBasketResponseMineFromJSON, GetBuyerVaultMarketShareBasketResponseMineToJSON } from './GetBuyerVaultMarketShareBasketResponseMine.ts';
export interface GetBuyerVaultMarketShareBasketResponse {
	members: Array<GetBuyerVaultMarketShareBasketResponseMembers>;
	mine?: GetBuyerVaultMarketShareBasketResponseMine | null;
	note: string;
	id: string;
	slug: string;
	name: string;
	theme?: string | null;
	description?: string | null;
	imageUrl?: string | null;
	status: GetBuyerVaultMarketShareBasketResponseStatusEnum;
	rebalanceEvery: GetBuyerVaultMarketShareBasketResponseRebalanceEveryEnum;
	toleranceBps: number;
	liveMembers: number;
	followers: number;
	myPlanId: string;
	lastRebalancedAt?: string | null;
	nextRebalanceAt?: string | null;
}
export enum GetBuyerVaultMarketShareBasketResponseStatusEnum {
	Draft = 'draft',
	Live = 'live',
	Retired = 'retired'
}/**
*/
export enum GetBuyerVaultMarketShareBasketResponseRebalanceEveryEnum {
	Monthly = 'monthly',
	Quarterly = 'quarterly'
}
export function GetBuyerVaultMarketShareBasketResponseFromJSON(json: any): GetBuyerVaultMarketShareBasketResponse {
	return GetBuyerVaultMarketShareBasketResponseFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketShareBasketResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareBasketResponse {
	if (json == null) return json;
	return {
		'members': ((json['members'] as Array<any>).map(GetBuyerVaultMarketShareBasketResponseMembersFromJSON)),
		'mine': !exists(json, 'mine') ? undefined : GetBuyerVaultMarketShareBasketResponseMineFromJSON(json['mine']),
		'note': json['note'],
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
export function GetBuyerVaultMarketShareBasketResponseToJSON(value?: GetBuyerVaultMarketShareBasketResponse | null): any {
	if (value == null) return value;
	return {
		'members': ((value.members as Array<any>).map(GetBuyerVaultMarketShareBasketResponseMembersToJSON)),
		'mine': GetBuyerVaultMarketShareBasketResponseMineToJSON(value.mine),
		'note': value.note,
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
