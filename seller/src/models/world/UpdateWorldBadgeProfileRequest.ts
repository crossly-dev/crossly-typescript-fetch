import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldBadgeProfileRequest {
  show: boolean;
}

export function UpdateWorldBadgeProfileRequestFromJSON(json: any): UpdateWorldBadgeProfileRequest {
  return UpdateWorldBadgeProfileRequestFromJSONTyped(json, false);
}

export function UpdateWorldBadgeProfileRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldBadgeProfileRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'show': json['show'],
  };
}

export function UpdateWorldBadgeProfileRequestToJSON(value?: UpdateWorldBadgeProfileRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'show': value.show,
  };
}

