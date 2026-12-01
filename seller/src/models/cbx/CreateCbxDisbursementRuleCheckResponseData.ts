import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxDisbursementRuleCheckResponseData {
  outcome: CreateCbxDisbursementRuleCheckResponseDataOutcomeEnum;
  fired: boolean;
  poolBaseUnits: string;
  thresholdBaseUnits: string;
  distributeBaseUnits: string;
  coverageBps?: number | null;
  campaignId?: string | null;
}

export enum CreateCbxDisbursementRuleCheckResponseDataOutcomeEnum {
  Coverage = 'coverage',
  Cadence = 'cadence',
  NoPrice = 'no_price',
  Inactive = 'inactive',
  Fired = 'fired',
  BelowThreshold = 'below_threshold',
  NoRecipients = 'no_recipients'
}

export function CreateCbxDisbursementRuleCheckResponseDataFromJSON(json: any): CreateCbxDisbursementRuleCheckResponseData {
  return CreateCbxDisbursementRuleCheckResponseDataFromJSONTyped(json, false);
}

export function CreateCbxDisbursementRuleCheckResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxDisbursementRuleCheckResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'outcome': json['outcome'],
    'fired': json['fired'],
    'poolBaseUnits': json['poolBaseUnits'],
    'thresholdBaseUnits': json['thresholdBaseUnits'],
    'distributeBaseUnits': json['distributeBaseUnits'],
    'coverageBps': !exists(json, 'coverageBps') ? undefined : json['coverageBps'],
    'campaignId': !exists(json, 'campaignId') ? undefined : json['campaignId'],
  };
}

export function CreateCbxDisbursementRuleCheckResponseDataToJSON(value?: CreateCbxDisbursementRuleCheckResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'outcome': value.outcome,
    'fired': value.fired,
    'poolBaseUnits': value.poolBaseUnits,
    'thresholdBaseUnits': value.thresholdBaseUnits,
    'distributeBaseUnits': value.distributeBaseUnits,
    'coverageBps': value.coverageBps,
    'campaignId': value.campaignId,
  };
}

