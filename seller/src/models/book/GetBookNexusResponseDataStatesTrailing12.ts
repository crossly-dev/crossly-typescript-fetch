import { exists, mapValues } from '../../runtime.ts';
export interface GetBookNexusResponseDataStatesTrailing12 {
  /**
   * Taxable direct sales into the state in the window (exempt and facilitated sales left out), in cents.
   */
  salesCents: number;
  transactions: number;
  /**
   * 0 when the state has no threshold.
   */
  progress: number;
  status: GetBookNexusResponseDataStatesTrailing12StatusEnum;
}

export enum GetBookNexusResponseDataStatesTrailing12StatusEnum {
  Below = 'below',
  Approaching = 'approaching',
  Over = 'over'
}

export function GetBookNexusResponseDataStatesTrailing12FromJSON(json: any): GetBookNexusResponseDataStatesTrailing12 {
  return GetBookNexusResponseDataStatesTrailing12FromJSONTyped(json, false);
}

export function GetBookNexusResponseDataStatesTrailing12FromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookNexusResponseDataStatesTrailing12 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'salesCents': json['salesCents'],
    'transactions': json['transactions'],
    'progress': json['progress'],
    'status': json['status'],
  };
}

export function GetBookNexusResponseDataStatesTrailing12ToJSON(value?: GetBookNexusResponseDataStatesTrailing12 | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'salesCents': value.salesCents,
    'transactions': value.transactions,
    'progress': value.progress,
    'status': value.status,
  };
}

