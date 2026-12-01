export enum ListWorldDecorCatalogueItemBuyWithItem {
  Cosm = 'cosm',
  Cbx = 'cbx'
}

export function ListWorldDecorCatalogueItemBuyWithItemFromJSON(json: any): ListWorldDecorCatalogueItemBuyWithItem {
  return ListWorldDecorCatalogueItemBuyWithItemFromJSONTyped(json, false);
}

export function ListWorldDecorCatalogueItemBuyWithItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldDecorCatalogueItemBuyWithItem {
  return json as ListWorldDecorCatalogueItemBuyWithItem;
}

export function ListWorldDecorCatalogueItemBuyWithItemToJSON(value?: ListWorldDecorCatalogueItemBuyWithItem | null): any {
  return value as any;
}

