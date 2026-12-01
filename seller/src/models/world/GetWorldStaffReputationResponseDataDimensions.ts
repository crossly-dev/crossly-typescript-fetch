import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldStaffReputationResponseDataDimensions {
  paidOnTime?: number | null;
  accurate?: number | null;
  conduct?: number | null;
}

export function GetWorldStaffReputationResponseDataDimensionsFromJSON(json: any): GetWorldStaffReputationResponseDataDimensions {
  return GetWorldStaffReputationResponseDataDimensionsFromJSONTyped(json, false);
}

export function GetWorldStaffReputationResponseDataDimensionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStaffReputationResponseDataDimensions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'paidOnTime': !exists(json, 'paidOnTime') ? undefined : json['paidOnTime'],
    'accurate': !exists(json, 'accurate') ? undefined : json['accurate'],
    'conduct': !exists(json, 'conduct') ? undefined : json['conduct'],
  };
}

export function GetWorldStaffReputationResponseDataDimensionsToJSON(value?: GetWorldStaffReputationResponseDataDimensions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'paidOnTime': value.paidOnTime,
    'accurate': value.accurate,
    'conduct': value.conduct,
  };
}

