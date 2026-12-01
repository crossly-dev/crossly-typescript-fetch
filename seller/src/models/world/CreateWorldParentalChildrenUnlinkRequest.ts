import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldParentalChildrenUnlinkRequest {
  pin: string;
}

export function CreateWorldParentalChildrenUnlinkRequestFromJSON(json: any): CreateWorldParentalChildrenUnlinkRequest {
  return CreateWorldParentalChildrenUnlinkRequestFromJSONTyped(json, false);
}

export function CreateWorldParentalChildrenUnlinkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldParentalChildrenUnlinkRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pin': json['pin'],
  };
}

export function CreateWorldParentalChildrenUnlinkRequestToJSON(value?: CreateWorldParentalChildrenUnlinkRequest | null): any {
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

