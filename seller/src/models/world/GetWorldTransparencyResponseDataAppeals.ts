import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldTransparencyResponseDataAppeals {
  filed: number;
  upheld: number;
  overturned: number;
  open: number;
  overturnRate?: number | null;
}

export function GetWorldTransparencyResponseDataAppealsFromJSON(json: any): GetWorldTransparencyResponseDataAppeals {
  return GetWorldTransparencyResponseDataAppealsFromJSONTyped(json, false);
}

export function GetWorldTransparencyResponseDataAppealsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTransparencyResponseDataAppeals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'filed': json['filed'],
    'upheld': json['upheld'],
    'overturned': json['overturned'],
    'open': json['open'],
    'overturnRate': !exists(json, 'overturnRate') ? undefined : json['overturnRate'],
  };
}

export function GetWorldTransparencyResponseDataAppealsToJSON(value?: GetWorldTransparencyResponseDataAppeals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'filed': value.filed,
    'upheld': value.upheld,
    'overturned': value.overturned,
    'open': value.open,
    'overturnRate': value.overturnRate,
  };
}

