import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldBadgeProfileResponseData {
  showOnProfile: boolean;
}

export function UpdateWorldBadgeProfileResponseDataFromJSON(json: any): UpdateWorldBadgeProfileResponseData {
  return UpdateWorldBadgeProfileResponseDataFromJSONTyped(json, false);
}

export function UpdateWorldBadgeProfileResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldBadgeProfileResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'showOnProfile': json['showOnProfile'],
  };
}

export function UpdateWorldBadgeProfileResponseDataToJSON(value?: UpdateWorldBadgeProfileResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'showOnProfile': value.showOnProfile,
  };
}

