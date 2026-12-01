import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketShareBasketResponseMembers,
  GetBuyerVaultMarketShareBasketResponseMembersFromJSON,
  GetBuyerVaultMarketShareBasketResponseMembersFromJSONTyped,
  GetBuyerVaultMarketShareBasketResponseMembersToJSON,
} from './GetBuyerVaultMarketShareBasketResponseMembers.ts';
import {
  GetBuyerVaultMarketShareBasketResponseMine,
  GetBuyerVaultMarketShareBasketResponseMineFromJSON,
  GetBuyerVaultMarketShareBasketResponseMineFromJSONTyped,
  GetBuyerVaultMarketShareBasketResponseMineToJSON,
} from './GetBuyerVaultMarketShareBasketResponseMine.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'members': ((json['members'] as Array<any>).map(GetBuyerVaultMarketShareBasketResponseMembersFromJSON)),
    'mine': !exists(json, 'mine') ? undefined : GetBuyerVaultMarketShareBasketResponseMineFromJSON(json['mine']),
    'note': json['note'],
    'id': json['id'],
    'slug': json['slug'],
    'name': json['name'],
    'theme': !exists(json, 'theme') ? undefined : json['theme'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'status': json['status'],
    'rebalanceEvery': json['rebalanceEvery'],
    'toleranceBps': json['toleranceBps'],
    'liveMembers': json['liveMembers'],
    'followers': json['followers'],
    'myPlanId': json['myPlanId'],
    'lastRebalancedAt': !exists(json, 'lastRebalancedAt') ? undefined : json['lastRebalancedAt'],
    'nextRebalanceAt': !exists(json, 'nextRebalanceAt') ? undefined : json['nextRebalanceAt'],
  };
}

export function GetBuyerVaultMarketShareBasketResponseToJSON(value?: GetBuyerVaultMarketShareBasketResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

