import { exists, mapValues } from '../../runtime.ts';
export interface GetWorkflowRunNodeItemError {
  message: string;
  code?: string | null;
  itemIndex?: number | null;
}

export function GetWorkflowRunNodeItemErrorFromJSON(json: any): GetWorkflowRunNodeItemError {
  return GetWorkflowRunNodeItemErrorFromJSONTyped(json, false);
}

export function GetWorkflowRunNodeItemErrorFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowRunNodeItemError {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'message': json['message'],
    'code': !exists(json, 'code') ? undefined : json['code'],
    'itemIndex': !exists(json, 'itemIndex') ? undefined : json['itemIndex'],
  };
}

export function GetWorkflowRunNodeItemErrorToJSON(value?: GetWorkflowRunNodeItemError | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'message': value.message,
    'code': value.code,
    'itemIndex': value.itemIndex,
  };
}

