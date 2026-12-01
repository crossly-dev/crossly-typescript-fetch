export enum CreateCrmIntegrationRequestSyncSourcesItem {
  Orders = 'orders',
  Loyalty = 'loyalty',
  WholesaleBuyers = 'wholesale_buyers',
  LookbookOptins = 'lookbook_optins',
  GroupBuys = 'group_buys'
}

export function CreateCrmIntegrationRequestSyncSourcesItemFromJSON(json: any): CreateCrmIntegrationRequestSyncSourcesItem {
  return CreateCrmIntegrationRequestSyncSourcesItemFromJSONTyped(json, false);
}

export function CreateCrmIntegrationRequestSyncSourcesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCrmIntegrationRequestSyncSourcesItem {
  return json as CreateCrmIntegrationRequestSyncSourcesItem;
}

export function CreateCrmIntegrationRequestSyncSourcesItemToJSON(value?: CreateCrmIntegrationRequestSyncSourcesItem | null): any {
  return value as any;
}

