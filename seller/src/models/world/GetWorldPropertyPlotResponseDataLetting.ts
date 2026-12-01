import { exists, mapValues } from '../../runtime.ts';
/**
 * Renting it out: the lease (offered or active). Selling it: the listing.
 */
export interface GetWorldPropertyPlotResponseDataLetting {
  leaseId: string;
  status: string;
  rentWeeklyCents: number;
}

export function GetWorldPropertyPlotResponseDataLettingFromJSON(json: any): GetWorldPropertyPlotResponseDataLetting {
  return GetWorldPropertyPlotResponseDataLettingFromJSONTyped(json, false);
}

export function GetWorldPropertyPlotResponseDataLettingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPropertyPlotResponseDataLetting {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'leaseId': json['leaseId'],
    'status': json['status'],
    'rentWeeklyCents': json['rentWeeklyCents'],
  };
}

export function GetWorldPropertyPlotResponseDataLettingToJSON(value?: GetWorldPropertyPlotResponseDataLetting | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'leaseId': value.leaseId,
    'status': value.status,
    'rentWeeklyCents': value.rentWeeklyCents,
  };
}

