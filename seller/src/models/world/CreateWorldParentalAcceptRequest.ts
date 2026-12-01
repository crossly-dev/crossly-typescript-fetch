import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldParentalAcceptRequest {
  code: string;
  pin: string;
}

export function CreateWorldParentalAcceptRequestFromJSON(json: any): CreateWorldParentalAcceptRequest {
  return CreateWorldParentalAcceptRequestFromJSONTyped(json, false);
}

export function CreateWorldParentalAcceptRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldParentalAcceptRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'pin': json['pin'],
  };
}

export function CreateWorldParentalAcceptRequestToJSON(value?: CreateWorldParentalAcceptRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'pin': value.pin,
  };
}

