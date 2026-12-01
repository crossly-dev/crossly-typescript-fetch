import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOf8Prices {
  cpuHourUsd: number;
  egressGbUsd: number;
  serverHourUsd: number;
}

export function GetWorldExperienceAnalyticResponseDataOneOf8PricesFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf8Prices {
  return GetWorldExperienceAnalyticResponseDataOneOf8PricesFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf8PricesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf8Prices {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cpuHourUsd': json['cpuHourUsd'],
    'egressGbUsd': json['egressGbUsd'],
    'serverHourUsd': json['serverHourUsd'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf8PricesToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf8Prices | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cpuHourUsd': value.cpuHourUsd,
    'egressGbUsd': value.egressGbUsd,
    'serverHourUsd': value.serverHourUsd,
  };
}

