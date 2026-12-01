import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldStreetOwnedThemeRequest {
  theme: string | null;
}

export function UpdateWorldStreetOwnedThemeRequestFromJSON(json: any): UpdateWorldStreetOwnedThemeRequest {
  return UpdateWorldStreetOwnedThemeRequestFromJSONTyped(json, false);
}

export function UpdateWorldStreetOwnedThemeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldStreetOwnedThemeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'theme': json['theme'],
  };
}

export function UpdateWorldStreetOwnedThemeRequestToJSON(value?: UpdateWorldStreetOwnedThemeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'theme': value.theme,
  };
}

