import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorkflowExpressionPreviewResponseDataOneOf1Error,
  CreateWorkflowExpressionPreviewResponseDataOneOf1ErrorFromJSON,
  CreateWorkflowExpressionPreviewResponseDataOneOf1ErrorFromJSONTyped,
  CreateWorkflowExpressionPreviewResponseDataOneOf1ErrorToJSON,
} from './CreateWorkflowExpressionPreviewResponseDataOneOf1Error.ts';

export interface CreateWorkflowExpressionPreviewResponseData {
  ok: boolean;
  type?: string;
  error?: CreateWorkflowExpressionPreviewResponseDataOneOf1Error;
}

export function CreateWorkflowExpressionPreviewResponseDataFromJSON(json: any): CreateWorkflowExpressionPreviewResponseData {
  return CreateWorkflowExpressionPreviewResponseDataFromJSONTyped(json, false);
}

export function CreateWorkflowExpressionPreviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowExpressionPreviewResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'type': !exists(json, 'type') ? undefined : json['type'],
    'error': !exists(json, 'error') ? undefined : CreateWorkflowExpressionPreviewResponseDataOneOf1ErrorFromJSON(json['error']),
  };
}

export function CreateWorkflowExpressionPreviewResponseDataToJSON(value?: CreateWorkflowExpressionPreviewResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'type': value.type,
    'error': CreateWorkflowExpressionPreviewResponseDataOneOf1ErrorToJSON(value.error),
  };
}

