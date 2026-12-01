import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldGameMineAssetsUsedResponseDataVersions {
  place: string;
  version: string;
}

export function GetWorldGameMineAssetsUsedResponseDataVersionsFromJSON(json: any): GetWorldGameMineAssetsUsedResponseDataVersions {
  return GetWorldGameMineAssetsUsedResponseDataVersionsFromJSONTyped(json, false);
}

export function GetWorldGameMineAssetsUsedResponseDataVersionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameMineAssetsUsedResponseDataVersions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'place': json['place'],
    'version': json['version'],
  };
}

export function GetWorldGameMineAssetsUsedResponseDataVersionsToJSON(value?: GetWorldGameMineAssetsUsedResponseDataVersions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'place': value.place,
    'version': value.version,
  };
}

