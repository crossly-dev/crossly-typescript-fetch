import { exists, mapValues } from '../../runtime.ts';
export interface WorldStaffPostingResponseDataPay {
  rail: WorldStaffPostingResponseDataPayRailEnum;
  basis: WorldStaffPostingResponseDataPayBasisEnum;
  /**
   * hour / shift: whole cents.
   */
  cents?: number | null;
  /**
   * commission: basis points of the attributed sales (100 = 1%).
   */
  bps?: number | null;
}

export enum WorldStaffPostingResponseDataPayRailEnum {
  Cash = 'cash',
  Cbx = 'cbx',
  Bucks = 'bucks'
}/**
*/
export enum WorldStaffPostingResponseDataPayBasisEnum {
  Shift = 'shift',
  Hour = 'hour',
  Commission = 'commission'
}

export function WorldStaffPostingResponseDataPayFromJSON(json: any): WorldStaffPostingResponseDataPay {
  return WorldStaffPostingResponseDataPayFromJSONTyped(json, false);
}

export function WorldStaffPostingResponseDataPayFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldStaffPostingResponseDataPay {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rail': json['rail'],
    'basis': json['basis'],
    'cents': !exists(json, 'cents') ? undefined : json['cents'],
    'bps': !exists(json, 'bps') ? undefined : json['bps'],
  };
}

export function WorldStaffPostingResponseDataPayToJSON(value?: WorldStaffPostingResponseDataPay | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rail': value.rail,
    'basis': value.basis,
    'cents': value.cents,
    'bps': value.bps,
  };
}

