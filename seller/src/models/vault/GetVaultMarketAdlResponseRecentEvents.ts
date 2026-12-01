import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketAdlResponseRecentEvents {
  bookKey: string;
  /**
   * The side that went under water.
   */
  bankruptSide: GetVaultMarketAdlResponseRecentEventsBankruptSideEnum;
  priceCents: number;
  units: number;
  markCents: number;
  status: string;
  createdAt: string;
}

export enum GetVaultMarketAdlResponseRecentEventsBankruptSideEnum {
  Short = 'short',
  Long = 'long'
}

export function GetVaultMarketAdlResponseRecentEventsFromJSON(json: any): GetVaultMarketAdlResponseRecentEvents {
  return GetVaultMarketAdlResponseRecentEventsFromJSONTyped(json, false);
}

export function GetVaultMarketAdlResponseRecentEventsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAdlResponseRecentEvents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'bankruptSide': json['bankruptSide'],
    'priceCents': json['priceCents'],
    'units': json['units'],
    'markCents': json['markCents'],
    'status': json['status'],
    'createdAt': json['createdAt'],
  };
}

export function GetVaultMarketAdlResponseRecentEventsToJSON(value?: GetVaultMarketAdlResponseRecentEvents | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'bankruptSide': value.bankruptSide,
    'priceCents': value.priceCents,
    'units': value.units,
    'markCents': value.markCents,
    'status': value.status,
    'createdAt': value.createdAt,
  };
}

