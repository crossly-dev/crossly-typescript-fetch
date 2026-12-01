import { exists, mapValues } from '../../runtime.ts';
export interface GetSponsoredAdBillingStatementResponseDataTopups {
  at: string;
  amountCents: number;
  receiptNumber?: string | null;
  trigger: string;
}

export function GetSponsoredAdBillingStatementResponseDataTopupsFromJSON(json: any): GetSponsoredAdBillingStatementResponseDataTopups {
  return GetSponsoredAdBillingStatementResponseDataTopupsFromJSONTyped(json, false);
}

export function GetSponsoredAdBillingStatementResponseDataTopupsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingStatementResponseDataTopups {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'at': json['at'],
    'amountCents': json['amountCents'],
    'receiptNumber': !exists(json, 'receiptNumber') ? undefined : json['receiptNumber'],
    'trigger': json['trigger'],
  };
}

export function GetSponsoredAdBillingStatementResponseDataTopupsToJSON(value?: GetSponsoredAdBillingStatementResponseDataTopups | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'at': value.at,
    'amountCents': value.amountCents,
    'receiptNumber': value.receiptNumber,
    'trigger': value.trigger,
  };
}

