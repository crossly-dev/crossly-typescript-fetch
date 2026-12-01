import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketRiskReportResponseStressBooksThinTo25 {
  liquidationNavCents: number;
  afterCents: number;
}

export function GetVaultMarketRiskReportResponseStressBooksThinTo25FromJSON(json: any): GetVaultMarketRiskReportResponseStressBooksThinTo25 {
  return GetVaultMarketRiskReportResponseStressBooksThinTo25FromJSONTyped(json, false);
}

export function GetVaultMarketRiskReportResponseStressBooksThinTo25FromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseStressBooksThinTo25 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'liquidationNavCents': json['liquidationNavCents'],
    'afterCents': json['afterCents'],
  };
}

export function GetVaultMarketRiskReportResponseStressBooksThinTo25ToJSON(value?: GetVaultMarketRiskReportResponseStressBooksThinTo25 | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'liquidationNavCents': value.liquidationNavCents,
    'afterCents': value.afterCents,
  };
}

