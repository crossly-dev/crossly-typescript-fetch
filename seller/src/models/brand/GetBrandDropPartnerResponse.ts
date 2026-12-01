import { exists, mapValues } from '../../runtime.ts';
import {
  GetBrandDropPartnerResponseData,
  GetBrandDropPartnerResponseDataFromJSON,
  GetBrandDropPartnerResponseDataFromJSONTyped,
  GetBrandDropPartnerResponseDataToJSON,
} from './GetBrandDropPartnerResponseData.ts';

export interface GetBrandDropPartnerResponse {
  data: GetBrandDropPartnerResponseData;
}

export function GetBrandDropPartnerResponseFromJSON(json: any): GetBrandDropPartnerResponse {
  return GetBrandDropPartnerResponseFromJSONTyped(json, false);
}

export function GetBrandDropPartnerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandDropPartnerResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBrandDropPartnerResponseDataFromJSON(json['data']),
  };
}

export function GetBrandDropPartnerResponseToJSON(value?: GetBrandDropPartnerResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBrandDropPartnerResponseDataToJSON(value.data),
  };
}

