import { exists, mapValues } from '../../runtime.ts';
/**
 * The cookie banner's words.
 */
export interface StorefrontResponse3DataDraftTrackingConsentCopy {
  message: string;
  acceptLabel: string;
  declineLabel: string;
}

export function StorefrontResponse3DataDraftTrackingConsentCopyFromJSON(json: any): StorefrontResponse3DataDraftTrackingConsentCopy {
  return StorefrontResponse3DataDraftTrackingConsentCopyFromJSONTyped(json, false);
}

export function StorefrontResponse3DataDraftTrackingConsentCopyFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse3DataDraftTrackingConsentCopy {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'message': json['message'],
    'acceptLabel': json['acceptLabel'],
    'declineLabel': json['declineLabel'],
  };
}

export function StorefrontResponse3DataDraftTrackingConsentCopyToJSON(value?: StorefrontResponse3DataDraftTrackingConsentCopy | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'message': value.message,
    'acceptLabel': value.acceptLabel,
    'declineLabel': value.declineLabel,
  };
}

