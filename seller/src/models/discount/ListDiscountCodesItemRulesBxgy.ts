import { exists, mapValues } from '../../runtime.ts';
export interface ListDiscountCodesItemRulesBxgy {
  buyQty: number;
  getQty: number;
  /**
   * `same`: the Y items come from the same eligible set; `chosen`: only the listings in getListingIds.
   */
  target: ListDiscountCodesItemRulesBxgyTargetEnum;
  getListingIds: Array<string>;
  reward: ListDiscountCodesItemRulesBxgyRewardEnum;
  rewardBps?: number | null;
  /**
   * How many times one order can use it (null = as often as the cart allows).
   */
  maxApplications?: number | null;
}

export enum ListDiscountCodesItemRulesBxgyTargetEnum {
  Same = 'same',
  Chosen = 'chosen'
}/**
*/
export enum ListDiscountCodesItemRulesBxgyRewardEnum {
  Free = 'free',
  Percent = 'percent'
}

export function ListDiscountCodesItemRulesBxgyFromJSON(json: any): ListDiscountCodesItemRulesBxgy {
  return ListDiscountCodesItemRulesBxgyFromJSONTyped(json, false);
}

export function ListDiscountCodesItemRulesBxgyFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountCodesItemRulesBxgy {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'buyQty': json['buyQty'],
    'getQty': json['getQty'],
    'target': json['target'],
    'getListingIds': json['getListingIds'],
    'reward': json['reward'],
    'rewardBps': !exists(json, 'rewardBps') ? undefined : json['rewardBps'],
    'maxApplications': !exists(json, 'maxApplications') ? undefined : json['maxApplications'],
  };
}

export function ListDiscountCodesItemRulesBxgyToJSON(value?: ListDiscountCodesItemRulesBxgy | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'buyQty': value.buyQty,
    'getQty': value.getQty,
    'target': value.target,
    'getListingIds': value.getListingIds,
    'reward': value.reward,
    'rewardBps': value.rewardBps,
    'maxApplications': value.maxApplications,
  };
}

