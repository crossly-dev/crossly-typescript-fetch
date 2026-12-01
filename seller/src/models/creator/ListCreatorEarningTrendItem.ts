import { exists, mapValues } from '../../runtime.ts';
export interface ListCreatorEarningTrendItem {
  /**
   * The bucket's first day, YYYY-MM-DD (UTC).
   */
  at: string;
  rail: ListCreatorEarningTrendItemRailEnum;
  unit: ListCreatorEarningTrendItemUnitEnum;
  net: string;
  count: number;
}

export enum ListCreatorEarningTrendItemRailEnum {
  Cash = 'cash',
  Cosm = 'cosm',
  Cbx = 'cbx'
}/**
*/
export enum ListCreatorEarningTrendItemUnitEnum {
  CbxBaseUnits = 'cbx_base_units',
  UsdCents = 'usd_cents',
  CosmBaseUnits = 'cosm_base_units'
}

export function ListCreatorEarningTrendItemFromJSON(json: any): ListCreatorEarningTrendItem {
  return ListCreatorEarningTrendItemFromJSONTyped(json, false);
}

export function ListCreatorEarningTrendItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorEarningTrendItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'at': json['at'],
    'rail': json['rail'],
    'unit': json['unit'],
    'net': json['net'],
    'count': json['count'],
  };
}

export function ListCreatorEarningTrendItemToJSON(value?: ListCreatorEarningTrendItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'at': value.at,
    'rail': value.rail,
    'unit': value.unit,
    'net': value.net,
    'count': value.count,
  };
}

