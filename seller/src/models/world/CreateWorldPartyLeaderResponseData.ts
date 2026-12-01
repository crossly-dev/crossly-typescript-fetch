import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldPartyLeaderResponseData {
  leader: string;
}

export function CreateWorldPartyLeaderResponseDataFromJSON(json: any): CreateWorldPartyLeaderResponseData {
  return CreateWorldPartyLeaderResponseDataFromJSONTyped(json, false);
}

export function CreateWorldPartyLeaderResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyLeaderResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'leader': json['leader'],
  };
}

export function CreateWorldPartyLeaderResponseDataToJSON(value?: CreateWorldPartyLeaderResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'leader': value.leader,
  };
}

