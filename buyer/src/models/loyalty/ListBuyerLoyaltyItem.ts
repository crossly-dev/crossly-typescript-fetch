import { exists } from '../../runtime.ts';
import { GetBuyerSellerLoyaltyResponseDataMember, GetBuyerSellerLoyaltyResponseDataMemberFromJSON, GetBuyerSellerLoyaltyResponseDataMemberToJSON } from '../seller/GetBuyerSellerLoyaltyResponseDataMember.ts';
import { GetBuyerSellerLoyaltyResponseDataMemberNextTier, GetBuyerSellerLoyaltyResponseDataMemberNextTierFromJSON, GetBuyerSellerLoyaltyResponseDataMemberNextTierToJSON } from '../seller/GetBuyerSellerLoyaltyResponseDataMemberNextTier.ts';
export interface ListBuyerLoyaltyItem {
	clubId: string;
	sellerUserId: string;
	sellerName: string;
	store?: { [key: string]: any; } | null;
	name: string;
	description?: string | null;
	qualification: ListBuyerLoyaltyItemQualificationEnum;
	joinMode: string;
	tiers: Array<GetBuyerSellerLoyaltyResponseDataMemberNextTier>;
	member?: GetBuyerSellerLoyaltyResponseDataMember | null;
}
export enum ListBuyerLoyaltyItemQualificationEnum {
	Orders = 'orders',
	Points = 'points',
	Spend = 'spend'
}
export function ListBuyerLoyaltyItemFromJSON(json: any): ListBuyerLoyaltyItem {
	return ListBuyerLoyaltyItemFromJSONTyped(json, false);
}
export function ListBuyerLoyaltyItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerLoyaltyItem {
	if (json == null) return json;
	return {
		'clubId': json['clubId'],
		'sellerUserId': json['sellerUserId'],
		'sellerName': json['sellerName'],
		'store': json['store'] ?? undefined,
		'name': json['name'],
		'description': json['description'] ?? undefined,
		'qualification': json['qualification'],
		'joinMode': json['joinMode'],
		'tiers': ((json['tiers'] as Array<any>).map(GetBuyerSellerLoyaltyResponseDataMemberNextTierFromJSON)),
		'member': !exists(json, 'member') ? undefined : GetBuyerSellerLoyaltyResponseDataMemberFromJSON(json['member']),
	};
}
export function ListBuyerLoyaltyItemToJSON(value?: ListBuyerLoyaltyItem | null): any {
	if (value == null) return value;
	return {
		'clubId': value.clubId,
		'sellerUserId': value.sellerUserId,
		'sellerName': value.sellerName,
		'store': value.store,
		'name': value.name,
		'description': value.description,
		'qualification': value.qualification,
		'joinMode': value.joinMode,
		'tiers': ((value.tiers as Array<any>).map(GetBuyerSellerLoyaltyResponseDataMemberNextTierToJSON)),
		'member': GetBuyerSellerLoyaltyResponseDataMemberToJSON(value.member),
	};
}
