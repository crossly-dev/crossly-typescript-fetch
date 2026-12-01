import { exists, mapValues } from '../../runtime.ts';
import {
  CreateFundingPayShippingLabelResponseData,
  CreateFundingPayShippingLabelResponseDataFromJSON,
  CreateFundingPayShippingLabelResponseDataFromJSONTyped,
  CreateFundingPayShippingLabelResponseDataToJSON,
} from './CreateFundingPayShippingLabelResponseData.ts';

export interface CreateFundingPayShippingLabelResponse {
  data: CreateFundingPayShippingLabelResponseData;
}

export function CreateFundingPayShippingLabelResponseFromJSON(json: any): CreateFundingPayShippingLabelResponse {
  return CreateFundingPayShippingLabelResponseFromJSONTyped(json, false);
}

export function CreateFundingPayShippingLabelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingPayShippingLabelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateFundingPayShippingLabelResponseDataFromJSON(json['data']),
  };
}

export function CreateFundingPayShippingLabelResponseToJSON(value?: CreateFundingPayShippingLabelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateFundingPayShippingLabelResponseDataToJSON(value.data),
  };
}

