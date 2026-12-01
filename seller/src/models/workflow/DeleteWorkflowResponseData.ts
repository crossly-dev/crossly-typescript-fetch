import { exists, mapValues } from '../../runtime.ts';
export interface DeleteWorkflowResponseData {
  id: string;
  deleted: boolean;
  cancelledRuns: number;
}

export function DeleteWorkflowResponseDataFromJSON(json: any): DeleteWorkflowResponseData {
  return DeleteWorkflowResponseDataFromJSONTyped(json, false);
}

export function DeleteWorkflowResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorkflowResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'deleted': json['deleted'],
    'cancelledRuns': json['cancelledRuns'],
  };
}

export function DeleteWorkflowResponseDataToJSON(value?: DeleteWorkflowResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'deleted': value.deleted,
    'cancelledRuns': value.cancelledRuns,
  };
}

