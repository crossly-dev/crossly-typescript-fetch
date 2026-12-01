import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontConsignmentConsignorAgreementResponseData,
  CreateStorefrontConsignmentConsignorAgreementResponseDataFromJSON,
  CreateStorefrontConsignmentConsignorAgreementResponseDataFromJSONTyped,
  CreateStorefrontConsignmentConsignorAgreementResponseDataToJSON,
} from './CreateStorefrontConsignmentConsignorAgreementResponseData.ts';

export interface CreateStorefrontConsignmentConsignorAgreementResponse {
  data: CreateStorefrontConsignmentConsignorAgreementResponseData;
}

export function CreateStorefrontConsignmentConsignorAgreementResponseFromJSON(json: any): CreateStorefrontConsignmentConsignorAgreementResponse {
  return CreateStorefrontConsignmentConsignorAgreementResponseFromJSONTyped(json, false);
}

export function CreateStorefrontConsignmentConsignorAgreementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentConsignorAgreementResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateStorefrontConsignmentConsignorAgreementResponseDataFromJSON(json['data']),
  };
}

export function CreateStorefrontConsignmentConsignorAgreementResponseToJSON(value?: CreateStorefrontConsignmentConsignorAgreementResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateStorefrontConsignmentConsignorAgreementResponseDataToJSON(value.data),
  };
}

