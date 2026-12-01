import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerPreferenceResponseData,
  GetBuyerPreferenceResponseDataFromJSON,
  GetBuyerPreferenceResponseDataFromJSONTyped,
  GetBuyerPreferenceResponseDataToJSON,
} from './GetBuyerPreferenceResponseData.ts';

export interface GetBuyerPreferenceResponse {
  data: GetBuyerPreferenceResponseData;
}

export function GetBuyerPreferenceResponseFromJSON(json: any): GetBuyerPreferenceResponse {
  return GetBuyerPreferenceResponseFromJSONTyped(json, false);
}

export function GetBuyerPreferenceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPreferenceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerPreferenceResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerPreferenceResponseToJSON(value?: GetBuyerPreferenceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerPreferenceResponseDataToJSON(value.data),
  };
}

