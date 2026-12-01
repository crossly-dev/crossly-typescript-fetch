import { exists, mapValues } from '../../runtime.ts';
export interface UpdatePriceRuleRequest {
  platform: string;
  accountSlot?: number | null;
  categoryPrefix?: string | null;
  enabled?: boolean;
  adjustPercent?: number | null;
  adjustFixed?: number | null;
  rounding?: UpdatePriceRuleRequestRoundingEnum;
  minPrice?: number | null;
  maxPrice?: number | null;
  targetCurrency?: string | null;
  fxBufferPercent?: number;
  mode?: UpdatePriceRuleRequestModeEnum;
  primaryPlatform?: string | null;
}

export enum UpdatePriceRuleRequestRoundingEnum {
  _95 = '95',
  _99 = '99',
  None = 'none',
  Whole = 'whole'
}/**
*/
export enum UpdatePriceRuleRequestModeEnum {
  Adjust = 'adjust',
  NetEqualize = 'net_equalize'
}

export function UpdatePriceRuleRequestFromJSON(json: any): UpdatePriceRuleRequest {
  return UpdatePriceRuleRequestFromJSONTyped(json, false);
}

export function UpdatePriceRuleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePriceRuleRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'accountSlot': !exists(json, 'accountSlot') ? undefined : json['accountSlot'],
    'categoryPrefix': !exists(json, 'categoryPrefix') ? undefined : json['categoryPrefix'],
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
    'adjustPercent': !exists(json, 'adjustPercent') ? undefined : json['adjustPercent'],
    'adjustFixed': !exists(json, 'adjustFixed') ? undefined : json['adjustFixed'],
    'rounding': !exists(json, 'rounding') ? undefined : json['rounding'],
    'minPrice': !exists(json, 'minPrice') ? undefined : json['minPrice'],
    'maxPrice': !exists(json, 'maxPrice') ? undefined : json['maxPrice'],
    'targetCurrency': !exists(json, 'targetCurrency') ? undefined : json['targetCurrency'],
    'fxBufferPercent': !exists(json, 'fxBufferPercent') ? undefined : json['fxBufferPercent'],
    'mode': !exists(json, 'mode') ? undefined : json['mode'],
    'primaryPlatform': !exists(json, 'primaryPlatform') ? undefined : json['primaryPlatform'],
  };
}

export function UpdatePriceRuleRequestToJSON(value?: UpdatePriceRuleRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'accountSlot': value.accountSlot,
    'categoryPrefix': value.categoryPrefix,
    'enabled': value.enabled,
    'adjustPercent': value.adjustPercent,
    'adjustFixed': value.adjustFixed,
    'rounding': value.rounding,
    'minPrice': value.minPrice,
    'maxPrice': value.maxPrice,
    'targetCurrency': value.targetCurrency,
    'fxBufferPercent': value.fxBufferPercent,
    'mode': value.mode,
    'primaryPlatform': value.primaryPlatform,
  };
}

