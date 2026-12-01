import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorkflowVersionRestoreRequest {
  version?: number;
}

export function CreateWorkflowVersionRestoreRequestFromJSON(json: any): CreateWorkflowVersionRestoreRequest {
  return CreateWorkflowVersionRestoreRequestFromJSONTyped(json, false);
}

export function CreateWorkflowVersionRestoreRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowVersionRestoreRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': !exists(json, 'version') ? undefined : json['version'],
  };
}

export function CreateWorkflowVersionRestoreRequestToJSON(value?: CreateWorkflowVersionRestoreRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
  };
}

