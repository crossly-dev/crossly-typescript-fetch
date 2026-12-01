export enum GetSpatialSpaceResponseDataSpacesFacetsItem {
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

export function GetSpatialSpaceResponseDataSpacesFacetsItemFromJSON(json: any): GetSpatialSpaceResponseDataSpacesFacetsItem {
  return GetSpatialSpaceResponseDataSpacesFacetsItemFromJSONTyped(json, false);
}

export function GetSpatialSpaceResponseDataSpacesFacetsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSpaceResponseDataSpacesFacetsItem {
  return json as GetSpatialSpaceResponseDataSpacesFacetsItem;
}

export function GetSpatialSpaceResponseDataSpacesFacetsItemToJSON(value?: GetSpatialSpaceResponseDataSpacesFacetsItem | null): any {
  return value as any;
}

