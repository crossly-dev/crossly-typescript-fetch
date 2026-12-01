import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf8TotalsCost,
  GetWorldExperienceAnalyticResponseDataOneOf8TotalsCostFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf8TotalsCostFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf8TotalsCostToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf8TotalsCost.ts';

export interface GetWorldExperienceAnalyticResponseDataOneOf8Series {
  cpuMinutes: number;
  egressGb: number;
  serverHours: number;
  playerHours: number;
  cost: GetWorldExperienceAnalyticResponseDataOneOf8TotalsCost;
  day: string;
}

export function GetWorldExperienceAnalyticResponseDataOneOf8SeriesFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf8Series {
  return GetWorldExperienceAnalyticResponseDataOneOf8SeriesFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf8SeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf8Series {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cpuMinutes': json['cpuMinutes'],
    'egressGb': json['egressGb'],
    'serverHours': json['serverHours'],
    'playerHours': json['playerHours'],
    'cost': GetWorldExperienceAnalyticResponseDataOneOf8TotalsCostFromJSON(json['cost']),
    'day': json['day'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf8SeriesToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf8Series | null): any {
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
    'day': value.day,
  };
}

