import { exists, mapValues } from '../../runtime.ts';
export interface GetWholesaleOverviewResponseDataProfileInvoiceSettingsResolved {
  prefix: string;
  nextNumber: number;
  autoSend: boolean;
  reminderDays: Array<number>;
  lateFeeBps?: number | null;
  /**
   * Day of month statements go out (1–28); null = no statements.
   */
  statementDay?: number | null;
  defaultNetDays: number;
  ccEmails: Array<string>;
  /**
   * W5: off (bps) for paying the whole invoice within `earlyPayDays` of issue; null = none.
   */
  earlyPayDiscountBps?: number | null;
  earlyPayDays?: number | null;
}

export function GetWholesaleOverviewResponseDataProfileInvoiceSettingsResolvedFromJSON(json: any): GetWholesaleOverviewResponseDataProfileInvoiceSettingsResolved {
  return GetWholesaleOverviewResponseDataProfileInvoiceSettingsResolvedFromJSONTyped(json, false);
}

export function GetWholesaleOverviewResponseDataProfileInvoiceSettingsResolvedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleOverviewResponseDataProfileInvoiceSettingsResolved {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'prefix': json['prefix'],
    'nextNumber': json['nextNumber'],
    'autoSend': json['autoSend'],
    'reminderDays': json['reminderDays'],
    'lateFeeBps': !exists(json, 'lateFeeBps') ? undefined : json['lateFeeBps'],
    'statementDay': !exists(json, 'statementDay') ? undefined : json['statementDay'],
    'defaultNetDays': json['defaultNetDays'],
    'ccEmails': json['ccEmails'],
    'earlyPayDiscountBps': !exists(json, 'earlyPayDiscountBps') ? undefined : json['earlyPayDiscountBps'],
    'earlyPayDays': !exists(json, 'earlyPayDays') ? undefined : json['earlyPayDays'],
  };
}

export function GetWholesaleOverviewResponseDataProfileInvoiceSettingsResolvedToJSON(value?: GetWholesaleOverviewResponseDataProfileInvoiceSettingsResolved | null): any {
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

