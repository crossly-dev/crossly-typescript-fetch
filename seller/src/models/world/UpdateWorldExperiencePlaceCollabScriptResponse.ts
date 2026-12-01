import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperiencePlaceCollabScriptsItem,
  ListWorldExperiencePlaceCollabScriptsItemFromJSON,
  ListWorldExperiencePlaceCollabScriptsItemFromJSONTyped,
  ListWorldExperiencePlaceCollabScriptsItemToJSON,
} from './ListWorldExperiencePlaceCollabScriptsItem.ts';

export interface UpdateWorldExperiencePlaceCollabScriptResponse {
  data: ListWorldExperiencePlaceCollabScriptsItem;
}

export function UpdateWorldExperiencePlaceCollabScriptResponseFromJSON(json: any): UpdateWorldExperiencePlaceCollabScriptResponse {
  return UpdateWorldExperiencePlaceCollabScriptResponseFromJSONTyped(json, false);
}

export function UpdateWorldExperiencePlaceCollabScriptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperiencePlaceCollabScriptResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldExperiencePlaceCollabScriptsItemFromJSON(json['data']),
  };
}

export function UpdateWorldExperiencePlaceCollabScriptResponseToJSON(value?: UpdateWorldExperiencePlaceCollabScriptResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldExperiencePlaceCollabScriptsItemToJSON(value.data),
  };
}

