import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxRevenueSweepResponseDataBreakdown {
  reserveBaseUnits: string;
  outstandingBaseUnits: string;
  inFlightBaseUnits: string;
  poolBaseUnits: string;
  accruedRevenueBaseUnits: string;
  freeBaseUnits: string;
  shortfall: boolean;
}

export function CreateCbxRevenueSweepResponseDataBreakdownFromJSON(json: any): CreateCbxRevenueSweepResponseDataBreakdown {
  return CreateCbxRevenueSweepResponseDataBreakdownFromJSONTyped(json, false);
}

export function CreateCbxRevenueSweepResponseDataBreakdownFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxRevenueSweepResponseDataBreakdown {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reserveBaseUnits': json['reserveBaseUnits'],
    'outstandingBaseUnits': json['outstandingBaseUnits'],
    'inFlightBaseUnits': json['inFlightBaseUnits'],
    'poolBaseUnits': json['poolBaseUnits'],
    'accruedRevenueBaseUnits': json['accruedRevenueBaseUnits'],
    'freeBaseUnits': json['freeBaseUnits'],
    'shortfall': json['shortfall'],
  };
}

export function CreateCbxRevenueSweepResponseDataBreakdownToJSON(value?: CreateCbxRevenueSweepResponseDataBreakdown | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reserveBaseUnits': value.reserveBaseUnits,
    'outstandingBaseUnits': value.outstandingBaseUnits,
    'inFlightBaseUnits': value.inFlightBaseUnits,
    'poolBaseUnits': value.poolBaseUnits,
    'accruedRevenueBaseUnits': value.accruedRevenueBaseUnits,
    'freeBaseUnits': value.freeBaseUnits,
    'shortfall': value.shortfall,
  };
}

