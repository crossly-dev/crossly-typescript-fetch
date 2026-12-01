import { exists, mapValues } from '../../runtime.ts';
import {
  GetFundingInvoiceAdvanceEligibilityResponseData,
  GetFundingInvoiceAdvanceEligibilityResponseDataFromJSON,
  GetFundingInvoiceAdvanceEligibilityResponseDataFromJSONTyped,
  GetFundingInvoiceAdvanceEligibilityResponseDataToJSON,
} from './GetFundingInvoiceAdvanceEligibilityResponseData.ts';

export interface GetFundingInvoiceAdvanceEligibilityResponse {
  data: GetFundingInvoiceAdvanceEligibilityResponseData;
}

export function GetFundingInvoiceAdvanceEligibilityResponseFromJSON(json: any): GetFundingInvoiceAdvanceEligibilityResponse {
  return GetFundingInvoiceAdvanceEligibilityResponseFromJSONTyped(json, false);
}

export function GetFundingInvoiceAdvanceEligibilityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingInvoiceAdvanceEligibilityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetFundingInvoiceAdvanceEligibilityResponseDataFromJSON(json['data']),
  };
}

export function GetFundingInvoiceAdvanceEligibilityResponseToJSON(value?: GetFundingInvoiceAdvanceEligibilityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetFundingInvoiceAdvanceEligibilityResponseDataToJSON(value.data),
  };
}

