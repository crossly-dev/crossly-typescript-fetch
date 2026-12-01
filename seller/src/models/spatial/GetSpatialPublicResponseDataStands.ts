import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialPublicResponseDataStands {
  tableIndex: number;
  handle: string;
  profile?: string | null;
}

export function GetSpatialPublicResponseDataStandsFromJSON(json: any): GetSpatialPublicResponseDataStands {
  return GetSpatialPublicResponseDataStandsFromJSONTyped(json, false);
}

export function GetSpatialPublicResponseDataStandsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPublicResponseDataStands {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tableIndex': json['tableIndex'],
    'handle': json['handle'],
    'profile': !exists(json, 'profile') ? undefined : json['profile'],
  };
}

export function GetSpatialPublicResponseDataStandsToJSON(value?: GetSpatialPublicResponseDataStands | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tableIndex': value.tableIndex,
    'handle': value.handle,
    'profile': value.profile,
  };
}

