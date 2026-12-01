import { exists, mapValues } from '../../runtime.ts';
import {
  GetSponsoredAdReportResponseData,
  GetSponsoredAdReportResponseDataFromJSON,
  GetSponsoredAdReportResponseDataFromJSONTyped,
  GetSponsoredAdReportResponseDataToJSON,
} from './GetSponsoredAdReportResponseData.ts';

export interface GetSponsoredAdReportResponse {
  data: GetSponsoredAdReportResponseData;
}

export function GetSponsoredAdReportResponseFromJSON(json: any): GetSponsoredAdReportResponse {
  return GetSponsoredAdReportResponseFromJSONTyped(json, false);
}

export function GetSponsoredAdReportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdReportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSponsoredAdReportResponseDataFromJSON(json['data']),
  };
}

export function GetSponsoredAdReportResponseToJSON(value?: GetSponsoredAdReportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSponsoredAdReportResponseDataToJSON(value.data),
  };
}

