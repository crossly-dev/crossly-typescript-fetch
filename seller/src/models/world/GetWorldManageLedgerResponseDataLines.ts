import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldManageLedgerResponseDataLines {
  at: string;
  kind: GetWorldManageLedgerResponseDataLinesKindEnum;
  direction: GetWorldManageLedgerResponseDataLinesDirectionEnum;
  cents: number;
  rail: GetWorldManageLedgerResponseDataLinesRailEnum;
  /**
   * The row it came from (a payment's external id, a shift or booking id).
   */
  ref: string;
}

export enum GetWorldManageLedgerResponseDataLinesKindEnum {
  Shift = 'shift',
  Rent = 'rent',
  Stall = 'stall',
  PlotPurchase = 'plot_purchase',
  Maintenance = 'maintenance',
  DeedSale = 'deed_sale',
  StaffWage = 'staff_wage'
}/**
*/
export enum GetWorldManageLedgerResponseDataLinesDirectionEnum {
  Out = 'out',
  In = 'in'
}/**
*/
export enum GetWorldManageLedgerResponseDataLinesRailEnum {
  Card = 'card',
  Cbx = 'cbx',
  Bucks = 'bucks'
}

export function GetWorldManageLedgerResponseDataLinesFromJSON(json: any): GetWorldManageLedgerResponseDataLines {
  return GetWorldManageLedgerResponseDataLinesFromJSONTyped(json, false);
}

export function GetWorldManageLedgerResponseDataLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageLedgerResponseDataLines {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'at': json['at'],
    'kind': json['kind'],
    'direction': json['direction'],
    'cents': json['cents'],
    'rail': json['rail'],
    'ref': json['ref'],
  };
}

export function GetWorldManageLedgerResponseDataLinesToJSON(value?: GetWorldManageLedgerResponseDataLines | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'at': value.at,
    'kind': value.kind,
    'direction': value.direction,
    'cents': value.cents,
    'rail': value.rail,
    'ref': value.ref,
  };
}

