import { exists, mapValues } from '../../runtime.ts';
import {
  ListDiscountCodesItemRules,
  ListDiscountCodesItemRulesFromJSON,
  ListDiscountCodesItemRulesFromJSONTyped,
  ListDiscountCodesItemRulesToJSON,
} from './ListDiscountCodesItemRules.ts';
import {
  ListDiscountCodesItemUsage,
  ListDiscountCodesItemUsageFromJSON,
  ListDiscountCodesItemUsageFromJSONTyped,
  ListDiscountCodesItemUsageToJSON,
} from './ListDiscountCodesItemUsage.ts';

export interface ListDiscountCodesItem {
  id: string;
  code: string;
  name?: string | null;
  kind: ListDiscountCodesItemKindEnum;
  status: ListDiscountCodesItemStatusEnum;
  rules: ListDiscountCodesItemRules;
  usage: ListDiscountCodesItemUsage;
  generatedCount: number;
  createdAt: string;
  updatedAt: string;
  discountType: ListDiscountCodesItemDiscountTypeEnum;
  percentOffBps?: number | null;
  fixedOffCents?: number | null;
  minOrderCents: number;
  redemptionCount: number;
  maxRedemptions?: number | null;
  expiresAt?: string | null;
  active: boolean;
}

export enum ListDiscountCodesItemKindEnum {
  Fixed = 'fixed',
  Percent = 'percent',
  FreeShipping = 'free_shipping',
  Bxgy = 'bxgy',
  SpendTiers = 'spend_tiers',
  FixedPriceSet = 'fixed_price_set'
}/**
*/
export enum ListDiscountCodesItemStatusEnum {
  Active = 'active',
  Expired = 'expired',
  Paused = 'paused',
  Archived = 'archived',
  Scheduled = 'scheduled',
  Exhausted = 'exhausted'
}/**
*/
export enum ListDiscountCodesItemDiscountTypeEnum {
  Fixed = 'fixed',
  Percent = 'percent'
}

export function ListDiscountCodesItemFromJSON(json: any): ListDiscountCodesItem {
  return ListDiscountCodesItemFromJSONTyped(json, false);
}

export function ListDiscountCodesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountCodesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'code': json['code'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'kind': json['kind'],
    'status': json['status'],
    'rules': ListDiscountCodesItemRulesFromJSON(json['rules']),
    'usage': ListDiscountCodesItemUsageFromJSON(json['usage']),
    'generatedCount': json['generatedCount'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
    'discountType': json['discountType'],
    'percentOffBps': !exists(json, 'percentOffBps') ? undefined : json['percentOffBps'],
    'fixedOffCents': !exists(json, 'fixedOffCents') ? undefined : json['fixedOffCents'],
    'minOrderCents': json['minOrderCents'],
    'redemptionCount': json['redemptionCount'],
    'maxRedemptions': !exists(json, 'maxRedemptions') ? undefined : json['maxRedemptions'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'active': json['active'],
  };
}

export function ListDiscountCodesItemToJSON(value?: ListDiscountCodesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'code': value.code,
    'name': value.name,
    'kind': value.kind,
    'status': value.status,
    'rules': ListDiscountCodesItemRulesToJSON(value.rules),
    'usage': ListDiscountCodesItemUsageToJSON(value.usage),
    'generatedCount': value.generatedCount,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
    'discountType': value.discountType,
    'percentOffBps': value.percentOffBps,
    'fixedOffCents': value.fixedOffCents,
    'minOrderCents': value.minOrderCents,
    'redemptionCount': value.redemptionCount,
    'maxRedemptions': value.maxRedemptions,
    'expiresAt': value.expiresAt,
    'active': value.active,
  };
}

