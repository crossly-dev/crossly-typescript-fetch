import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldMatureVerifyRequest {
  returnPath?: string;
}

export function CreateWorldMatureVerifyRequestFromJSON(json: any): CreateWorldMatureVerifyRequest {
  return CreateWorldMatureVerifyRequestFromJSONTyped(json, false);
}

export function CreateWorldMatureVerifyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMatureVerifyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'returnPath': !exists(json, 'returnPath') ? undefined : json['returnPath'],
  };
}

export function CreateWorldMatureVerifyRequestToJSON(value?: CreateWorldMatureVerifyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'returnPath': value.returnPath,
  };
}

