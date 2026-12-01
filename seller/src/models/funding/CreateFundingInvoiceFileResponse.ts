import { exists, mapValues } from '../../runtime.ts';
import {
  CreateFundingInvoiceFileResponseData,
  CreateFundingInvoiceFileResponseDataFromJSON,
  CreateFundingInvoiceFileResponseDataFromJSONTyped,
  CreateFundingInvoiceFileResponseDataToJSON,
} from './CreateFundingInvoiceFileResponseData.ts';

export interface CreateFundingInvoiceFileResponse {
  data: CreateFundingInvoiceFileResponseData;
}

export function CreateFundingInvoiceFileResponseFromJSON(json: any): CreateFundingInvoiceFileResponse {
  return CreateFundingInvoiceFileResponseFromJSONTyped(json, false);
}

export function CreateFundingInvoiceFileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingInvoiceFileResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateFundingInvoiceFileResponseDataFromJSON(json['data']),
  };
}

export function CreateFundingInvoiceFileResponseToJSON(value?: CreateFundingInvoiceFileResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateFundingInvoiceFileResponseDataToJSON(value.data),
  };
}

