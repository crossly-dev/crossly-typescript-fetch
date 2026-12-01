import { exists, mapValues } from '../../runtime.ts';
import {
  GetBrandingEventResponseData,
  GetBrandingEventResponseDataFromJSON,
  GetBrandingEventResponseDataFromJSONTyped,
  GetBrandingEventResponseDataToJSON,
} from './GetBrandingEventResponseData.ts';

export interface GetBrandingEventResponse {
  data: GetBrandingEventResponseData;
}

export function GetBrandingEventResponseFromJSON(json: any): GetBrandingEventResponse {
  return GetBrandingEventResponseFromJSONTyped(json, false);
}

export function GetBrandingEventResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingEventResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBrandingEventResponseDataFromJSON(json['data']),
  };
}

export function GetBrandingEventResponseToJSON(value?: GetBrandingEventResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBrandingEventResponseDataToJSON(value.data),
  };
}

