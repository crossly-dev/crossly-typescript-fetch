import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorItemTemplateResponseData,
  GetCreatorItemTemplateResponseDataFromJSON,
  GetCreatorItemTemplateResponseDataFromJSONTyped,
  GetCreatorItemTemplateResponseDataToJSON,
} from './GetCreatorItemTemplateResponseData.ts';

export interface GetCreatorItemTemplateResponse {
  data: GetCreatorItemTemplateResponseData;
}

export function GetCreatorItemTemplateResponseFromJSON(json: any): GetCreatorItemTemplateResponse {
  return GetCreatorItemTemplateResponseFromJSONTyped(json, false);
}

export function GetCreatorItemTemplateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorItemTemplateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCreatorItemTemplateResponseDataFromJSON(json['data']),
  };
}

export function GetCreatorItemTemplateResponseToJSON(value?: GetCreatorItemTemplateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCreatorItemTemplateResponseDataToJSON(value.data),
  };
}

