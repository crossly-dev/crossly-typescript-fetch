import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf8TotalsCost,
  GetWorldExperienceAnalyticResponseDataOneOf8TotalsCostFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf8TotalsCostFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf8TotalsCostToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf8TotalsCost.ts';

export interface GetWorldExperienceAnalyticResponseDataOneOf8Totals {
  costPerPlayerHourUsd?: number | null;
  cpuMinutes: number;
  egressGb: number;
  serverHours: number;
  playerHours: number;
  cost: GetWorldExperienceAnalyticResponseDataOneOf8TotalsCost;
}

export function GetWorldExperienceAnalyticResponseDataOneOf8TotalsFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf8Totals {
  return GetWorldExperienceAnalyticResponseDataOneOf8TotalsFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf8TotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf8Totals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'costPerPlayerHourUsd': !exists(json, 'costPerPlayerHourUsd') ? undefined : json['costPerPlayerHourUsd'],
    'cpuMinutes': json['cpuMinutes'],
    'egressGb': json['egressGb'],
    'serverHours': json['serverHours'],
    'playerHours': json['playerHours'],
    'cost': GetWorldExperienceAnalyticResponseDataOneOf8TotalsCostFromJSON(json['cost']),
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf8TotalsToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf8Totals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'costPerPlayerHourUsd': value.costPerPlayerHourUsd,
    'cpuMinutes': value.cpuMinutes,
    'egressGb': value.egressGb,
    'serverHours': value.serverHours,
    'playerHours': value.playerHours,
    'cost': GetWorldExperienceAnalyticResponseDataOneOf8TotalsCostToJSON(value.cost),
  };
}

