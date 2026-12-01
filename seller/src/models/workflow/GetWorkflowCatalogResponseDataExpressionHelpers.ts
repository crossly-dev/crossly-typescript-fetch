import { exists, mapValues } from '../../runtime.ts';
export interface GetWorkflowCatalogResponseDataExpressionHelpers {
  name: string;
  signature: string;
  description: string;
  example: string;
}

export function GetWorkflowCatalogResponseDataExpressionHelpersFromJSON(json: any): GetWorkflowCatalogResponseDataExpressionHelpers {
  return GetWorkflowCatalogResponseDataExpressionHelpersFromJSONTyped(json, false);
}

export function GetWorkflowCatalogResponseDataExpressionHelpersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowCatalogResponseDataExpressionHelpers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'signature': json['signature'],
    'description': json['description'],
    'example': json['example'],
  };
}

export function GetWorkflowCatalogResponseDataExpressionHelpersToJSON(value?: GetWorkflowCatalogResponseDataExpressionHelpers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'signature': value.signature,
    'description': value.description,
    'example': value.example,
  };
}

