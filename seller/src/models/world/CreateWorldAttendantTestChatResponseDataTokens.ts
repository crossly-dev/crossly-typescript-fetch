import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldAttendantTestChatResponseDataTokens {
  _in: number;
  out: number;
}

export function CreateWorldAttendantTestChatResponseDataTokensFromJSON(json: any): CreateWorldAttendantTestChatResponseDataTokens {
  return CreateWorldAttendantTestChatResponseDataTokensFromJSONTyped(json, false);
}

export function CreateWorldAttendantTestChatResponseDataTokensFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAttendantTestChatResponseDataTokens {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    '_in': json['in'],
    'out': json['out'],
  };
}

export function CreateWorldAttendantTestChatResponseDataTokensToJSON(value?: CreateWorldAttendantTestChatResponseDataTokens | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'in': value._in,
    'out': value.out,
  };
}

