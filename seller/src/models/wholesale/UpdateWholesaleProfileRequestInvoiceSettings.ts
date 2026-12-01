import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWholesaleProfileRequestInvoiceSettings {
  prefix?: string;
  nextNumber?: number;
  autoSend?: boolean;
  reminderDays?: Array<number>;
  lateFeeBps?: number | null;
  statementDay?: number | null;
  defaultNetDays?: number;
  ccEmails?: Array<string>;
  earlyPayDiscountBps?: number | null;
  earlyPayDays?: number | null;
}

export function UpdateWholesaleProfileRequestInvoiceSettingsFromJSON(json: any): UpdateWholesaleProfileRequestInvoiceSettings {
  return UpdateWholesaleProfileRequestInvoiceSettingsFromJSONTyped(json, false);
}

export function UpdateWholesaleProfileRequestInvoiceSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleProfileRequestInvoiceSettings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'prefix': !exists(json, 'prefix') ? undefined : json['prefix'],
    'nextNumber': !exists(json, 'nextNumber') ? undefined : json['nextNumber'],
    'autoSend': !exists(json, 'autoSend') ? undefined : json['autoSend'],
    'reminderDays': !exists(json, 'reminderDays') ? undefined : json['reminderDays'],
    'lateFeeBps': !exists(json, 'lateFeeBps') ? undefined : json['lateFeeBps'],
    'statementDay': !exists(json, 'statementDay') ? undefined : json['statementDay'],
    'defaultNetDays': !exists(json, 'defaultNetDays') ? undefined : json['defaultNetDays'],
    'ccEmails': !exists(json, 'ccEmails') ? undefined : json['ccEmails'],
    'earlyPayDiscountBps': !exists(json, 'earlyPayDiscountBps') ? undefined : json['earlyPayDiscountBps'],
    'earlyPayDays': !exists(json, 'earlyPayDays') ? undefined : json['earlyPayDays'],
  };
}

export function UpdateWholesaleProfileRequestInvoiceSettingsToJSON(value?: UpdateWholesaleProfileRequestInvoiceSettings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'prefix': value.prefix,
    'nextNumber': value.nextNumber,
    'autoSend': value.autoSend,
    'reminderDays': value.reminderDays,
    'lateFeeBps': value.lateFeeBps,
    'statementDay': value.statementDay,
    'defaultNetDays': value.defaultNetDays,
    'ccEmails': value.ccEmails,
    'earlyPayDiscountBps': value.earlyPayDiscountBps,
    'earlyPayDays': value.earlyPayDays,
  };
}

