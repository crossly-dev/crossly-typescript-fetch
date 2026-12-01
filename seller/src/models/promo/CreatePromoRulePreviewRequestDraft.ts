import { exists, mapValues } from '../../runtime.ts';
import {
  CreatePromoRulePreviewRequestDraftReward,
  CreatePromoRulePreviewRequestDraftRewardFromJSON,
  CreatePromoRulePreviewRequestDraftRewardFromJSONTyped,
  CreatePromoRulePreviewRequestDraftRewardToJSON,
} from './CreatePromoRulePreviewRequestDraftReward.ts';
import {
  CreatePromoRuleRequestConditions,
  CreatePromoRuleRequestConditionsFromJSON,
  CreatePromoRuleRequestConditionsFromJSONTyped,
  CreatePromoRuleRequestConditionsToJSON,
} from './CreatePromoRuleRequestConditions.ts';

export interface CreatePromoRulePreviewRequestDraft {
  name: string;
  kind: CreatePromoRulePreviewRequestDraftKindEnum;
  reward: CreatePromoRulePreviewRequestDraftReward;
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
  status?: CreatePromoRulePreviewRequestDraftStatusEnum;
}

export enum CreatePromoRulePreviewRequestDraftKindEnum {
  TieredBundle = 'tiered_bundle',
  Bogo = 'bogo',
  FreeGift = 'free_gift',
  SpendThreshold = 'spend_threshold',
  FreeShippingThreshold = 'free_shipping_threshold'
}/**
*/
export enum CreatePromoRulePreviewRequestDraftStatusEnum {
  Active = 'active',
  Paused = 'paused',
  Archived = 'archived'
}

export function CreatePromoRulePreviewRequestDraftFromJSON(json: any): CreatePromoRulePreviewRequestDraft {
  return CreatePromoRulePreviewRequestDraftFromJSONTyped(json, false);
}

export function CreatePromoRulePreviewRequestDraftFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePromoRulePreviewRequestDraft {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'kind': json['kind'],
    'reward': CreatePromoRulePreviewRequestDraftRewardFromJSON(json['reward']),
    'conditions': !exists(json, 'conditions') ? undefined : CreatePromoRuleRequestConditionsFromJSON(json['conditions']),
    'startsAt': !exists(json, 'startsAt') ? undefined : json['startsAt'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'stackable': !exists(json, 'stackable') ? undefined : json['stackable'],
    'priority': !exists(json, 'priority') ? undefined : json['priority'],
    'status': !exists(json, 'status') ? undefined : json['status'],
  };
}

export function CreatePromoRulePreviewRequestDraftToJSON(value?: CreatePromoRulePreviewRequestDraft | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'kind': value.kind,
    'reward': CreatePromoRulePreviewRequestDraftRewardToJSON(value.reward),
    'conditions': CreatePromoRuleRequestConditionsToJSON(value.conditions),
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'stackable': value.stackable,
    'priority': value.priority,
    'status': value.status,
  };
}

