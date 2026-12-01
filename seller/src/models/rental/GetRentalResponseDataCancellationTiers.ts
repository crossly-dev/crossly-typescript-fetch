import { exists, mapValues } from '../../runtime.ts';
export interface GetRentalResponseDataCancellationTiers {
  /**
   * At least this many days before the start…
   */
  daysBefore: number;
  /**
   * …the renter gets this share of the rent back (basis points, 10000 = all of it).
   */
  refundBps: number;
}

export function GetRentalResponseDataCancellationTiersFromJSON(json: any): GetRentalResponseDataCancellationTiers {
  return GetRentalResponseDataCancellationTiersFromJSONTyped(json, false);
}

export function GetRentalResponseDataCancellationTiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalResponseDataCancellationTiers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'daysBefore': json['daysBefore'],
    'refundBps': json['refundBps'],
  };
}

export function GetRentalResponseDataCancellationTiersToJSON(value?: GetRentalResponseDataCancellationTiers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'daysBefore': value.daysBefore,
    'refundBps': value.refundBps,
  };
}

