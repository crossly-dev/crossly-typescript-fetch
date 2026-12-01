import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldConventionStatusPageResponseSellers {
  applied: number;
  accepted: number;
  checkedIn: number;
  declined: number;
}

export function GetWorldConventionStatusPageResponseSellersFromJSON(json: any): GetWorldConventionStatusPageResponseSellers {
  return GetWorldConventionStatusPageResponseSellersFromJSONTyped(json, false);
}

export function GetWorldConventionStatusPageResponseSellersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionStatusPageResponseSellers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'applied': json['applied'],
    'accepted': json['accepted'],
    'checkedIn': json['checkedIn'],
    'declined': json['declined'],
  };
}

export function GetWorldConventionStatusPageResponseSellersToJSON(value?: GetWorldConventionStatusPageResponseSellers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'applied': value.applied,
    'accepted': value.accepted,
    'checkedIn': value.checkedIn,
    'declined': value.declined,
  };
}

