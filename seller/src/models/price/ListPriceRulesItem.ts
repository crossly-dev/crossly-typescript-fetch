import { exists, mapValues } from '../../runtime.ts';
export interface ListPriceRulesItem {
  id: string;
  name?: string | null;
  createdAt: string;
  updatedAt: string;
  platform: string;
  accountSlot?: number | null;
  categoryPrefix?: string | null;
  enabled: boolean;
  adjustPercent?: number | null;
  adjustFixed?: number | null;
  rounding: ListPriceRulesItemRoundingEnum;
  minPrice?: number | null;
  maxPrice?: number | null;
  targetCurrency?: string | null;
  fxBufferPercent: number;
  /**
   * Present only on a net_equalize rule.
   */
  mode?: ListPriceRulesItemModeEnum;
  primaryPlatform?: string | null;
}

export enum ListPriceRulesItemRoundingEnum {
  None = 'none',
  _99 = '99',
  _95 = '95',
  Whole = 'whole'
}/**
*/
export enum ListPriceRulesItemModeEnum {
  NetEqualize = 'net_equalize'
}

export function ListPriceRulesItemFromJSON(json: any): ListPriceRulesItem {
  return ListPriceRulesItemFromJSONTyped(json, false);
}

export function ListPriceRulesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPriceRulesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
    'platform': json['platform'],
    'accountSlot': !exists(json, 'accountSlot') ? undefined : json['accountSlot'],
    'categoryPrefix': !exists(json, 'categoryPrefix') ? undefined : json['categoryPrefix'],
    'enabled': json['enabled'],
    'adjustPercent': !exists(json, 'adjustPercent') ? undefined : json['adjustPercent'],
    'adjustFixed': !exists(json, 'adjustFixed') ? undefined : json['adjustFixed'],
    'rounding': json['rounding'],
    'minPrice': !exists(json, 'minPrice') ? undefined : json['minPrice'],
    'maxPrice': !exists(json, 'maxPrice') ? undefined : json['maxPrice'],
    'targetCurrency': !exists(json, 'targetCurrency') ? undefined : json['targetCurrency'],
    'fxBufferPercent': json['fxBufferPercent'],
    'mode': !exists(json, 'mode') ? undefined : json['mode'],
    'primaryPlatform': !exists(json, 'primaryPlatform') ? undefined : json['primaryPlatform'],
  };
}

export function ListPriceRulesItemToJSON(value?: ListPriceRulesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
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

