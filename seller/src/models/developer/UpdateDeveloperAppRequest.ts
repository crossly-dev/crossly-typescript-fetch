import { exists, mapValues } from '../../runtime.ts';
export interface UpdateDeveloperAppRequest {
  name: string;
  description?: string | null;
  homepageUrl?: string | null;
  logoUrl?: string | null;
  redirectUris: Array<string>;
  scopes: Array<string>;
  isPublic?: boolean;
  tagline?: string | null;
  category?: string | null;
  screenshots?: Array<string>;
  supportEmail?: string | null;
  supportUrl?: string | null;
  privacyUrl?: string | null;
  termsUrl?: string | null;
  monetization?: UpdateDeveloperAppRequestMonetizationEnum;
  revShareBps?: number | null;
  revShareCapCents?: number | null;
  revShareMinOrderCents?: number | null;
  payoutMethod?: UpdateDeveloperAppRequestPayoutMethodEnum;
}

export enum UpdateDeveloperAppRequestMonetizationEnum {
  Free = 'free',
  RevenueShare = 'revenue_share'
}/**
*/
export enum UpdateDeveloperAppRequestPayoutMethodEnum {
  External = 'external',
  Cbx = 'cbx'
}

export function UpdateDeveloperAppRequestFromJSON(json: any): UpdateDeveloperAppRequest {
  return UpdateDeveloperAppRequestFromJSONTyped(json, false);
}

export function UpdateDeveloperAppRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeveloperAppRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'homepageUrl': !exists(json, 'homepageUrl') ? undefined : json['homepageUrl'],
    'logoUrl': !exists(json, 'logoUrl') ? undefined : json['logoUrl'],
    'redirectUris': json['redirectUris'],
    'scopes': json['scopes'],
    'isPublic': !exists(json, 'isPublic') ? undefined : json['isPublic'],
    'tagline': !exists(json, 'tagline') ? undefined : json['tagline'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'screenshots': !exists(json, 'screenshots') ? undefined : json['screenshots'],
    'supportEmail': !exists(json, 'supportEmail') ? undefined : json['supportEmail'],
    'supportUrl': !exists(json, 'supportUrl') ? undefined : json['supportUrl'],
    'privacyUrl': !exists(json, 'privacyUrl') ? undefined : json['privacyUrl'],
    'termsUrl': !exists(json, 'termsUrl') ? undefined : json['termsUrl'],
    'monetization': !exists(json, 'monetization') ? undefined : json['monetization'],
    'revShareBps': !exists(json, 'revShareBps') ? undefined : json['revShareBps'],
    'revShareCapCents': !exists(json, 'revShareCapCents') ? undefined : json['revShareCapCents'],
    'revShareMinOrderCents': !exists(json, 'revShareMinOrderCents') ? undefined : json['revShareMinOrderCents'],
    'payoutMethod': !exists(json, 'payoutMethod') ? undefined : json['payoutMethod'],
  };
}

export function UpdateDeveloperAppRequestToJSON(value?: UpdateDeveloperAppRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'description': value.description,
    'homepageUrl': value.homepageUrl,
    'logoUrl': value.logoUrl,
    'redirectUris': value.redirectUris,
    'scopes': value.scopes,
    'isPublic': value.isPublic,
    'tagline': value.tagline,
    'category': value.category,
    'screenshots': value.screenshots,
    'supportEmail': value.supportEmail,
    'supportUrl': value.supportUrl,
    'privacyUrl': value.privacyUrl,
    'termsUrl': value.termsUrl,
    'monetization': value.monetization,
    'revShareBps': value.revShareBps,
    'revShareCapCents': value.revShareCapCents,
    'revShareMinOrderCents': value.revShareMinOrderCents,
    'payoutMethod': value.payoutMethod,
  };
}

