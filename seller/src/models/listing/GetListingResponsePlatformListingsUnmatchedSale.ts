import { exists, mapValues } from '../../runtime.ts';
export interface GetListingResponsePlatformListingsUnmatchedSale {
  reason: GetListingResponsePlatformListingsUnmatchedSaleReasonEnum;
  at: string;
  platformOrderId?: string | null;
  /**
   * How many of the seller's listings matched equally (ambiguous only).
   */
  candidateCount?: number | null;
}

export enum GetListingResponsePlatformListingsUnmatchedSaleReasonEnum {
  UnknownListing = 'unknown_listing',
  NoIdentifierMatch = 'no_identifier_match',
  Ambiguous = 'ambiguous'
}

export function GetListingResponsePlatformListingsUnmatchedSaleFromJSON(json: any): GetListingResponsePlatformListingsUnmatchedSale {
  return GetListingResponsePlatformListingsUnmatchedSaleFromJSONTyped(json, false);
}

export function GetListingResponsePlatformListingsUnmatchedSaleFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingResponsePlatformListingsUnmatchedSale {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reason': json['reason'],
    'at': json['at'],
    'platformOrderId': !exists(json, 'platformOrderId') ? undefined : json['platformOrderId'],
    'candidateCount': !exists(json, 'candidateCount') ? undefined : json['candidateCount'],
  };
}

export function GetListingResponsePlatformListingsUnmatchedSaleToJSON(value?: GetListingResponsePlatformListingsUnmatchedSale | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reason': value.reason,
    'at': value.at,
    'platformOrderId': value.platformOrderId,
    'candidateCount': value.candidateCount,
  };
}

