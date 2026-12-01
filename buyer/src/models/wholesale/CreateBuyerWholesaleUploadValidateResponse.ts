import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerWholesaleUploadValidateResponseData,
  CreateBuyerWholesaleUploadValidateResponseDataFromJSON,
  CreateBuyerWholesaleUploadValidateResponseDataFromJSONTyped,
  CreateBuyerWholesaleUploadValidateResponseDataToJSON,
} from './CreateBuyerWholesaleUploadValidateResponseData.ts';

export interface CreateBuyerWholesaleUploadValidateResponse {
  data: CreateBuyerWholesaleUploadValidateResponseData;
}

export function CreateBuyerWholesaleUploadValidateResponseFromJSON(json: any): CreateBuyerWholesaleUploadValidateResponse {
  return CreateBuyerWholesaleUploadValidateResponseFromJSONTyped(json, false);
}

export function CreateBuyerWholesaleUploadValidateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWholesaleUploadValidateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerWholesaleUploadValidateResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerWholesaleUploadValidateResponseToJSON(value?: CreateBuyerWholesaleUploadValidateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerWholesaleUploadValidateResponseDataToJSON(value.data),
  };
}

