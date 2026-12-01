import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldGameTemplateResponseData,
  GetWorldGameTemplateResponseDataFromJSON,
  GetWorldGameTemplateResponseDataFromJSONTyped,
  GetWorldGameTemplateResponseDataToJSON,
} from './GetWorldGameTemplateResponseData.ts';

export interface GetWorldGameTemplateResponse {
  data: GetWorldGameTemplateResponseData;
}

export function GetWorldGameTemplateResponseFromJSON(json: any): GetWorldGameTemplateResponse {
  return GetWorldGameTemplateResponseFromJSONTyped(json, false);
}

export function GetWorldGameTemplateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameTemplateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldGameTemplateResponseDataFromJSON(json['data']),
  };
}

export function GetWorldGameTemplateResponseToJSON(value?: GetWorldGameTemplateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldGameTemplateResponseDataToJSON(value.data),
  };
}

