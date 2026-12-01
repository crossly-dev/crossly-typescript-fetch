import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerStoreReportResponseData,
  CreateBuyerStoreReportResponseDataFromJSON,
  CreateBuyerStoreReportResponseDataFromJSONTyped,
  CreateBuyerStoreReportResponseDataToJSON,
} from './CreateBuyerStoreReportResponseData.ts';

export interface CreateBuyerStoreReportResponse {
  data: CreateBuyerStoreReportResponseData;
}

export function CreateBuyerStoreReportResponseFromJSON(json: any): CreateBuyerStoreReportResponse {
  return CreateBuyerStoreReportResponseFromJSONTyped(json, false);
}

export function CreateBuyerStoreReportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerStoreReportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerStoreReportResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerStoreReportResponseToJSON(value?: CreateBuyerStoreReportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerStoreReportResponseDataToJSON(value.data),
  };
}

