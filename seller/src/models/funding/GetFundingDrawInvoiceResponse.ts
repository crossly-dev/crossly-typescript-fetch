import { exists, mapValues } from '../../runtime.ts';
import {
  GetFundingDrawInvoiceResponseData,
  GetFundingDrawInvoiceResponseDataFromJSON,
  GetFundingDrawInvoiceResponseDataFromJSONTyped,
  GetFundingDrawInvoiceResponseDataToJSON,
} from './GetFundingDrawInvoiceResponseData.ts';

export interface GetFundingDrawInvoiceResponse {
  data: GetFundingDrawInvoiceResponseData;
}

export function GetFundingDrawInvoiceResponseFromJSON(json: any): GetFundingDrawInvoiceResponse {
  return GetFundingDrawInvoiceResponseFromJSONTyped(json, false);
}

export function GetFundingDrawInvoiceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingDrawInvoiceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetFundingDrawInvoiceResponseDataFromJSON(json['data']),
  };
}

export function GetFundingDrawInvoiceResponseToJSON(value?: GetFundingDrawInvoiceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetFundingDrawInvoiceResponseDataToJSON(value.data),
  };
}

