import { exists, mapValues } from '../../runtime.ts';
export interface GetBrandingBusinessVerificationResponseData {
  verified: boolean;
  /**
   * Stripe's business type: company | non_profit | individual | government_entity | null (no account).
   */
  businessType?: string | null;
  taxIdVerified: boolean;
  payoutsEnabled: boolean;
  /**
   * One sentence per thing missing, in the order to fix them.
   */
  reasons: Array<string>;
  /**
   * Where the seller fixes it (the Payouts page, which opens Stripe onboarding).
   */
  fixUrl: string;
  /**
   * Legal name on the Stripe account, when it has one.
   */
  legalName?: string | null;
}

export function GetBrandingBusinessVerificationResponseDataFromJSON(json: any): GetBrandingBusinessVerificationResponseData {
  return GetBrandingBusinessVerificationResponseDataFromJSONTyped(json, false);
}

export function GetBrandingBusinessVerificationResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingBusinessVerificationResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'verified': json['verified'],
    'businessType': !exists(json, 'businessType') ? undefined : json['businessType'],
    'taxIdVerified': json['taxIdVerified'],
    'payoutsEnabled': json['payoutsEnabled'],
    'reasons': json['reasons'],
    'fixUrl': json['fixUrl'],
    'legalName': !exists(json, 'legalName') ? undefined : json['legalName'],
  };
}

export function GetBrandingBusinessVerificationResponseDataToJSON(value?: GetBrandingBusinessVerificationResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'verified': value.verified,
    'businessType': value.businessType,
    'taxIdVerified': value.taxIdVerified,
    'payoutsEnabled': value.payoutsEnabled,
    'reasons': value.reasons,
    'fixUrl': value.fixUrl,
    'legalName': value.legalName,
  };
}

