import { exists, mapValues } from '../../runtime.ts';
export interface ListSponsoredAdBillingStatementsItem {
  month: string;
}

export function ListSponsoredAdBillingStatementsItemFromJSON(json: any): ListSponsoredAdBillingStatementsItem {
  return ListSponsoredAdBillingStatementsItemFromJSONTyped(json, false);
}

export function ListSponsoredAdBillingStatementsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSponsoredAdBillingStatementsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'month': json['month'],
  };
}

export function ListSponsoredAdBillingStatementsItemToJSON(value?: ListSponsoredAdBillingStatementsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'month': value.month,
  };
}

