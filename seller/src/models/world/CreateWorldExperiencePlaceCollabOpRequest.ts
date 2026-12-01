import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaceCollabOpRequest {
  ops: Array<any>;
  batch?: string;
  baseSeq?: number;
}

export function CreateWorldExperiencePlaceCollabOpRequestFromJSON(json: any): CreateWorldExperiencePlaceCollabOpRequest {
  return CreateWorldExperiencePlaceCollabOpRequestFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceCollabOpRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceCollabOpRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ops': json['ops'],
    'batch': !exists(json, 'batch') ? undefined : json['batch'],
    'baseSeq': !exists(json, 'baseSeq') ? undefined : json['baseSeq'],
  };
}

export function CreateWorldExperiencePlaceCollabOpRequestToJSON(value?: CreateWorldExperiencePlaceCollabOpRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ops': value.ops,
    'batch': value.batch,
    'baseSeq': value.baseSeq,
  };
}

