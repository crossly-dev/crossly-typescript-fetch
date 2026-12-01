import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorkflowExpressionPreviewResponseDataOneOf1Error {
  message: string;
  source?: string | null;
  position?: number | null;
}

export function CreateWorkflowExpressionPreviewResponseDataOneOf1ErrorFromJSON(json: any): CreateWorkflowExpressionPreviewResponseDataOneOf1Error {
  return CreateWorkflowExpressionPreviewResponseDataOneOf1ErrorFromJSONTyped(json, false);
}

export function CreateWorkflowExpressionPreviewResponseDataOneOf1ErrorFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowExpressionPreviewResponseDataOneOf1Error {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'message': json['message'],
    'source': !exists(json, 'source') ? undefined : json['source'],
    'position': !exists(json, 'position') ? undefined : json['position'],
  };
}

export function CreateWorkflowExpressionPreviewResponseDataOneOf1ErrorToJSON(value?: CreateWorkflowExpressionPreviewResponseDataOneOf1Error | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'message': value.message,
    'source': value.source,
    'position': value.position,
  };
}

