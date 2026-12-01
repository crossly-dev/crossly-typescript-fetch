import { exists, mapValues } from '../../runtime.ts';
import {
  GetEmailEventPreviewResponseData,
  GetEmailEventPreviewResponseDataFromJSON,
  GetEmailEventPreviewResponseDataFromJSONTyped,
  GetEmailEventPreviewResponseDataToJSON,
} from './GetEmailEventPreviewResponseData.ts';

export interface GetEmailEventPreviewResponse {
  data: GetEmailEventPreviewResponseData;
}

export function GetEmailEventPreviewResponseFromJSON(json: any): GetEmailEventPreviewResponse {
  return GetEmailEventPreviewResponseFromJSONTyped(json, false);
}

export function GetEmailEventPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEmailEventPreviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetEmailEventPreviewResponseDataFromJSON(json['data']),
  };
}

export function GetEmailEventPreviewResponseToJSON(value?: GetEmailEventPreviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetEmailEventPreviewResponseDataToJSON(value.data),
  };
}

