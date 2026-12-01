export enum GetSpatialPublicResponseDataProfileDefaultSortByItem {
  brand = 'brand',
  label = 'label',
  status = 'status',
  age = 'age',
  condition = 'condition',
  size = 'size',
  title = 'title',
  valueOption = 'value',
  set = 'set',
  year = 'year',
  team = 'team',
  grade = 'grade',
  game = 'game',
  franchise = 'franchise',
  era = 'era',
  genre = 'genre',
  colour = 'colour',
  exhibitor = 'exhibitor'
}

export function GetSpatialPublicResponseDataProfileDefaultSortByItemFromJSON(json: any): GetSpatialPublicResponseDataProfileDefaultSortByItem {
  return GetSpatialPublicResponseDataProfileDefaultSortByItemFromJSONTyped(json, false);
}

export function GetSpatialPublicResponseDataProfileDefaultSortByItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPublicResponseDataProfileDefaultSortByItem {
  return json as GetSpatialPublicResponseDataProfileDefaultSortByItem;
}

export function GetSpatialPublicResponseDataProfileDefaultSortByItemToJSON(value?: GetSpatialPublicResponseDataProfileDefaultSortByItem | null): any {
  return value as any;
}

