import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorkflowRunOnRequestItems {
  json: { [key: string]: any; };
}

export function CreateWorkflowRunOnRequestItemsFromJSON(json: any): CreateWorkflowRunOnRequestItems {
  return CreateWorkflowRunOnRequestItemsFromJSONTyped(json, false);
}

export function CreateWorkflowRunOnRequestItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowRunOnRequestItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'json': json['json'],
  };
}

export function CreateWorkflowRunOnRequestItemsToJSON(value?: CreateWorkflowRunOnRequestItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'json': value.json,
  };
}

