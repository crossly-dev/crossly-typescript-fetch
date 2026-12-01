import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxCampaignRequestWeighting {
  metric: CreateCbxCampaignRequestWeightingMetricEnum;
  mode?: CreateCbxCampaignRequestWeightingModeEnum;
  capPerSubject?: number;
}

export enum CreateCbxCampaignRequestWeightingMetricEnum {
  AccrualsCount = 'accruals_count',
  AccruedCents = 'accrued_cents',
  SpendCount = 'spend_count',
  SpendBaseUnits = 'spend_base_units'
}/**
*/
export enum CreateCbxCampaignRequestWeightingModeEnum {
  Equal = 'equal',
  Proportional = 'proportional'
}

export function CreateCbxCampaignRequestWeightingFromJSON(json: any): CreateCbxCampaignRequestWeighting {
  return CreateCbxCampaignRequestWeightingFromJSONTyped(json, false);
}

export function CreateCbxCampaignRequestWeightingFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCampaignRequestWeighting {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'metric': json['metric'],
    'mode': !exists(json, 'mode') ? undefined : json['mode'],
    'capPerSubject': !exists(json, 'capPerSubject') ? undefined : json['capPerSubject'],
  };
}

export function CreateCbxCampaignRequestWeightingToJSON(value?: CreateCbxCampaignRequestWeighting | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'metric': value.metric,
    'mode': value.mode,
    'capPerSubject': value.capPerSubject,
  };
}

