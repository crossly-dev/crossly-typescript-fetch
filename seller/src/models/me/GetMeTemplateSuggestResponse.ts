import { exists, mapValues } from '../../runtime.ts';
import {
  ListMeTemplatesItem,
  ListMeTemplatesItemFromJSON,
  ListMeTemplatesItemFromJSONTyped,
  ListMeTemplatesItemToJSON,
} from './ListMeTemplatesItem.ts';

export interface GetMeTemplateSuggestResponse {
  template: ListMeTemplatesItem;
}

export function GetMeTemplateSuggestResponseFromJSON(json: any): GetMeTemplateSuggestResponse {
  return GetMeTemplateSuggestResponseFromJSONTyped(json, false);
}

export function GetMeTemplateSuggestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMeTemplateSuggestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'template': ListMeTemplatesItemFromJSON(json['template']),
  };
}

export function GetMeTemplateSuggestResponseToJSON(value?: GetMeTemplateSuggestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'template': ListMeTemplatesItemToJSON(value.template),
  };
}

