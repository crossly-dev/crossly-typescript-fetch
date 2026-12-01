import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceExperimentResponseDataMetrics {
  metric: string;
  binary: boolean;
  variants: Array<{ [key: string]: any; }>;
}

export function GetWorldExperienceExperimentResponseDataMetricsFromJSON(json: any): GetWorldExperienceExperimentResponseDataMetrics {
  return GetWorldExperienceExperimentResponseDataMetricsFromJSONTyped(json, false);
}

export function GetWorldExperienceExperimentResponseDataMetricsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceExperimentResponseDataMetrics {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'metric': json['metric'],
    'binary': json['binary'],
    'variants': json['variants'],
  };
}

export function GetWorldExperienceExperimentResponseDataMetricsToJSON(value?: GetWorldExperienceExperimentResponseDataMetrics | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'metric': value.metric,
    'binary': value.binary,
    'variants': value.variants,
  };
}

