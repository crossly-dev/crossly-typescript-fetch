import { exists, mapValues } from '../../runtime.ts';
import {
  GetPublicTemplateResponseTemplate,
  GetPublicTemplateResponseTemplateFromJSON,
  GetPublicTemplateResponseTemplateFromJSONTyped,
  GetPublicTemplateResponseTemplateToJSON,
} from './GetPublicTemplateResponseTemplate.ts';

export interface GetPublicTemplateResponse {
  template: GetPublicTemplateResponseTemplate;
}

export function GetPublicTemplateResponseFromJSON(json: any): GetPublicTemplateResponse {
  return GetPublicTemplateResponseFromJSONTyped(json, false);
}

export function GetPublicTemplateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPublicTemplateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'template': GetPublicTemplateResponseTemplateFromJSON(json['template']),
  };
}

export function GetPublicTemplateResponseToJSON(value?: GetPublicTemplateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'template': GetPublicTemplateResponseTemplateToJSON(value.template),
  };
}

