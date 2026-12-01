import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldQuestPinRequest {
  pin: string | null;
}

export function UpdateWorldQuestPinRequestFromJSON(json: any): UpdateWorldQuestPinRequest {
  return UpdateWorldQuestPinRequestFromJSONTyped(json, false);
}

export function UpdateWorldQuestPinRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldQuestPinRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pin': json['pin'],
  };
}

export function UpdateWorldQuestPinRequestToJSON(value?: UpdateWorldQuestPinRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pin': value.pin,
  };
}

