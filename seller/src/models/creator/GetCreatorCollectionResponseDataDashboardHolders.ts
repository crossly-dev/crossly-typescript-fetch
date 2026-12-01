import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorCollectionResponseDataDashboardHolders {
  owners?: number | null;
  top: Array<{ [key: string]: any; }>;
}

export function GetCreatorCollectionResponseDataDashboardHoldersFromJSON(json: any): GetCreatorCollectionResponseDataDashboardHolders {
  return GetCreatorCollectionResponseDataDashboardHoldersFromJSONTyped(json, false);
}

export function GetCreatorCollectionResponseDataDashboardHoldersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponseDataDashboardHolders {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'owners': !exists(json, 'owners') ? undefined : json['owners'],
    'top': json['top'],
  };
}

export function GetCreatorCollectionResponseDataDashboardHoldersToJSON(value?: GetCreatorCollectionResponseDataDashboardHolders | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'owners': value.owners,
    'top': value.top,
  };
}

