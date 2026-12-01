import { exists, mapValues } from '../../runtime.ts';
export interface ListSponsoredAdBillingHistoryItemSplit {
  cashCents: number;
  creditCents: number;
  cbxCents: number;
  writtenOffCents: number;
}

export function ListSponsoredAdBillingHistoryItemSplitFromJSON(json: any): ListSponsoredAdBillingHistoryItemSplit {
  return ListSponsoredAdBillingHistoryItemSplitFromJSONTyped(json, false);
}

export function ListSponsoredAdBillingHistoryItemSplitFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSponsoredAdBillingHistoryItemSplit {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cashCents': json['cashCents'],
    'creditCents': json['creditCents'],
    'cbxCents': json['cbxCents'],
    'writtenOffCents': json['writtenOffCents'],
  };
}

export function ListSponsoredAdBillingHistoryItemSplitToJSON(value?: ListSponsoredAdBillingHistoryItemSplit | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cashCents': value.cashCents,
    'creditCents': value.creditCents,
    'cbxCents': value.cbxCents,
    'writtenOffCents': value.writtenOffCents,
  };
}

