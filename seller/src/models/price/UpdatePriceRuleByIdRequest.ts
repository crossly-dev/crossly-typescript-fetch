import { exists, mapValues } from '../../runtime.ts';
export interface UpdatePriceRuleByIdRequest {
  enabled?: boolean;
  adjustPercent?: number | null;
  adjustFixed?: number | null;
  rounding?: UpdatePriceRuleByIdRequestRoundingEnum;
  minPrice?: number | null;
  maxPrice?: number | null;
  targetCurrency?: string | null;
  fxBufferPercent?: number;
  mode?: UpdatePriceRuleByIdRequestModeEnum;
  primaryPlatform?: string | null;
}

export enum UpdatePriceRuleByIdRequestRoundingEnum {
  _95 = '95',
  _99 = '99',
  None = 'none',
  Whole = 'whole'
}/**
*/
export enum UpdatePriceRuleByIdRequestModeEnum {
  Adjust = 'adjust',
  NetEqualize = 'net_equalize'
}

export function UpdatePriceRuleByIdRequestFromJSON(json: any): UpdatePriceRuleByIdRequest {
  return UpdatePriceRuleByIdRequestFromJSONTyped(json, false);
}

export function UpdatePriceRuleByIdRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePriceRuleByIdRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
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

export function UpdatePriceRuleByIdRequestToJSON(value?: UpdatePriceRuleByIdRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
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

