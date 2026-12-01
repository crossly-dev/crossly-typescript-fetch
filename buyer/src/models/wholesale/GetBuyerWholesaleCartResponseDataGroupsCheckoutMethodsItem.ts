export enum GetBuyerWholesaleCartResponseDataGroupsCheckoutMethodsItem {
  Card = 'card',
  Cbx = 'cbx',
  Bucks = 'bucks',
  OnAccount = 'on_account',
  Ach = 'ach'
}

export function GetBuyerWholesaleCartResponseDataGroupsCheckoutMethodsItemFromJSON(json: any): GetBuyerWholesaleCartResponseDataGroupsCheckoutMethodsItem {
  return GetBuyerWholesaleCartResponseDataGroupsCheckoutMethodsItemFromJSONTyped(json, false);
}

export function GetBuyerWholesaleCartResponseDataGroupsCheckoutMethodsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleCartResponseDataGroupsCheckoutMethodsItem {
  return json as GetBuyerWholesaleCartResponseDataGroupsCheckoutMethodsItem;
}

export function GetBuyerWholesaleCartResponseDataGroupsCheckoutMethodsItemToJSON(value?: GetBuyerWholesaleCartResponseDataGroupsCheckoutMethodsItem | null): any {
  return value as any;
}

