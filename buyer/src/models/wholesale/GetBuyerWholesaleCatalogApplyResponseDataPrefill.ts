import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerWholesaleCatalogApplyResponseDataPrefill {
  businessName?: string | null;
  businessType?: string | null;
  taxId?: string | null;
  resaleCertUrl?: string | null;
  taxExemptStatus?: string | null;
  businessVerified: boolean;
}

export function GetBuyerWholesaleCatalogApplyResponseDataPrefillFromJSON(json: any): GetBuyerWholesaleCatalogApplyResponseDataPrefill {
  return GetBuyerWholesaleCatalogApplyResponseDataPrefillFromJSONTyped(json, false);
}

export function GetBuyerWholesaleCatalogApplyResponseDataPrefillFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleCatalogApplyResponseDataPrefill {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'businessName': !exists(json, 'businessName') ? undefined : json['businessName'],
    'businessType': !exists(json, 'businessType') ? undefined : json['businessType'],
    'taxId': !exists(json, 'taxId') ? undefined : json['taxId'],
    'resaleCertUrl': !exists(json, 'resaleCertUrl') ? undefined : json['resaleCertUrl'],
    'taxExemptStatus': !exists(json, 'taxExemptStatus') ? undefined : json['taxExemptStatus'],
    'businessVerified': json['businessVerified'],
  };
}

export function GetBuyerWholesaleCatalogApplyResponseDataPrefillToJSON(value?: GetBuyerWholesaleCatalogApplyResponseDataPrefill | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'businessName': value.businessName,
    'businessType': value.businessType,
    'taxId': value.taxId,
    'resaleCertUrl': value.resaleCertUrl,
    'taxExemptStatus': value.taxExemptStatus,
    'businessVerified': value.businessVerified,
  };
}

