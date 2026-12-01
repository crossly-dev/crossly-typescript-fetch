export enum ListChannelAccountsItemCapabilitiesOutOfStockActionsItem {
  delete = 'delete',
  endOption = 'end',
  zero = 'zero'
}

export function ListChannelAccountsItemCapabilitiesOutOfStockActionsItemFromJSON(json: any): ListChannelAccountsItemCapabilitiesOutOfStockActionsItem {
  return ListChannelAccountsItemCapabilitiesOutOfStockActionsItemFromJSONTyped(json, false);
}

export function ListChannelAccountsItemCapabilitiesOutOfStockActionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListChannelAccountsItemCapabilitiesOutOfStockActionsItem {
  return json as ListChannelAccountsItemCapabilitiesOutOfStockActionsItem;
}

export function ListChannelAccountsItemCapabilitiesOutOfStockActionsItemToJSON(value?: ListChannelAccountsItemCapabilitiesOutOfStockActionsItem | null): any {
  return value as any;
}

