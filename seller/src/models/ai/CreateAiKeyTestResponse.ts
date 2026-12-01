import { exists, mapValues } from '../../runtime.ts';
export interface CreateAiKeyTestResponse {
  ok: boolean;
  message: string;
}

export function CreateAiKeyTestResponseFromJSON(json: any): CreateAiKeyTestResponse {
  return CreateAiKeyTestResponseFromJSONTyped(json, false);
}

export function CreateAiKeyTestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiKeyTestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'message': json['message'],
  };
}

export function CreateAiKeyTestResponseToJSON(value?: CreateAiKeyTestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'message': value.message,
  };
}

