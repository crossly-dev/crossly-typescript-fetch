import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldConventionMyBoothResponse {
  listingIds: Array<string>;
  capacity: number;
}

export function UpdateWorldConventionMyBoothResponseFromJSON(json: any): UpdateWorldConventionMyBoothResponse {
  return UpdateWorldConventionMyBoothResponseFromJSONTyped(json, false);
}

export function UpdateWorldConventionMyBoothResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldConventionMyBoothResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingIds': json['listingIds'],
    'capacity': json['capacity'],
  };
}

export function UpdateWorldConventionMyBoothResponseToJSON(value?: UpdateWorldConventionMyBoothResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingIds': value.listingIds,
    'capacity': value.capacity,
  };
}

