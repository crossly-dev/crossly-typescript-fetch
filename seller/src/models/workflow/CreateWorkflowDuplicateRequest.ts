import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorkflowDuplicateRequest {
  /**
   * Name of the copy (default "<name> (copy)").
   */
  name?: string;
}

export function CreateWorkflowDuplicateRequestFromJSON(json: any): CreateWorkflowDuplicateRequest {
  return CreateWorkflowDuplicateRequestFromJSONTyped(json, false);
}

export function CreateWorkflowDuplicateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowDuplicateRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
  };
}

export function CreateWorkflowDuplicateRequestToJSON(value?: CreateWorkflowDuplicateRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
  };
}

