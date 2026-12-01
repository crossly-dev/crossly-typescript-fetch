import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldGameReportResponseData {
  reported: boolean;
}

export function CreateWorldGameReportResponseDataFromJSON(json: any): CreateWorldGameReportResponseData {
  return CreateWorldGameReportResponseDataFromJSONTyped(json, false);
}

export function CreateWorldGameReportResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGameReportResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reported': json['reported'],
  };
}

export function CreateWorldGameReportResponseDataToJSON(value?: CreateWorldGameReportResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reported': value.reported,
  };
}

