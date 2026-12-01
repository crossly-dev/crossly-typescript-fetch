import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxCampaignRequestEligibilityMinMetric {
  metric: CreateCbxCampaignRequestEligibilityMinMetricMetricEnum;
  value: number;
}

export enum CreateCbxCampaignRequestEligibilityMinMetricMetricEnum {
  AccrualsCount = 'accruals_count',
  AccruedCents = 'accrued_cents',
  SpendCount = 'spend_count',
  SpendBaseUnits = 'spend_base_units'
}

export function CreateCbxCampaignRequestEligibilityMinMetricFromJSON(json: any): CreateCbxCampaignRequestEligibilityMinMetric {
  return CreateCbxCampaignRequestEligibilityMinMetricFromJSONTyped(json, false);
}

export function CreateCbxCampaignRequestEligibilityMinMetricFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCampaignRequestEligibilityMinMetric {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'metric': json['metric'],
    'value': json['value'],
  };
}

export function CreateCbxCampaignRequestEligibilityMinMetricToJSON(value?: CreateCbxCampaignRequestEligibilityMinMetric | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'metric': value.metric,
    'value': value.value,
  };
}

