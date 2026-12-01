import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldCollaborationDeclineResponseData {
  declined: boolean;
}

export function CreateWorldCollaborationDeclineResponseDataFromJSON(json: any): CreateWorldCollaborationDeclineResponseData {
  return CreateWorldCollaborationDeclineResponseDataFromJSONTyped(json, false);
}

export function CreateWorldCollaborationDeclineResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldCollaborationDeclineResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'declined': json['declined'],
  };
}

export function CreateWorldCollaborationDeclineResponseDataToJSON(value?: CreateWorldCollaborationDeclineResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'declined': value.declined,
  };
}

