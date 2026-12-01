import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorTemplateResponseData,
  GetCreatorTemplateResponseDataFromJSON,
  GetCreatorTemplateResponseDataFromJSONTyped,
  GetCreatorTemplateResponseDataToJSON,
} from './GetCreatorTemplateResponseData.ts';

export interface GetCreatorTemplateResponse {
  data: GetCreatorTemplateResponseData;
}

export function GetCreatorTemplateResponseFromJSON(json: any): GetCreatorTemplateResponse {
  return GetCreatorTemplateResponseFromJSONTyped(json, false);
}

export function GetCreatorTemplateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorTemplateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCreatorTemplateResponseDataFromJSON(json['data']),
  };
}

export function GetCreatorTemplateResponseToJSON(value?: GetCreatorTemplateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCreatorTemplateResponseDataToJSON(value.data),
  };
}

