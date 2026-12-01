import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaceAssistantApplyRequest {
  changes: Array<any>;
  batch?: string;
}

export function CreateWorldExperiencePlaceAssistantApplyRequestFromJSON(json: any): CreateWorldExperiencePlaceAssistantApplyRequest {
  return CreateWorldExperiencePlaceAssistantApplyRequestFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceAssistantApplyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceAssistantApplyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'changes': json['changes'],
    'batch': !exists(json, 'batch') ? undefined : json['batch'],
  };
}

export function CreateWorldExperiencePlaceAssistantApplyRequestToJSON(value?: CreateWorldExperiencePlaceAssistantApplyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'changes': value.changes,
    'batch': value.batch,
  };
}

