export enum GetSearchResponseParsedTypesItem {
  Sales = 'sales',
  Listings = 'listings',
  Inventory = 'inventory',
  Orders = 'orders',
  Offers = 'offers',
  Conversations = 'conversations',
  Returns = 'returns',
  Customers = 'customers',
  Shipments = 'shipments'
}

export function GetSearchResponseParsedTypesItemFromJSON(json: any): GetSearchResponseParsedTypesItem {
  return GetSearchResponseParsedTypesItemFromJSONTyped(json, false);
}

export function GetSearchResponseParsedTypesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSearchResponseParsedTypesItem {
  return json as GetSearchResponseParsedTypesItem;
}

export function GetSearchResponseParsedTypesItemToJSON(value?: GetSearchResponseParsedTypesItem | null): any {
  return value as any;
}

