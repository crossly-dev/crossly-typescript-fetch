import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticExperimentResponseDataPage {
  page: number;
  size: number;
  total: number;
}

export function GetAnalyticExperimentResponseDataPageFromJSON(json: any): GetAnalyticExperimentResponseDataPage {
  return GetAnalyticExperimentResponseDataPageFromJSONTyped(json, false);
}

export function GetAnalyticExperimentResponseDataPageFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticExperimentResponseDataPage {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'page': json['page'],
    'size': json['size'],
    'total': json['total'],
  };
}

export function GetAnalyticExperimentResponseDataPageToJSON(value?: GetAnalyticExperimentResponseDataPage | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'page': value.page,
    'size': value.size,
    'total': value.total,
  };
}

