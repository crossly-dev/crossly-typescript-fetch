import { exists, mapValues } from '../../runtime.ts';
import {
  GetBrandDropPartnerResponseDataPartner,
  GetBrandDropPartnerResponseDataPartnerFromJSON,
  GetBrandDropPartnerResponseDataPartnerFromJSONTyped,
  GetBrandDropPartnerResponseDataPartnerToJSON,
} from './GetBrandDropPartnerResponseDataPartner.ts';
import {
  GetBrandDropPartnerResponseDataUsage,
  GetBrandDropPartnerResponseDataUsageFromJSON,
  GetBrandDropPartnerResponseDataUsageFromJSONTyped,
  GetBrandDropPartnerResponseDataUsageToJSON,
} from './GetBrandDropPartnerResponseDataUsage.ts';

export interface GetBrandDropPartnerResponseData {
  partner?: GetBrandDropPartnerResponseDataPartner | null;
  usage?: GetBrandDropPartnerResponseDataUsage | null;
}

export function GetBrandDropPartnerResponseDataFromJSON(json: any): GetBrandDropPartnerResponseData {
  return GetBrandDropPartnerResponseDataFromJSONTyped(json, false);
}

export function GetBrandDropPartnerResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandDropPartnerResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'partner': !exists(json, 'partner') ? undefined : GetBrandDropPartnerResponseDataPartnerFromJSON(json['partner']),
    'usage': !exists(json, 'usage') ? undefined : GetBrandDropPartnerResponseDataUsageFromJSON(json['usage']),
  };
}

export function GetBrandDropPartnerResponseDataToJSON(value?: GetBrandDropPartnerResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'partner': GetBrandDropPartnerResponseDataPartnerToJSON(value.partner),
    'usage': GetBrandDropPartnerResponseDataUsageToJSON(value.usage),
  };
}

