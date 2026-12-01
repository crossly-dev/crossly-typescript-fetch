import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorEarningReconcileResponseRails {
  rail: GetCreatorEarningReconcileResponseRailsRailEnum;
  unit: GetCreatorEarningReconcileResponseRailsUnitEnum;
  available: string;
  paid: string;
  reversed: string;
  net: string;
  count: number;
}

export enum GetCreatorEarningReconcileResponseRailsRailEnum {
  Cash = 'cash',
  Cosm = 'cosm',
  Cbx = 'cbx'
}/**
*/
export enum GetCreatorEarningReconcileResponseRailsUnitEnum {
  CbxBaseUnits = 'cbx_base_units',
  UsdCents = 'usd_cents',
  CosmBaseUnits = 'cosm_base_units'
}

export function GetCreatorEarningReconcileResponseRailsFromJSON(json: any): GetCreatorEarningReconcileResponseRails {
  return GetCreatorEarningReconcileResponseRailsFromJSONTyped(json, false);
}

export function GetCreatorEarningReconcileResponseRailsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorEarningReconcileResponseRails {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rail': json['rail'],
    'unit': json['unit'],
    'available': json['available'],
    'paid': json['paid'],
    'reversed': json['reversed'],
    'net': json['net'],
    'count': json['count'],
  };
}

export function GetCreatorEarningReconcileResponseRailsToJSON(value?: GetCreatorEarningReconcileResponseRails | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rail': value.rail,
    'unit': value.unit,
    'available': value.available,
    'paid': value.paid,
    'reversed': value.reversed,
    'net': value.net,
    'count': value.count,
  };
}

