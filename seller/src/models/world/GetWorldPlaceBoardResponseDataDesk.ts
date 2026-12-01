import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldPlaceBoardResponseDataDesk {
  atAuthentication: number;
  passedThisWeek: number;
  passRate30d?: number | null;
}

export function GetWorldPlaceBoardResponseDataDeskFromJSON(json: any): GetWorldPlaceBoardResponseDataDesk {
  return GetWorldPlaceBoardResponseDataDeskFromJSONTyped(json, false);
}

export function GetWorldPlaceBoardResponseDataDeskFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceBoardResponseDataDesk {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'atAuthentication': json['atAuthentication'],
    'passedThisWeek': json['passedThisWeek'],
    'passRate30d': !exists(json, 'passRate30d') ? undefined : json['passRate30d'],
  };
}

export function GetWorldPlaceBoardResponseDataDeskToJSON(value?: GetWorldPlaceBoardResponseDataDesk | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'atAuthentication': value.atAuthentication,
    'passedThisWeek': value.passedThisWeek,
    'passRate30d': value.passRate30d,
  };
}

