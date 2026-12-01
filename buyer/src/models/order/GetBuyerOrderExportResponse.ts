import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerOrderExportResponseData,
  GetBuyerOrderExportResponseDataFromJSON,
  GetBuyerOrderExportResponseDataFromJSONTyped,
  GetBuyerOrderExportResponseDataToJSON,
} from './GetBuyerOrderExportResponseData.ts';

export interface GetBuyerOrderExportResponse {
  data: GetBuyerOrderExportResponseData;
}

export function GetBuyerOrderExportResponseFromJSON(json: any): GetBuyerOrderExportResponse {
  return GetBuyerOrderExportResponseFromJSONTyped(json, false);
}

export function GetBuyerOrderExportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerOrderExportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerOrderExportResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerOrderExportResponseToJSON(value?: GetBuyerOrderExportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerOrderExportResponseDataToJSON(value.data),
  };
}

