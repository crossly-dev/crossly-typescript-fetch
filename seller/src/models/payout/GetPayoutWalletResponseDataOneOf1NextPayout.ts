import { exists, mapValues } from '../../runtime.ts';
export interface GetPayoutWalletResponseDataOneOf1NextPayout {
  date: string;
  /**
   * `scheduled` = a payout Stripe already created; `estimated` = from the schedule.
   */
  source: GetPayoutWalletResponseDataOneOf1NextPayoutSourceEnum;
  amountCents?: number | null;
}

export enum GetPayoutWalletResponseDataOneOf1NextPayoutSourceEnum {
  Scheduled = 'scheduled',
  Estimated = 'estimated'
}

export function GetPayoutWalletResponseDataOneOf1NextPayoutFromJSON(json: any): GetPayoutWalletResponseDataOneOf1NextPayout {
  return GetPayoutWalletResponseDataOneOf1NextPayoutFromJSONTyped(json, false);
}

export function GetPayoutWalletResponseDataOneOf1NextPayoutFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutWalletResponseDataOneOf1NextPayout {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'date': json['date'],
    'source': json['source'],
    'amountCents': !exists(json, 'amountCents') ? undefined : json['amountCents'],
  };
}

export function GetPayoutWalletResponseDataOneOf1NextPayoutToJSON(value?: GetPayoutWalletResponseDataOneOf1NextPayout | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'date': value.date,
    'source': value.source,
    'amountCents': value.amountCents,
  };
}

