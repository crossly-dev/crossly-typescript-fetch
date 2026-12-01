import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldQuestPinResponseData {
  wearing?: string | null;
}

export function UpdateWorldQuestPinResponseDataFromJSON(json: any): UpdateWorldQuestPinResponseData {
  return UpdateWorldQuestPinResponseDataFromJSONTyped(json, false);
}

export function UpdateWorldQuestPinResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldQuestPinResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'wearing': !exists(json, 'wearing') ? undefined : json['wearing'],
  };
}

export function UpdateWorldQuestPinResponseDataToJSON(value?: UpdateWorldQuestPinResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'wearing': value.wearing,
  };
}

