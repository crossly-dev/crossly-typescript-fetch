import { exists } from '../../runtime.ts';
import { CreateBuyerSellerClubJoinResponseDataMember, CreateBuyerSellerClubJoinResponseDataMemberFromJSON, CreateBuyerSellerClubJoinResponseDataMemberToJSON } from './CreateBuyerSellerClubJoinResponseDataMember.ts';
import { CreateBuyerSellerClubJoinResponseDataTiers, CreateBuyerSellerClubJoinResponseDataTiersFromJSON, CreateBuyerSellerClubJoinResponseDataTiersToJSON } from './CreateBuyerSellerClubJoinResponseDataTiers.ts';
export interface CreateBuyerSellerClubJoinResponseData {
	sellerUserId: string;
	name: string;
	description?: string | null;
	tiers: Array<CreateBuyerSellerClubJoinResponseDataTiers>;
	member?: CreateBuyerSellerClubJoinResponseDataMember | null;
}
export function CreateBuyerSellerClubJoinResponseDataFromJSON(json: any): CreateBuyerSellerClubJoinResponseData {
	return CreateBuyerSellerClubJoinResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerSellerClubJoinResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerSellerClubJoinResponseData {
	if (json == null) return json;
	return {
		'sellerUserId': json['sellerUserId'],
		'name': json['name'],
		'description': json['description'] ?? undefined,
		'tiers': ((json['tiers'] as Array<any>).map(CreateBuyerSellerClubJoinResponseDataTiersFromJSON)),
		'member': !exists(json, 'member') ? undefined : CreateBuyerSellerClubJoinResponseDataMemberFromJSON(json['member']),
	};
}
export function CreateBuyerSellerClubJoinResponseDataToJSON(value?: CreateBuyerSellerClubJoinResponseData | null): any {
	if (value == null) return value;
	return {
		'sellerUserId': value.sellerUserId,
		'name': value.name,
		'description': value.description,
		'tiers': ((value.tiers as Array<any>).map(CreateBuyerSellerClubJoinResponseDataTiersToJSON)),
		'member': CreateBuyerSellerClubJoinResponseDataMemberToJSON(value.member),
	};
}
