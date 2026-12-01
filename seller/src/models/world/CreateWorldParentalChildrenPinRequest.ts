import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldParentalChildrenPinRequest {
  pin: string;
  newPin: string;
}

export function CreateWorldParentalChildrenPinRequestFromJSON(json: any): CreateWorldParentalChildrenPinRequest {
  return CreateWorldParentalChildrenPinRequestFromJSONTyped(json, false);
}

export function CreateWorldParentalChildrenPinRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldParentalChildrenPinRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pin': json['pin'],
    'newPin': json['newPin'],
  };
}

export function CreateWorldParentalChildrenPinRequestToJSON(value?: CreateWorldParentalChildrenPinRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pin': value.pin,
    'newPin': value.newPin,
  };
}

