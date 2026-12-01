import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketStatementByMonthResponseOneOf1Cash {
  quoted: boolean;
  note?: string;
  readAt?: string;
  status?: string;
  usdCents?: number;
  cbxBaseUnits?: string;
  cbxValueCents?: number;
  label?: string;
}

export function GetVaultMarketStatementByMonthResponseOneOf1CashFromJSON(json: any): GetVaultMarketStatementByMonthResponseOneOf1Cash {
  return GetVaultMarketStatementByMonthResponseOneOf1CashFromJSONTyped(json, false);
}

export function GetVaultMarketStatementByMonthResponseOneOf1CashFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketStatementByMonthResponseOneOf1Cash {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'quoted': json['quoted'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'readAt': !exists(json, 'readAt') ? undefined : json['readAt'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'usdCents': !exists(json, 'usdCents') ? undefined : json['usdCents'],
    'cbxBaseUnits': !exists(json, 'cbxBaseUnits') ? undefined : json['cbxBaseUnits'],
    'cbxValueCents': !exists(json, 'cbxValueCents') ? undefined : json['cbxValueCents'],
    'label': !exists(json, 'label') ? undefined : json['label'],
  };
}

export function GetVaultMarketStatementByMonthResponseOneOf1CashToJSON(value?: GetVaultMarketStatementByMonthResponseOneOf1Cash | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'quoted': value.quoted,
    'note': value.note,
    'readAt': value.readAt,
    'status': value.status,
    'usdCents': value.usdCents,
    'cbxBaseUnits': value.cbxBaseUnits,
    'cbxValueCents': value.cbxValueCents,
    'label': value.label,
  };
}

