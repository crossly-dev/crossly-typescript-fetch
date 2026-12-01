import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldPartyInviteAcceptResponseData {
  partyId: string;
}

export function CreateWorldPartyInviteAcceptResponseDataFromJSON(json: any): CreateWorldPartyInviteAcceptResponseData {
  return CreateWorldPartyInviteAcceptResponseDataFromJSONTyped(json, false);
}

export function CreateWorldPartyInviteAcceptResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyInviteAcceptResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'partyId': json['partyId'],
  };
}

export function CreateWorldPartyInviteAcceptResponseDataToJSON(value?: CreateWorldPartyInviteAcceptResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'partyId': value.partyId,
  };
}

