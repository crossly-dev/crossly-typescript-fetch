import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOf6ClientFps {
  device: string;
  platform: string;
  reports: number;
  loadMs?: number | null;
  buckets: Array<{ [key: string]: any; }>;
}

export function GetWorldExperienceAnalyticResponseDataOneOf6ClientFpsFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf6ClientFps {
  return GetWorldExperienceAnalyticResponseDataOneOf6ClientFpsFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf6ClientFpsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf6ClientFps {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'device': json['device'],
    'platform': json['platform'],
    'reports': json['reports'],
    'loadMs': !exists(json, 'loadMs') ? undefined : json['loadMs'],
    'buckets': json['buckets'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf6ClientFpsToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf6ClientFps | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'device': value.device,
    'platform': value.platform,
    'reports': value.reports,
    'loadMs': value.loadMs,
    'buckets': value.buckets,
  };
}

