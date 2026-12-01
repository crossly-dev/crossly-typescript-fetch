export enum GetSpatialPublicResponseDataProfileDefaultGroupByItem {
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

export function GetSpatialPublicResponseDataProfileDefaultGroupByItemFromJSON(json: any): GetSpatialPublicResponseDataProfileDefaultGroupByItem {
  return GetSpatialPublicResponseDataProfileDefaultGroupByItemFromJSONTyped(json, false);
}

export function GetSpatialPublicResponseDataProfileDefaultGroupByItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPublicResponseDataProfileDefaultGroupByItem {
  return json as GetSpatialPublicResponseDataProfileDefaultGroupByItem;
}

export function GetSpatialPublicResponseDataProfileDefaultGroupByItemToJSON(value?: GetSpatialPublicResponseDataProfileDefaultGroupByItem | null): any {
  return value as any;
}

