import { exists, mapValues } from '../../runtime.ts';
export interface GetMileagePlaceRouteResponse {
  legMiles?: number | null;
}

export function GetMileagePlaceRouteResponseFromJSON(json: any): GetMileagePlaceRouteResponse {
  return GetMileagePlaceRouteResponseFromJSONTyped(json, false);
}

export function GetMileagePlaceRouteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMileagePlaceRouteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'legMiles': !exists(json, 'legMiles') ? undefined : json['legMiles'],
  };
}

export function GetMileagePlaceRouteResponseToJSON(value?: GetMileagePlaceRouteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'legMiles': value.legMiles,
  };
}

