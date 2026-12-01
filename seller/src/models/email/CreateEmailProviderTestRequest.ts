import { exists, mapValues } from '../../runtime.ts';
export interface CreateEmailProviderTestRequest {
  to: string;
}

export function CreateEmailProviderTestRequestFromJSON(json: any): CreateEmailProviderTestRequest {
  return CreateEmailProviderTestRequestFromJSONTyped(json, false);
}

export function CreateEmailProviderTestRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEmailProviderTestRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'to': json['to'],
  };
}

export function CreateEmailProviderTestRequestToJSON(value?: CreateEmailProviderTestRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'to': value.to,
  };
}

