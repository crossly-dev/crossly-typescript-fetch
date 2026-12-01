import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketShareBasketResponseMembers,
  GetVaultMarketShareBasketResponseMembersFromJSON,
  GetVaultMarketShareBasketResponseMembersFromJSONTyped,
  GetVaultMarketShareBasketResponseMembersToJSON,
} from './GetVaultMarketShareBasketResponseMembers.ts';
import {
  GetVaultMarketShareBasketResponseMine,
  GetVaultMarketShareBasketResponseMineFromJSON,
  GetVaultMarketShareBasketResponseMineFromJSONTyped,
  GetVaultMarketShareBasketResponseMineToJSON,
} from './GetVaultMarketShareBasketResponseMine.ts';

export interface GetVaultMarketShareBasketResponse {
  members: Array<GetVaultMarketShareBasketResponseMembers>;
  mine?: GetVaultMarketShareBasketResponseMine | null;
  note: string;
  id: string;
  slug: string;
  name: string;
  theme?: string | null;
  description?: string | null;
  imageUrl?: string | null;
  status: GetVaultMarketShareBasketResponseStatusEnum;
  rebalanceEvery: GetVaultMarketShareBasketResponseRebalanceEveryEnum;
  toleranceBps: number;
  liveMembers: number;
  followers: number;
  myPlanId: string;
  lastRebalancedAt?: string | null;
  nextRebalanceAt?: string | null;
}

export enum GetVaultMarketShareBasketResponseStatusEnum {
  Draft = 'draft',
  Live = 'live',
  Retired = 'retired'
}/**
*/
export enum GetVaultMarketShareBasketResponseRebalanceEveryEnum {
  Monthly = 'monthly',
  Quarterly = 'quarterly'
}

export function GetVaultMarketShareBasketResponseFromJSON(json: any): GetVaultMarketShareBasketResponse {
  return GetVaultMarketShareBasketResponseFromJSONTyped(json, false);
}

export function GetVaultMarketShareBasketResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareBasketResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'members': ((json['members'] as Array<any>).map(GetVaultMarketShareBasketResponseMembersFromJSON)),
    'mine': !exists(json, 'mine') ? undefined : GetVaultMarketShareBasketResponseMineFromJSON(json['mine']),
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

export function GetVaultMarketShareBasketResponseToJSON(value?: GetVaultMarketShareBasketResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'members': ((value.members as Array<any>).map(GetVaultMarketShareBasketResponseMembersToJSON)),
    'mine': GetVaultMarketShareBasketResponseMineToJSON(value.mine),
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

