import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateEmailProviderUsResponseData,
  UpdateEmailProviderUsResponseDataFromJSON,
  UpdateEmailProviderUsResponseDataFromJSONTyped,
  UpdateEmailProviderUsResponseDataToJSON,
} from './UpdateEmailProviderUsResponseData.ts';

export interface UpdateEmailProviderUsResponse {
  data: UpdateEmailProviderUsResponseData;
}

export function UpdateEmailProviderUsResponseFromJSON(json: any): UpdateEmailProviderUsResponse {
  return UpdateEmailProviderUsResponseFromJSONTyped(json, false);
}

export function UpdateEmailProviderUsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateEmailProviderUsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateEmailProviderUsResponseDataFromJSON(json['data']),
  };
}

export function UpdateEmailProviderUsResponseToJSON(value?: UpdateEmailProviderUsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateEmailProviderUsResponseDataToJSON(value.data),
  };
}

