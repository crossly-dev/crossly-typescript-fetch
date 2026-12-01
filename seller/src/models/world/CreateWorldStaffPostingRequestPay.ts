import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldStaffPostingRequestPay {
  rail: CreateWorldStaffPostingRequestPayRailEnum;
  basis: CreateWorldStaffPostingRequestPayBasisEnum;
  cents?: number | null;
  bps?: number;
}

export enum CreateWorldStaffPostingRequestPayRailEnum {
  Cash = 'cash',
  Cbx = 'cbx',
  Bucks = 'bucks'
}/**
*/
export enum CreateWorldStaffPostingRequestPayBasisEnum {
  Shift = 'shift',
  Hour = 'hour',
  Commission = 'commission'
}

export function CreateWorldStaffPostingRequestPayFromJSON(json: any): CreateWorldStaffPostingRequestPay {
  return CreateWorldStaffPostingRequestPayFromJSONTyped(json, false);
}

export function CreateWorldStaffPostingRequestPayFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStaffPostingRequestPay {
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

export function CreateWorldStaffPostingRequestPayToJSON(value?: CreateWorldStaffPostingRequestPay | null): any {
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

