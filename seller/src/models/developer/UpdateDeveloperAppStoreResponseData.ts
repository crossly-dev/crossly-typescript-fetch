import { exists, mapValues } from '../../runtime.ts';
export interface UpdateDeveloperAppStoreResponseData {
  appId: string;
  ownerStorefrontId: string;
  movedEarningsRows: number;
}

export function UpdateDeveloperAppStoreResponseDataFromJSON(json: any): UpdateDeveloperAppStoreResponseData {
  return UpdateDeveloperAppStoreResponseDataFromJSONTyped(json, false);
}

export function UpdateDeveloperAppStoreResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeveloperAppStoreResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'appId': json['appId'],
    'ownerStorefrontId': json['ownerStorefrontId'],
    'movedEarningsRows': json['movedEarningsRows'],
  };
}

export function UpdateDeveloperAppStoreResponseDataToJSON(value?: UpdateDeveloperAppStoreResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'appId': value.appId,
    'ownerStorefrontId': value.ownerStorefrontId,
    'movedEarningsRows': value.movedEarningsRows,
  };
}

