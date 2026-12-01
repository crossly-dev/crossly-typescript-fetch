import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontConsignmentConsignorResponseData,
  GetStorefrontConsignmentConsignorResponseDataFromJSON,
  GetStorefrontConsignmentConsignorResponseDataFromJSONTyped,
  GetStorefrontConsignmentConsignorResponseDataToJSON,
} from './GetStorefrontConsignmentConsignorResponseData.ts';

export interface GetStorefrontConsignmentConsignorResponse {
  data: GetStorefrontConsignmentConsignorResponseData;
}

export function GetStorefrontConsignmentConsignorResponseFromJSON(json: any): GetStorefrontConsignmentConsignorResponse {
  return GetStorefrontConsignmentConsignorResponseFromJSONTyped(json, false);
}

export function GetStorefrontConsignmentConsignorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontConsignmentConsignorResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetStorefrontConsignmentConsignorResponseDataFromJSON(json['data']),
  };
}

export function GetStorefrontConsignmentConsignorResponseToJSON(value?: GetStorefrontConsignmentConsignorResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetStorefrontConsignmentConsignorResponseDataToJSON(value.data),
  };
}

