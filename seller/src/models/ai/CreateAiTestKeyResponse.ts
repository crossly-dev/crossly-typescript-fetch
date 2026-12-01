import { exists, mapValues } from '../../runtime.ts';
export interface CreateAiTestKeyResponse {
  valid: boolean;
  message: string;
}

export function CreateAiTestKeyResponseFromJSON(json: any): CreateAiTestKeyResponse {
  return CreateAiTestKeyResponseFromJSONTyped(json, false);
}

export function CreateAiTestKeyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiTestKeyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'valid': json['valid'],
    'message': json['message'],
  };
}

export function CreateAiTestKeyResponseToJSON(value?: CreateAiTestKeyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'valid': value.valid,
    'message': value.message,
  };
}

