import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceActivityRevertResponseDataRejected {
  index: number;
  reason: string;
  message: string;
}

export function CreateWorldExperienceActivityRevertResponseDataRejectedFromJSON(json: any): CreateWorldExperienceActivityRevertResponseDataRejected {
  return CreateWorldExperienceActivityRevertResponseDataRejectedFromJSONTyped(json, false);
}

export function CreateWorldExperienceActivityRevertResponseDataRejectedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceActivityRevertResponseDataRejected {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'index': json['index'],
    'reason': json['reason'],
    'message': json['message'],
  };
}

export function CreateWorldExperienceActivityRevertResponseDataRejectedToJSON(value?: CreateWorldExperienceActivityRevertResponseDataRejected | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'index': value.index,
    'reason': value.reason,
    'message': value.message,
  };
}

