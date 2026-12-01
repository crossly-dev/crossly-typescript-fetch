import { exists, mapValues } from '../../runtime.ts';
export interface CreateWholesaleTierBulkResponseDataSkipped {
  platformListingId: string;
  reason: string;
}

export function CreateWholesaleTierBulkResponseDataSkippedFromJSON(json: any): CreateWholesaleTierBulkResponseDataSkipped {
  return CreateWholesaleTierBulkResponseDataSkippedFromJSONTyped(json, false);
}

export function CreateWholesaleTierBulkResponseDataSkippedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleTierBulkResponseDataSkipped {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'reason': json['reason'],
  };
}

export function CreateWholesaleTierBulkResponseDataSkippedToJSON(value?: CreateWholesaleTierBulkResponseDataSkipped | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'reason': value.reason,
  };
}

