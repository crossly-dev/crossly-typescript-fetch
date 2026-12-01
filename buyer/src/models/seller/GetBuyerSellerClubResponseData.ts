import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerSellerClubJoinResponseDataMember,
  CreateBuyerSellerClubJoinResponseDataMemberFromJSON,
  CreateBuyerSellerClubJoinResponseDataMemberFromJSONTyped,
  CreateBuyerSellerClubJoinResponseDataMemberToJSON,
} from './CreateBuyerSellerClubJoinResponseDataMember.ts';
import {
  CreateBuyerSellerClubJoinResponseDataTiers,
  CreateBuyerSellerClubJoinResponseDataTiersFromJSON,
  CreateBuyerSellerClubJoinResponseDataTiersFromJSONTyped,
  CreateBuyerSellerClubJoinResponseDataTiersToJSON,
} from './CreateBuyerSellerClubJoinResponseDataTiers.ts';

export interface GetBuyerSellerClubResponseData {
  sellerUserId: string;
  name: string;
  description?: string | null;
  tiers: Array<CreateBuyerSellerClubJoinResponseDataTiers>;
  member?: CreateBuyerSellerClubJoinResponseDataMember | null;
}

export function GetBuyerSellerClubResponseDataFromJSON(json: any): GetBuyerSellerClubResponseData {
  return GetBuyerSellerClubResponseDataFromJSONTyped(json, false);
}

export function GetBuyerSellerClubResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerSellerClubResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sellerUserId': json['sellerUserId'],
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'tiers': ((json['tiers'] as Array<any>).map(CreateBuyerSellerClubJoinResponseDataTiersFromJSON)),
    'member': !exists(json, 'member') ? undefined : CreateBuyerSellerClubJoinResponseDataMemberFromJSON(json['member']),
  };
}

export function GetBuyerSellerClubResponseDataToJSON(value?: GetBuyerSellerClubResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sellerUserId': value.sellerUserId,
    'name': value.name,
    'description': value.description,
    'tiers': ((value.tiers as Array<any>).map(CreateBuyerSellerClubJoinResponseDataTiersToJSON)),
    'member': CreateBuyerSellerClubJoinResponseDataMemberToJSON(value.member),
  };
}

