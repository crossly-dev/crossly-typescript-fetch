import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketFeeQuoteResponseMaker {
  role: GetVaultMarketFeeQuoteResponseMakerRoleEnum;
  program: GetVaultMarketFeeQuoteResponseMakerProgramEnum;
  rateBps: number;
  /**
   * Crossly One trim, per unit, already taken off.
   */
  trimCents: number;
  perUnitCents: number;
  totalCents: number;
}

export enum GetVaultMarketFeeQuoteResponseMakerRoleEnum {
  Maker = 'maker',
  Taker = 'taker'
}/**
*/
export enum GetVaultMarketFeeQuoteResponseMakerProgramEnum {
  Retail = 'retail',
  Volume = 'volume',
  Lp = 'lp',
  Dmm = 'dmm'
}

export function GetVaultMarketFeeQuoteResponseMakerFromJSON(json: any): GetVaultMarketFeeQuoteResponseMaker {
  return GetVaultMarketFeeQuoteResponseMakerFromJSONTyped(json, false);
}

export function GetVaultMarketFeeQuoteResponseMakerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketFeeQuoteResponseMaker {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'role': json['role'],
    'program': json['program'],
    'rateBps': json['rateBps'],
    'trimCents': json['trimCents'],
    'perUnitCents': json['perUnitCents'],
    'totalCents': json['totalCents'],
  };
}

export function GetVaultMarketFeeQuoteResponseMakerToJSON(value?: GetVaultMarketFeeQuoteResponseMaker | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'role': value.role,
    'program': value.program,
    'rateBps': value.rateBps,
    'trimCents': value.trimCents,
    'perUnitCents': value.perUnitCents,
    'totalCents': value.totalCents,
  };
}

