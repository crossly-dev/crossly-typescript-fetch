import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf8TotalsCost,
  GetWorldExperienceAnalyticResponseDataOneOf8TotalsCostFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf8TotalsCostFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf8TotalsCostToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf8TotalsCost.ts';

export interface GetWorldExperienceAnalyticResponseDataOneOf8Regions {
  cpuMinutes: number;
  egressGb: number;
  serverHours: number;
  playerHours: number;
  cost: GetWorldExperienceAnalyticResponseDataOneOf8TotalsCost;
  region: string;
}

export function GetWorldExperienceAnalyticResponseDataOneOf8RegionsFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf8Regions {
  return GetWorldExperienceAnalyticResponseDataOneOf8RegionsFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf8RegionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf8Regions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cpuMinutes': json['cpuMinutes'],
    'egressGb': json['egressGb'],
    'serverHours': json['serverHours'],
    'playerHours': json['playerHours'],
    'cost': GetWorldExperienceAnalyticResponseDataOneOf8TotalsCostFromJSON(json['cost']),
    'region': json['region'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf8RegionsToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf8Regions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cpuMinutes': value.cpuMinutes,
    'egressGb': value.egressGb,
    'serverHours': value.serverHours,
    'playerHours': value.playerHours,
    'cost': GetWorldExperienceAnalyticResponseDataOneOf8TotalsCostToJSON(value.cost),
    'region': value.region,
  };
}

