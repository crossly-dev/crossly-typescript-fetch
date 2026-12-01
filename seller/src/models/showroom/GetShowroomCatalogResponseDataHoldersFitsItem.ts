export enum GetShowroomCatalogResponseDataHoldersFitsItem {
  Table = 'table',
  Bin = 'bin',
  Case = 'case',
  Shelf = 'shelf',
  Wall = 'wall',
  Rack = 'rack'
}

export function GetShowroomCatalogResponseDataHoldersFitsItemFromJSON(json: any): GetShowroomCatalogResponseDataHoldersFitsItem {
  return GetShowroomCatalogResponseDataHoldersFitsItemFromJSONTyped(json, false);
}

export function GetShowroomCatalogResponseDataHoldersFitsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShowroomCatalogResponseDataHoldersFitsItem {
  return json as GetShowroomCatalogResponseDataHoldersFitsItem;
}

export function GetShowroomCatalogResponseDataHoldersFitsItemToJSON(value?: GetShowroomCatalogResponseDataHoldersFitsItem | null): any {
  return value as any;
}

