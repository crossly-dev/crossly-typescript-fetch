import { exists, mapValues } from '../../runtime.ts';
export interface CreateAiKeyResponseTest {
  ok: boolean;
  message: string;
}

export function CreateAiKeyResponseTestFromJSON(json: any): CreateAiKeyResponseTest {
  return CreateAiKeyResponseTestFromJSONTyped(json, false);
}

export function CreateAiKeyResponseTestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiKeyResponseTest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'message': json['message'],
  };
}

export function CreateAiKeyResponseTestToJSON(value?: CreateAiKeyResponseTest | null): any {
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

