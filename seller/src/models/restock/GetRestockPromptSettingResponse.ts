import { exists, mapValues } from '../../runtime.ts';
export interface GetRestockPromptSettingResponse {
  autoRepublish: boolean;
}

export function GetRestockPromptSettingResponseFromJSON(json: any): GetRestockPromptSettingResponse {
  return GetRestockPromptSettingResponseFromJSONTyped(json, false);
}

export function GetRestockPromptSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRestockPromptSettingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'autoRepublish': json['autoRepublish'],
  };
}

export function GetRestockPromptSettingResponseToJSON(value?: GetRestockPromptSettingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'autoRepublish': value.autoRepublish,
  };
}

