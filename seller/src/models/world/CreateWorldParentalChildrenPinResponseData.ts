import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldParentalChildrenPinResponseData {
  changed: boolean;
}

export function CreateWorldParentalChildrenPinResponseDataFromJSON(json: any): CreateWorldParentalChildrenPinResponseData {
  return CreateWorldParentalChildrenPinResponseDataFromJSONTyped(json, false);
}

export function CreateWorldParentalChildrenPinResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldParentalChildrenPinResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'changed': json['changed'],
  };
}

export function CreateWorldParentalChildrenPinResponseDataToJSON(value?: CreateWorldParentalChildrenPinResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'changed': value.changed,
  };
}

