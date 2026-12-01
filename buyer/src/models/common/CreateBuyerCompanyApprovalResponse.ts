import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerCompanyApprovalResponseData,
  CreateBuyerCompanyApprovalResponseDataFromJSON,
  CreateBuyerCompanyApprovalResponseDataFromJSONTyped,
  CreateBuyerCompanyApprovalResponseDataToJSON,
} from './CreateBuyerCompanyApprovalResponseData.ts';

export interface CreateBuyerCompanyApprovalResponse {
  data: CreateBuyerCompanyApprovalResponseData;
}

export function CreateBuyerCompanyApprovalResponseFromJSON(json: any): CreateBuyerCompanyApprovalResponse {
  return CreateBuyerCompanyApprovalResponseFromJSONTyped(json, false);
}

export function CreateBuyerCompanyApprovalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCompanyApprovalResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerCompanyApprovalResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerCompanyApprovalResponseToJSON(value?: CreateBuyerCompanyApprovalResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerCompanyApprovalResponseDataToJSON(value.data),
  };
}

