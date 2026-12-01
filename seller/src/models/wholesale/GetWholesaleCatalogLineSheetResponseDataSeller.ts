import { exists, mapValues } from '../../runtime.ts';
export interface GetWholesaleCatalogLineSheetResponseDataSeller {
  companyName?: string | null;
  contactEmail?: string | null;
  shipsFromRegion?: string | null;
  leadTimeDays?: number | null;
  paymentTermsOffered: Array<string>;
  returnPolicy?: string | null;
  returnPresetId?: string | null;
}

export function GetWholesaleCatalogLineSheetResponseDataSellerFromJSON(json: any): GetWholesaleCatalogLineSheetResponseDataSeller {
  return GetWholesaleCatalogLineSheetResponseDataSellerFromJSONTyped(json, false);
}

export function GetWholesaleCatalogLineSheetResponseDataSellerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleCatalogLineSheetResponseDataSeller {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'companyName': !exists(json, 'companyName') ? undefined : json['companyName'],
    'contactEmail': !exists(json, 'contactEmail') ? undefined : json['contactEmail'],
    'shipsFromRegion': !exists(json, 'shipsFromRegion') ? undefined : json['shipsFromRegion'],
    'leadTimeDays': !exists(json, 'leadTimeDays') ? undefined : json['leadTimeDays'],
    'paymentTermsOffered': json['paymentTermsOffered'],
    'returnPolicy': !exists(json, 'returnPolicy') ? undefined : json['returnPolicy'],
    'returnPresetId': !exists(json, 'returnPresetId') ? undefined : json['returnPresetId'],
  };
}

export function GetWholesaleCatalogLineSheetResponseDataSellerToJSON(value?: GetWholesaleCatalogLineSheetResponseDataSeller | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'companyName': value.companyName,
    'contactEmail': value.contactEmail,
    'shipsFromRegion': value.shipsFromRegion,
    'leadTimeDays': value.leadTimeDays,
    'paymentTermsOffered': value.paymentTermsOffered,
    'returnPolicy': value.returnPolicy,
    'returnPresetId': value.returnPresetId,
  };
}

