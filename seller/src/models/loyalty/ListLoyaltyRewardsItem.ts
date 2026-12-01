import { exists, mapValues } from '../../runtime.ts';
import {
  ListLoyaltyRewardsItemPerk,
  ListLoyaltyRewardsItemPerkFromJSON,
  ListLoyaltyRewardsItemPerkFromJSONTyped,
  ListLoyaltyRewardsItemPerkToJSON,
} from './ListLoyaltyRewardsItemPerk.ts';

export interface ListLoyaltyRewardsItem {
  redeemed: number;
  /**
   * Stock left (null = unlimited).
   */
  left?: number | null;
  id: string;
  perk: ListLoyaltyRewardsItemPerk;
  pointsCost: number;
  /**
   * How many times one member may redeem it (null = no limit).
   */
  perMemberLimit?: number | null;
  /**
   * How many are left across every member (null = unlimited).
   */
  stock?: number | null;
  active: boolean;
}

export function ListLoyaltyRewardsItemFromJSON(json: any): ListLoyaltyRewardsItem {
  return ListLoyaltyRewardsItemFromJSONTyped(json, false);
}

export function ListLoyaltyRewardsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLoyaltyRewardsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'redeemed': json['redeemed'],
    'left': !exists(json, 'left') ? undefined : json['left'],
    'id': json['id'],
    'perk': ListLoyaltyRewardsItemPerkFromJSON(json['perk']),
    'pointsCost': json['pointsCost'],
    'perMemberLimit': !exists(json, 'perMemberLimit') ? undefined : json['perMemberLimit'],
    'stock': !exists(json, 'stock') ? undefined : json['stock'],
    'active': json['active'],
  };
}

export function ListLoyaltyRewardsItemToJSON(value?: ListLoyaltyRewardsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

