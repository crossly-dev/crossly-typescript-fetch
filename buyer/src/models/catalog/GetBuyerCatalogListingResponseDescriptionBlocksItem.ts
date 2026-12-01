import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCatalogListingResponseDescriptionBlocksItem {
  type: string;
  text?: string;
  inlines?: Array<{ [key: string]: any; }>;
  ordered?: boolean;
  items?: Array<Array<{ [key: string]: any; }>>;
  rows?: Array<{ [key: string]: any; }>;
}

export function GetBuyerCatalogListingResponseDescriptionBlocksItemFromJSON(json: any): GetBuyerCatalogListingResponseDescriptionBlocksItem {
  return GetBuyerCatalogListingResponseDescriptionBlocksItemFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingResponseDescriptionBlocksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingResponseDescriptionBlocksItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'type': json['type'],
    'text': !exists(json, 'text') ? undefined : json['text'],
    'inlines': !exists(json, 'inlines') ? undefined : json['inlines'],
    'ordered': !exists(json, 'ordered') ? undefined : json['ordered'],
    'items': !exists(json, 'items') ? undefined : json['items'],
    'rows': !exists(json, 'rows') ? undefined : json['rows'],
  };
}

export function GetBuyerCatalogListingResponseDescriptionBlocksItemToJSON(value?: GetBuyerCatalogListingResponseDescriptionBlocksItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'type': value.type,
    'text': value.text,
    'inlines': value.inlines,
    'ordered': value.ordered,
    'items': value.items,
    'rows': value.rows,
  };
}

