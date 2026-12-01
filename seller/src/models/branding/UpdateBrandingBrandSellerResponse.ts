import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateBrandingBrandSellerResponseData,
  UpdateBrandingBrandSellerResponseDataFromJSON,
  UpdateBrandingBrandSellerResponseDataFromJSONTyped,
  UpdateBrandingBrandSellerResponseDataToJSON,
} from './UpdateBrandingBrandSellerResponseData.ts';

export interface UpdateBrandingBrandSellerResponse {
  data: UpdateBrandingBrandSellerResponseData;
}

export function UpdateBrandingBrandSellerResponseFromJSON(json: any): UpdateBrandingBrandSellerResponse {
  return UpdateBrandingBrandSellerResponseFromJSONTyped(json, false);
}

export function UpdateBrandingBrandSellerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBrandingBrandSellerResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateBrandingBrandSellerResponseDataFromJSON(json['data']),
  };
}

export function UpdateBrandingBrandSellerResponseToJSON(value?: UpdateBrandingBrandSellerResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateBrandingBrandSellerResponseDataToJSON(value.data),
  };
}

