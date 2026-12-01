import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOf6TopErrors {
  key: string;
  source?: string | null;
  message?: string | null;
  count: number;
}

export function GetWorldExperienceAnalyticResponseDataOneOf6TopErrorsFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf6TopErrors {
  return GetWorldExperienceAnalyticResponseDataOneOf6TopErrorsFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf6TopErrorsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf6TopErrors {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'source': !exists(json, 'source') ? undefined : json['source'],
    'message': !exists(json, 'message') ? undefined : json['message'],
    'count': json['count'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf6TopErrorsToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf6TopErrors | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'source': value.source,
    'message': value.message,
    'count': value.count,
  };
}

