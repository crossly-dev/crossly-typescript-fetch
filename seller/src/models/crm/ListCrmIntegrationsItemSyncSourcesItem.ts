export enum ListCrmIntegrationsItemSyncSourcesItem {
  Orders = 'orders',
  Loyalty = 'loyalty',
  WholesaleBuyers = 'wholesale_buyers',
  LookbookOptins = 'lookbook_optins',
  GroupBuys = 'group_buys'
}

export function ListCrmIntegrationsItemSyncSourcesItemFromJSON(json: any): ListCrmIntegrationsItemSyncSourcesItem {
  return ListCrmIntegrationsItemSyncSourcesItemFromJSONTyped(json, false);
}

export function ListCrmIntegrationsItemSyncSourcesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCrmIntegrationsItemSyncSourcesItem {
  return json as ListCrmIntegrationsItemSyncSourcesItem;
}

export function ListCrmIntegrationsItemSyncSourcesItemToJSON(value?: ListCrmIntegrationsItemSyncSourcesItem | null): any {
  return value as any;
}

