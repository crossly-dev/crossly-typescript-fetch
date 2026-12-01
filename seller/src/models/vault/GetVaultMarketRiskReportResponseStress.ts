import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketRiskReportResponseStressBooksThinTo25,
  GetVaultMarketRiskReportResponseStressBooksThinTo25FromJSON,
  GetVaultMarketRiskReportResponseStressBooksThinTo25FromJSONTyped,
  GetVaultMarketRiskReportResponseStressBooksThinTo25ToJSON,
} from './GetVaultMarketRiskReportResponseStressBooksThinTo25.ts';
import {
  GetVaultMarketRiskReportResponseStressCategoryDown30,
  GetVaultMarketRiskReportResponseStressCategoryDown30FromJSON,
  GetVaultMarketRiskReportResponseStressCategoryDown30FromJSONTyped,
  GetVaultMarketRiskReportResponseStressCategoryDown30ToJSON,
} from './GetVaultMarketRiskReportResponseStressCategoryDown30.ts';
import {
  GetVaultMarketRiskReportResponseStressCbxDown50,
  GetVaultMarketRiskReportResponseStressCbxDown50FromJSON,
  GetVaultMarketRiskReportResponseStressCbxDown50FromJSONTyped,
  GetVaultMarketRiskReportResponseStressCbxDown50ToJSON,
} from './GetVaultMarketRiskReportResponseStressCbxDown50.ts';
import {
  GetVaultMarketRiskReportResponseStressHistoricalDrawdown,
  GetVaultMarketRiskReportResponseStressHistoricalDrawdownFromJSON,
  GetVaultMarketRiskReportResponseStressHistoricalDrawdownFromJSONTyped,
  GetVaultMarketRiskReportResponseStressHistoricalDrawdownToJSON,
} from './GetVaultMarketRiskReportResponseStressHistoricalDrawdown.ts';

export interface GetVaultMarketRiskReportResponseStress {
  label: string;
  categoryDown30: GetVaultMarketRiskReportResponseStressCategoryDown30;
  cbxDown50: GetVaultMarketRiskReportResponseStressCbxDown50;
  booksThinTo25: GetVaultMarketRiskReportResponseStressBooksThinTo25;
  historicalDrawdown: Array<GetVaultMarketRiskReportResponseStressHistoricalDrawdown>;
}

export function GetVaultMarketRiskReportResponseStressFromJSON(json: any): GetVaultMarketRiskReportResponseStress {
  return GetVaultMarketRiskReportResponseStressFromJSONTyped(json, false);
}

export function GetVaultMarketRiskReportResponseStressFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseStress {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'categoryDown30': GetVaultMarketRiskReportResponseStressCategoryDown30FromJSON(json['categoryDown30']),
    'cbxDown50': GetVaultMarketRiskReportResponseStressCbxDown50FromJSON(json['cbxDown50']),
    'booksThinTo25': GetVaultMarketRiskReportResponseStressBooksThinTo25FromJSON(json['booksThinTo25']),
    'historicalDrawdown': ((json['historicalDrawdown'] as Array<any>).map(GetVaultMarketRiskReportResponseStressHistoricalDrawdownFromJSON)),
  };
}

export function GetVaultMarketRiskReportResponseStressToJSON(value?: GetVaultMarketRiskReportResponseStress | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'categoryDown30': GetVaultMarketRiskReportResponseStressCategoryDown30ToJSON(value.categoryDown30),
    'cbxDown50': GetVaultMarketRiskReportResponseStressCbxDown50ToJSON(value.cbxDown50),
    'booksThinTo25': GetVaultMarketRiskReportResponseStressBooksThinTo25ToJSON(value.booksThinTo25),
    'historicalDrawdown': ((value.historicalDrawdown as Array<any>).map(GetVaultMarketRiskReportResponseStressHistoricalDrawdownToJSON)),
  };
}

