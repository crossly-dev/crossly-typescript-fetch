import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketTaxOptionResponseDisposals {
  symbol: string;
  costCents: number;
  position: GetVaultMarketTaxOptionResponseDisposalsPositionEnum;
  qtyMilli: number;
  contractId: string;
  proceedsCents: number;
  how: GetVaultMarketTaxOptionResponseDisposalsHowEnum;
  term: GetVaultMarketTaxOptionResponseDisposalsTermEnum;
  gainCents: number;
  section1256: boolean;
  openedAt: string;
  closedAt: string;
}

export enum GetVaultMarketTaxOptionResponseDisposalsPositionEnum {
  Short = 'short',
  Long = 'long'
}/**
*/
export enum GetVaultMarketTaxOptionResponseDisposalsHowEnum {
  Closed = 'closed',
  Settled = 'settled'
}/**
*/
export enum GetVaultMarketTaxOptionResponseDisposalsTermEnum {
  Short = 'short',
  Long = 'long'
}

export function GetVaultMarketTaxOptionResponseDisposalsFromJSON(json: any): GetVaultMarketTaxOptionResponseDisposals {
  return GetVaultMarketTaxOptionResponseDisposalsFromJSONTyped(json, false);
}

export function GetVaultMarketTaxOptionResponseDisposalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxOptionResponseDisposals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'symbol': json['symbol'],
    'costCents': json['costCents'],
    'position': json['position'],
    'qtyMilli': json['qtyMilli'],
    'contractId': json['contractId'],
    'proceedsCents': json['proceedsCents'],
    'how': json['how'],
    'term': json['term'],
    'gainCents': json['gainCents'],
    'section1256': json['section1256'],
    'openedAt': json['openedAt'],
    'closedAt': json['closedAt'],
  };
}

export function GetVaultMarketTaxOptionResponseDisposalsToJSON(value?: GetVaultMarketTaxOptionResponseDisposals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'symbol': value.symbol,
    'costCents': value.costCents,
    'position': value.position,
    'qtyMilli': value.qtyMilli,
    'contractId': value.contractId,
    'proceedsCents': value.proceedsCents,
    'how': value.how,
    'term': value.term,
    'gainCents': value.gainCents,
    'section1256': value.section1256,
    'openedAt': value.openedAt,
    'closedAt': value.closedAt,
  };
}

