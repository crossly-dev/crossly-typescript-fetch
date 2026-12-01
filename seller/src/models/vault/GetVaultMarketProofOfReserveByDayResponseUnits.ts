import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketProofOfReserveByDayResponseUnits {
  stored: number;
  listed: number;
  grading: number;
  withdrawing: number;
  pledged: number;
  onLoan: number;
  withReceipt: number;
}

export function GetVaultMarketProofOfReserveByDayResponseUnitsFromJSON(json: any): GetVaultMarketProofOfReserveByDayResponseUnits {
  return GetVaultMarketProofOfReserveByDayResponseUnitsFromJSONTyped(json, false);
}

export function GetVaultMarketProofOfReserveByDayResponseUnitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProofOfReserveByDayResponseUnits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'stored': json['stored'],
    'listed': json['listed'],
    'grading': json['grading'],
    'withdrawing': json['withdrawing'],
    'pledged': json['pledged'],
    'onLoan': json['onLoan'],
    'withReceipt': json['withReceipt'],
  };
}

export function GetVaultMarketProofOfReserveByDayResponseUnitsToJSON(value?: GetVaultMarketProofOfReserveByDayResponseUnits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'stored': value.stored,
    'listed': value.listed,
    'grading': value.grading,
    'withdrawing': value.withdrawing,
    'pledged': value.pledged,
    'onLoan': value.onLoan,
    'withReceipt': value.withReceipt,
  };
}

