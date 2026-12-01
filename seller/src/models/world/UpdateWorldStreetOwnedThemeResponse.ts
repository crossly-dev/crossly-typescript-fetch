import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldStreetOwnedThemeResponseData,
  UpdateWorldStreetOwnedThemeResponseDataFromJSON,
  UpdateWorldStreetOwnedThemeResponseDataFromJSONTyped,
  UpdateWorldStreetOwnedThemeResponseDataToJSON,
} from './UpdateWorldStreetOwnedThemeResponseData.ts';

export interface UpdateWorldStreetOwnedThemeResponse {
  data: UpdateWorldStreetOwnedThemeResponseData;
}

export function UpdateWorldStreetOwnedThemeResponseFromJSON(json: any): UpdateWorldStreetOwnedThemeResponse {
  return UpdateWorldStreetOwnedThemeResponseFromJSONTyped(json, false);
}

export function UpdateWorldStreetOwnedThemeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldStreetOwnedThemeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldStreetOwnedThemeResponseDataFromJSON(json['data']),
  };
}

export function UpdateWorldStreetOwnedThemeResponseToJSON(value?: UpdateWorldStreetOwnedThemeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldStreetOwnedThemeResponseDataToJSON(value.data),
  };
}

