import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldPartyKickResponseData {
  removed: string;
}

export function CreateWorldPartyKickResponseDataFromJSON(json: any): CreateWorldPartyKickResponseData {
  return CreateWorldPartyKickResponseDataFromJSONTyped(json, false);
}

export function CreateWorldPartyKickResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyKickResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'removed': json['removed'],
  };
}

export function CreateWorldPartyKickResponseDataToJSON(value?: CreateWorldPartyKickResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'removed': value.removed,
  };
}

