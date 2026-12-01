import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldAttendantTestChatRequest {
  message: string;
  sceneId?: string | null;
}

export function CreateWorldAttendantTestChatRequestFromJSON(json: any): CreateWorldAttendantTestChatRequest {
  return CreateWorldAttendantTestChatRequestFromJSONTyped(json, false);
}

export function CreateWorldAttendantTestChatRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAttendantTestChatRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'message': json['message'],
    'sceneId': !exists(json, 'sceneId') ? undefined : json['sceneId'],
  };
}

export function CreateWorldAttendantTestChatRequestToJSON(value?: CreateWorldAttendantTestChatRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'message': value.message,
    'sceneId': value.sceneId,
  };
}

