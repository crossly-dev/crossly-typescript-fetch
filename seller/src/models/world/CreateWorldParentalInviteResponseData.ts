import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldParentalInviteResponseData {
  code: string;
  expiresAt: string;
  acceptPath: string;
}

export function CreateWorldParentalInviteResponseDataFromJSON(json: any): CreateWorldParentalInviteResponseData {
  return CreateWorldParentalInviteResponseDataFromJSONTyped(json, false);
}

export function CreateWorldParentalInviteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldParentalInviteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'expiresAt': json['expiresAt'],
    'acceptPath': json['acceptPath'],
  };
}

export function CreateWorldParentalInviteResponseDataToJSON(value?: CreateWorldParentalInviteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'expiresAt': value.expiresAt,
    'acceptPath': value.acceptPath,
  };
}

