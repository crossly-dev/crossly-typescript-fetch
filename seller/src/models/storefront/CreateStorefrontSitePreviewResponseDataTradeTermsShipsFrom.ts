import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontSitePreviewResponseDataTradeTermsShipsFrom {
  city?: string | null;
  region?: string | null;
  country: string;
  postalCode: string;
}

export function CreateStorefrontSitePreviewResponseDataTradeTermsShipsFromFromJSON(json: any): CreateStorefrontSitePreviewResponseDataTradeTermsShipsFrom {
  return CreateStorefrontSitePreviewResponseDataTradeTermsShipsFromFromJSONTyped(json, false);
}

export function CreateStorefrontSitePreviewResponseDataTradeTermsShipsFromFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSitePreviewResponseDataTradeTermsShipsFrom {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'city': !exists(json, 'city') ? undefined : json['city'],
    'region': !exists(json, 'region') ? undefined : json['region'],
    'country': json['country'],
    'postalCode': json['postalCode'],
  };
}

export function CreateStorefrontSitePreviewResponseDataTradeTermsShipsFromToJSON(value?: CreateStorefrontSitePreviewResponseDataTradeTermsShipsFrom | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'city': value.city,
    'region': value.region,
    'country': value.country,
    'postalCode': value.postalCode,
  };
}

