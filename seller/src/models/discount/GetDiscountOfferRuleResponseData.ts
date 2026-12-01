import { exists, mapValues } from '../../runtime.ts';
import {
  GetDiscountOfferRuleResponseDataRules,
  GetDiscountOfferRuleResponseDataRulesFromJSON,
  GetDiscountOfferRuleResponseDataRulesFromJSONTyped,
  GetDiscountOfferRuleResponseDataRulesToJSON,
} from './GetDiscountOfferRuleResponseDataRules.ts';
import {
  GetDiscountOfferRuleResponseDataWorkflows,
  GetDiscountOfferRuleResponseDataWorkflowsFromJSON,
  GetDiscountOfferRuleResponseDataWorkflowsFromJSONTyped,
  GetDiscountOfferRuleResponseDataWorkflowsToJSON,
} from './GetDiscountOfferRuleResponseDataWorkflows.ts';

export interface GetDiscountOfferRuleResponseData {
  rules: GetDiscountOfferRuleResponseDataRules;
  /**
   * One row per marketplace: whether its workflow runs, and which workflow it is (null = never saved).
   */
  workflows: Array<GetDiscountOfferRuleResponseDataWorkflows>;
  updatedAt?: string | null;
}

export function GetDiscountOfferRuleResponseDataFromJSON(json: any): GetDiscountOfferRuleResponseData {
  return GetDiscountOfferRuleResponseDataFromJSONTyped(json, false);
}

export function GetDiscountOfferRuleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountOfferRuleResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rules': GetDiscountOfferRuleResponseDataRulesFromJSON(json['rules']),
    'workflows': ((json['workflows'] as Array<any>).map(GetDiscountOfferRuleResponseDataWorkflowsFromJSON)),
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
  };
}

export function GetDiscountOfferRuleResponseDataToJSON(value?: GetDiscountOfferRuleResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rules': GetDiscountOfferRuleResponseDataRulesToJSON(value.rules),
    'workflows': ((value.workflows as Array<any>).map(GetDiscountOfferRuleResponseDataWorkflowsToJSON)),
    'updatedAt': value.updatedAt,
  };
}

