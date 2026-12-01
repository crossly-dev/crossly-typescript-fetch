import { exists } from '../../runtime.ts';
import { CreateBuyerSellerClubJoinResponseDataMember, CreateBuyerSellerClubJoinResponseDataMemberFromJSON, CreateBuyerSellerClubJoinResponseDataMemberToJSON } from '../seller/CreateBuyerSellerClubJoinResponseDataMember.ts';
import { CreateBuyerSellerClubJoinResponseDataTiers, CreateBuyerSellerClubJoinResponseDataTiersFromJSON, CreateBuyerSellerClubJoinResponseDataTiersToJSON } from '../seller/CreateBuyerSellerClubJoinResponseDataTiers.ts';
export interface ListBuyerClubsItem {
	sellerUserId: string;
	name: string;
	description?: string | null;
	tiers: Array<CreateBuyerSellerClubJoinResponseDataTiers>;
	member?: CreateBuyerSellerClubJoinResponseDataMember | null;
	sellerName: string;
	sellerHandle?: string | null;
}
export function ListBuyerClubsItemFromJSON(json: any): ListBuyerClubsItem {
	return ListBuyerClubsItemFromJSONTyped(json, false);
}
export function ListBuyerClubsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerClubsItem {
	if (json == null) return json;
	return {
		'sellerUserId': json['sellerUserId'],
		'name': json['name'],
		'description': json['description'] ?? undefined,
		'tiers': ((json['tiers'] as Array<any>).map(CreateBuyerSellerClubJoinResponseDataTiersFromJSON)),
		'member': !exists(json, 'member') ? undefined : CreateBuyerSellerClubJoinResponseDataMemberFromJSON(json['member']),
		'sellerName': json['sellerName'],
		'sellerHandle': json['sellerHandle'] ?? undefined,
	};
}
export function ListBuyerClubsItemToJSON(value?: ListBuyerClubsItem | null): any {
	if (value == null) return value;
	return {
		'sellerUserId': value.sellerUserId,
		'name': value.name,
		'description': value.description,
		'tiers': ((value.tiers as Array<any>).map(CreateBuyerSellerClubJoinResponseDataTiersToJSON)),
		'member': CreateBuyerSellerClubJoinResponseDataMemberToJSON(value.member),
		'sellerName': value.sellerName,
		'sellerHandle': value.sellerHandle,
	};
}
