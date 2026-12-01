import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOf8TotalsCost {
  cpuUsd: number;
  egressUsd: number;
  serversUsd: number;
  totalUsd: number;
}

export function GetWorldExperienceAnalyticResponseDataOneOf8TotalsCostFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf8TotalsCost {
  return GetWorldExperienceAnalyticResponseDataOneOf8TotalsCostFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf8TotalsCostFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf8TotalsCost {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cpuUsd': json['cpuUsd'],
    'egressUsd': json['egressUsd'],
    'serversUsd': json['serversUsd'],
    'totalUsd': json['totalUsd'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf8TotalsCostToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf8TotalsCost | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cpuUsd': value.cpuUsd,
    'egressUsd': value.egressUsd,
    'serversUsd': value.serversUsd,
    'totalUsd': value.totalUsd,
  };
}

