import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorkflowCatalogResponseDataConditionOperators,
  GetWorkflowCatalogResponseDataConditionOperatorsFromJSON,
  GetWorkflowCatalogResponseDataConditionOperatorsFromJSONTyped,
  GetWorkflowCatalogResponseDataConditionOperatorsToJSON,
} from './GetWorkflowCatalogResponseDataConditionOperators.ts';
import {
  GetWorkflowCatalogResponseDataExpressionHelpers,
  GetWorkflowCatalogResponseDataExpressionHelpersFromJSON,
  GetWorkflowCatalogResponseDataExpressionHelpersFromJSONTyped,
  GetWorkflowCatalogResponseDataExpressionHelpersToJSON,
} from './GetWorkflowCatalogResponseDataExpressionHelpers.ts';
import {
  GetWorkflowCatalogResponseDataNodes,
  GetWorkflowCatalogResponseDataNodesFromJSON,
  GetWorkflowCatalogResponseDataNodesFromJSONTyped,
  GetWorkflowCatalogResponseDataNodesToJSON,
} from './GetWorkflowCatalogResponseDataNodes.ts';

export interface GetWorkflowCatalogResponseData {
  nodes: Array<GetWorkflowCatalogResponseDataNodes>;
  capabilities: { [key: string]: any; };
  connectedPlatforms: Array<string>;
  expressionHelpers: Array<GetWorkflowCatalogResponseDataExpressionHelpers>;
  expressionBindings: Array<GetWorkflowCatalogResponseDataExpressionHelpers>;
  conditionOperators: Array<GetWorkflowCatalogResponseDataConditionOperators>;
}

export function GetWorkflowCatalogResponseDataFromJSON(json: any): GetWorkflowCatalogResponseData {
  return GetWorkflowCatalogResponseDataFromJSONTyped(json, false);
}

export function GetWorkflowCatalogResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowCatalogResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'nodes': ((json['nodes'] as Array<any>).map(GetWorkflowCatalogResponseDataNodesFromJSON)),
    'capabilities': json['capabilities'],
    'connectedPlatforms': json['connectedPlatforms'],
    'expressionHelpers': ((json['expressionHelpers'] as Array<any>).map(GetWorkflowCatalogResponseDataExpressionHelpersFromJSON)),
    'expressionBindings': ((json['expressionBindings'] as Array<any>).map(GetWorkflowCatalogResponseDataExpressionHelpersFromJSON)),
    'conditionOperators': ((json['conditionOperators'] as Array<any>).map(GetWorkflowCatalogResponseDataConditionOperatorsFromJSON)),
  };
}

export function GetWorkflowCatalogResponseDataToJSON(value?: GetWorkflowCatalogResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'nodes': ((value.nodes as Array<any>).map(GetWorkflowCatalogResponseDataNodesToJSON)),
    'capabilities': value.capabilities,
    'connectedPlatforms': value.connectedPlatforms,
    'expressionHelpers': ((value.expressionHelpers as Array<any>).map(GetWorkflowCatalogResponseDataExpressionHelpersToJSON)),
    'expressionBindings': ((value.expressionBindings as Array<any>).map(GetWorkflowCatalogResponseDataExpressionHelpersToJSON)),
    'conditionOperators': ((value.conditionOperators as Array<any>).map(GetWorkflowCatalogResponseDataConditionOperatorsToJSON)),
  };
}

