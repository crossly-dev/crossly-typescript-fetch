import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldStreetOwnedThemeResponseData {
  theme?: UpdateWorldStreetOwnedThemeResponseDataThemeEnum;
}

export enum UpdateWorldStreetOwnedThemeResponseDataThemeEnum {
  SneakerRow = 'sneaker-row',
  CardDistrict = 'card-district',
  VintageAlley = 'vintage-alley',
  VinylLane = 'vinyl-lane'
}

export function UpdateWorldStreetOwnedThemeResponseDataFromJSON(json: any): UpdateWorldStreetOwnedThemeResponseData {
  return UpdateWorldStreetOwnedThemeResponseDataFromJSONTyped(json, false);
}

export function UpdateWorldStreetOwnedThemeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldStreetOwnedThemeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'theme': !exists(json, 'theme') ? undefined : json['theme'],
  };
}

export function UpdateWorldStreetOwnedThemeResponseDataToJSON(value?: UpdateWorldStreetOwnedThemeResponseData | null): any {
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

