import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketStatementByMonthResponseOneOf1SummaryBought,
  GetVaultMarketStatementByMonthResponseOneOf1SummaryBoughtFromJSON,
  GetVaultMarketStatementByMonthResponseOneOf1SummaryBoughtFromJSONTyped,
  GetVaultMarketStatementByMonthResponseOneOf1SummaryBoughtToJSON,
} from './GetVaultMarketStatementByMonthResponseOneOf1SummaryBought.ts';

export interface GetVaultMarketStatementByMonthResponseOneOf1Summary {
  units: number;
  markValueCents: number;
  unmarkedUnits: number;
  bought: GetVaultMarketStatementByMonthResponseOneOf1SummaryBought;
  sold: GetVaultMarketStatementByMonthResponseOneOf1SummaryBought;
}

export function GetVaultMarketStatementByMonthResponseOneOf1SummaryFromJSON(json: any): GetVaultMarketStatementByMonthResponseOneOf1Summary {
  return GetVaultMarketStatementByMonthResponseOneOf1SummaryFromJSONTyped(json, false);
}

export function GetVaultMarketStatementByMonthResponseOneOf1SummaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketStatementByMonthResponseOneOf1Summary {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'units': json['units'],
    'markValueCents': json['markValueCents'],
    'unmarkedUnits': json['unmarkedUnits'],
    'bought': GetVaultMarketStatementByMonthResponseOneOf1SummaryBoughtFromJSON(json['bought']),
    'sold': GetVaultMarketStatementByMonthResponseOneOf1SummaryBoughtFromJSON(json['sold']),
  };
}

export function GetVaultMarketStatementByMonthResponseOneOf1SummaryToJSON(value?: GetVaultMarketStatementByMonthResponseOneOf1Summary | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'units': value.units,
    'markValueCents': value.markValueCents,
    'unmarkedUnits': value.unmarkedUnits,
    'bought': GetVaultMarketStatementByMonthResponseOneOf1SummaryBoughtToJSON(value.bought),
    'sold': GetVaultMarketStatementByMonthResponseOneOf1SummaryBoughtToJSON(value.sold),
  };
}

