import { exists, mapValues } from '../../runtime.ts';
export interface GetDiscountOfferRuleResponseDataWorkflows {
  platform: GetDiscountOfferRuleResponseDataWorkflowsPlatformEnum;
  workflowId?: string | null;
  active: boolean;
}

export enum GetDiscountOfferRuleResponseDataWorkflowsPlatformEnum {
  Ebay = 'ebay',
  Poshmark = 'poshmark',
  Mercari = 'mercari',
  Depop = 'depop',
  Grailed = 'grailed',
  Vestiaire = 'vestiaire',
  Crossly = 'crossly'
}

export function GetDiscountOfferRuleResponseDataWorkflowsFromJSON(json: any): GetDiscountOfferRuleResponseDataWorkflows {
  return GetDiscountOfferRuleResponseDataWorkflowsFromJSONTyped(json, false);
}

export function GetDiscountOfferRuleResponseDataWorkflowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountOfferRuleResponseDataWorkflows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'workflowId': !exists(json, 'workflowId') ? undefined : json['workflowId'],
    'active': json['active'],
  };
}

export function GetDiscountOfferRuleResponseDataWorkflowsToJSON(value?: GetDiscountOfferRuleResponseDataWorkflows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'workflowId': value.workflowId,
    'active': value.active,
  };
}

