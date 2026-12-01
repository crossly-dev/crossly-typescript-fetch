import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldInteractiveResetRequest {
  instanceId: string;
}

export function CreateWorldInteractiveResetRequestFromJSON(json: any): CreateWorldInteractiveResetRequest {
  return CreateWorldInteractiveResetRequestFromJSONTyped(json, false);
}

export function CreateWorldInteractiveResetRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveResetRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'instanceId': json['instanceId'],
  };
}

export function CreateWorldInteractiveResetRequestToJSON(value?: CreateWorldInteractiveResetRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'instanceId': value.instanceId,
  };
}

