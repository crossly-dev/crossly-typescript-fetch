import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaceCollabOpResponseDataRejected {
  index: number;
  reason: CreateWorldExperiencePlaceCollabOpResponseDataRejectedReasonEnum;
  message: string;
}

export enum CreateWorldExperiencePlaceCollabOpResponseDataRejectedReasonEnum {
  Source = 'source',
  Service = 'service',
  Missing = 'missing',
  Invalid = 'invalid',
  Cycle = 'cycle',
  Forbidden = 'forbidden',
  ParentMissing = 'parent_missing',
  IdTaken = 'id_taken'
}

export function CreateWorldExperiencePlaceCollabOpResponseDataRejectedFromJSON(json: any): CreateWorldExperiencePlaceCollabOpResponseDataRejected {
  return CreateWorldExperiencePlaceCollabOpResponseDataRejectedFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceCollabOpResponseDataRejectedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceCollabOpResponseDataRejected {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'index': json['index'],
    'reason': json['reason'],
    'message': json['message'],
  };
}

export function CreateWorldExperiencePlaceCollabOpResponseDataRejectedToJSON(value?: CreateWorldExperiencePlaceCollabOpResponseDataRejected | null): any {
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

