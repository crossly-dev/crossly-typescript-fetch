import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldPartyLeaveResponseData {
  disbanded: boolean;
}

export function CreateWorldPartyLeaveResponseDataFromJSON(json: any): CreateWorldPartyLeaveResponseData {
  return CreateWorldPartyLeaveResponseDataFromJSONTyped(json, false);
}

export function CreateWorldPartyLeaveResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyLeaveResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'disbanded': json['disbanded'],
  };
}

export function CreateWorldPartyLeaveResponseDataToJSON(value?: CreateWorldPartyLeaveResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'disbanded': value.disbanded,
  };
}

