import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDiscountCodeRequestRules,
  CreateDiscountCodeRequestRulesFromJSON,
  CreateDiscountCodeRequestRulesFromJSONTyped,
  CreateDiscountCodeRequestRulesToJSON,
} from './CreateDiscountCodeRequestRules.ts';

export interface UpdateDiscountCodeRequest {
  code?: string;
  name?: string | null;
  kind?: UpdateDiscountCodeRequestKindEnum;
  rules?: CreateDiscountCodeRequestRules;
}

export enum UpdateDiscountCodeRequestKindEnum {
  Fixed = 'fixed',
  Percent = 'percent',
  FreeShipping = 'free_shipping',
  Bxgy = 'bxgy',
  SpendTiers = 'spend_tiers',
  FixedPriceSet = 'fixed_price_set'
}

export function UpdateDiscountCodeRequestFromJSON(json: any): UpdateDiscountCodeRequest {
  return UpdateDiscountCodeRequestFromJSONTyped(json, false);
}

export function UpdateDiscountCodeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDiscountCodeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': !exists(json, 'code') ? undefined : json['code'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'kind': !exists(json, 'kind') ? undefined : json['kind'],
    'rules': !exists(json, 'rules') ? undefined : CreateDiscountCodeRequestRulesFromJSON(json['rules']),
  };
}

export function UpdateDiscountCodeRequestToJSON(value?: UpdateDiscountCodeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'name': value.name,
    'kind': value.kind,
    'rules': CreateDiscountCodeRequestRulesToJSON(value.rules),
  };
}

