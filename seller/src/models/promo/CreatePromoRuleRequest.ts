import { exists, mapValues } from '../../runtime.ts';
import {
  CreatePromoRuleRequestConditions,
  CreatePromoRuleRequestConditionsFromJSON,
  CreatePromoRuleRequestConditionsFromJSONTyped,
  CreatePromoRuleRequestConditionsToJSON,
} from './CreatePromoRuleRequestConditions.ts';
import {
  CreatePromoRuleRequestReward,
  CreatePromoRuleRequestRewardFromJSON,
  CreatePromoRuleRequestRewardFromJSONTyped,
  CreatePromoRuleRequestRewardToJSON,
} from './CreatePromoRuleRequestReward.ts';

export interface CreatePromoRuleRequest {
  name: string;
  kind: CreatePromoRuleRequestKindEnum;
  reward: CreatePromoRuleRequestReward;
  conditions?: CreatePromoRuleRequestConditions;
  startsAt?: string | null;
  endsAt?: string | null;
  /**
   * Combines with the store's other stackable rules and with discount codes.
   */
  stackable?: boolean;
  /**
   * Lower runs first among stackable rules, and wins a tie between non-stackable ones (0..100).
   */
  priority?: number;
  status?: CreatePromoRuleRequestStatusEnum;
}

export enum CreatePromoRuleRequestKindEnum {
  TieredBundle = 'tiered_bundle',
  Bogo = 'bogo',
  FreeGift = 'free_gift',
  SpendThreshold = 'spend_threshold',
  FreeShippingThreshold = 'free_shipping_threshold'
}/**
*/
export enum CreatePromoRuleRequestStatusEnum {
  Active = 'active',
  Paused = 'paused',
  Archived = 'archived'
}

export function CreatePromoRuleRequestFromJSON(json: any): CreatePromoRuleRequest {
  return CreatePromoRuleRequestFromJSONTyped(json, false);
}

export function CreatePromoRuleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePromoRuleRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'kind': json['kind'],
    'reward': CreatePromoRuleRequestRewardFromJSON(json['reward']),
    'conditions': !exists(json, 'conditions') ? undefined : CreatePromoRuleRequestConditionsFromJSON(json['conditions']),
    'startsAt': !exists(json, 'startsAt') ? undefined : json['startsAt'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'stackable': !exists(json, 'stackable') ? undefined : json['stackable'],
    'priority': !exists(json, 'priority') ? undefined : json['priority'],
    'status': !exists(json, 'status') ? undefined : json['status'],
  };
}

export function CreatePromoRuleRequestToJSON(value?: CreatePromoRuleRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'kind': value.kind,
    'reward': CreatePromoRuleRequestRewardToJSON(value.reward),
    'conditions': CreatePromoRuleRequestConditionsToJSON(value.conditions),
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'stackable': value.stackable,
    'priority': value.priority,
    'status': value.status,
  };
}

