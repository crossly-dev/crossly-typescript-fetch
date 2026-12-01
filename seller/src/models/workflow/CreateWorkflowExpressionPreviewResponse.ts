import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorkflowExpressionPreviewResponseData,
  CreateWorkflowExpressionPreviewResponseDataFromJSON,
  CreateWorkflowExpressionPreviewResponseDataFromJSONTyped,
  CreateWorkflowExpressionPreviewResponseDataToJSON,
} from './CreateWorkflowExpressionPreviewResponseData.ts';

export interface CreateWorkflowExpressionPreviewResponse {
  data: CreateWorkflowExpressionPreviewResponseData;
}

export function CreateWorkflowExpressionPreviewResponseFromJSON(json: any): CreateWorkflowExpressionPreviewResponse {
  return CreateWorkflowExpressionPreviewResponseFromJSONTyped(json, false);
}

export function CreateWorkflowExpressionPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowExpressionPreviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorkflowExpressionPreviewResponseDataFromJSON(json['data']),
  };
}

export function CreateWorkflowExpressionPreviewResponseToJSON(value?: CreateWorkflowExpressionPreviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorkflowExpressionPreviewResponseDataToJSON(value.data),
  };
}

