import { exists, mapValues } from '../../runtime.ts';
import {
  GetEventPolicyResponseDataMatrix,
  GetEventPolicyResponseDataMatrixFromJSON,
  GetEventPolicyResponseDataMatrixFromJSONTyped,
  GetEventPolicyResponseDataMatrixToJSON,
} from './GetEventPolicyResponseDataMatrix.ts';
import {
  GetEventPolicyResponseDataPlatforms,
  GetEventPolicyResponseDataPlatformsFromJSON,
  GetEventPolicyResponseDataPlatformsFromJSONTyped,
  GetEventPolicyResponseDataPlatformsToJSON,
} from './GetEventPolicyResponseDataPlatforms.ts';
import {
  GetEventPolicyResponseDataRules,
  GetEventPolicyResponseDataRulesFromJSON,
  GetEventPolicyResponseDataRulesFromJSONTyped,
  GetEventPolicyResponseDataRulesToJSON,
} from './GetEventPolicyResponseDataRules.ts';
import {
  ListIntegrationQuickbookTaxCodesItem,
  ListIntegrationQuickbookTaxCodesItemFromJSON,
  ListIntegrationQuickbookTaxCodesItemFromJSONTyped,
  ListIntegrationQuickbookTaxCodesItemToJSON,
} from '../integration/ListIntegrationQuickbookTaxCodesItem.ts';

export interface GetEventPolicyResponseData {
  matrix: Array<GetEventPolicyResponseDataMatrix>;
  rules: Array<GetEventPolicyResponseDataRules>;
  platforms: Array<GetEventPolicyResponseDataPlatforms>;
  apps: Array<ListIntegrationQuickbookTaxCodesItem>;
}

export function GetEventPolicyResponseDataFromJSON(json: any): GetEventPolicyResponseData {
  return GetEventPolicyResponseDataFromJSONTyped(json, false);
}

export function GetEventPolicyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEventPolicyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'matrix': ((json['matrix'] as Array<any>).map(GetEventPolicyResponseDataMatrixFromJSON)),
    'rules': ((json['rules'] as Array<any>).map(GetEventPolicyResponseDataRulesFromJSON)),
    'platforms': ((json['platforms'] as Array<any>).map(GetEventPolicyResponseDataPlatformsFromJSON)),
    'apps': ((json['apps'] as Array<any>).map(ListIntegrationQuickbookTaxCodesItemFromJSON)),
  };
}

export function GetEventPolicyResponseDataToJSON(value?: GetEventPolicyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'matrix': ((value.matrix as Array<any>).map(GetEventPolicyResponseDataMatrixToJSON)),
    'rules': ((value.rules as Array<any>).map(GetEventPolicyResponseDataRulesToJSON)),
    'platforms': ((value.platforms as Array<any>).map(GetEventPolicyResponseDataPlatformsToJSON)),
    'apps': ((value.apps as Array<any>).map(ListIntegrationQuickbookTaxCodesItemToJSON)),
  };
}

