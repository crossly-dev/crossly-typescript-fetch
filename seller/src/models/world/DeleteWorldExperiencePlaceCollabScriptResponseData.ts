import { exists, mapValues } from '../../runtime.ts';
export interface DeleteWorldExperiencePlaceCollabScriptResponseData {
  discarded: boolean;
}

export function DeleteWorldExperiencePlaceCollabScriptResponseDataFromJSON(json: any): DeleteWorldExperiencePlaceCollabScriptResponseData {
  return DeleteWorldExperiencePlaceCollabScriptResponseDataFromJSONTyped(json, false);
}

export function DeleteWorldExperiencePlaceCollabScriptResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldExperiencePlaceCollabScriptResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'discarded': json['discarded'],
  };
}

export function DeleteWorldExperiencePlaceCollabScriptResponseDataToJSON(value?: DeleteWorldExperiencePlaceCollabScriptResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'discarded': value.discarded,
  };
}

