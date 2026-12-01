import { exists, mapValues } from '../../runtime.ts';
import {
  GetAdOffsiteReportResponseData,
  GetAdOffsiteReportResponseDataFromJSON,
  GetAdOffsiteReportResponseDataFromJSONTyped,
  GetAdOffsiteReportResponseDataToJSON,
} from './GetAdOffsiteReportResponseData.ts';

export interface GetAdOffsiteReportResponse {
  data: GetAdOffsiteReportResponseData;
}

export function GetAdOffsiteReportResponseFromJSON(json: any): GetAdOffsiteReportResponse {
  return GetAdOffsiteReportResponseFromJSONTyped(json, false);
}

export function GetAdOffsiteReportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAdOffsiteReportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAdOffsiteReportResponseDataFromJSON(json['data']),
  };
}

export function GetAdOffsiteReportResponseToJSON(value?: GetAdOffsiteReportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAdOffsiteReportResponseDataToJSON(value.data),
  };
}

