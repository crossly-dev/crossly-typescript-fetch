import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldTransparencyResponseDataTotals {
  reports: number;
  actions: number;
  appeals: number;
}

export function GetWorldTransparencyResponseDataTotalsFromJSON(json: any): GetWorldTransparencyResponseDataTotals {
  return GetWorldTransparencyResponseDataTotalsFromJSONTyped(json, false);
}

export function GetWorldTransparencyResponseDataTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTransparencyResponseDataTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reports': json['reports'],
    'actions': json['actions'],
    'appeals': json['appeals'],
  };
}

export function GetWorldTransparencyResponseDataTotalsToJSON(value?: GetWorldTransparencyResponseDataTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reports': value.reports,
    'actions': value.actions,
    'appeals': value.appeals,
  };
}

