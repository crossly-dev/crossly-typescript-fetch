export enum UpdateShowroom2ResponseDataSettingsGroupByItem {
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
  colour = 'colour'
}

export function UpdateShowroom2ResponseDataSettingsGroupByItemFromJSON(json: any): UpdateShowroom2ResponseDataSettingsGroupByItem {
  return UpdateShowroom2ResponseDataSettingsGroupByItemFromJSONTyped(json, false);
}

export function UpdateShowroom2ResponseDataSettingsGroupByItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroom2ResponseDataSettingsGroupByItem {
  return json as UpdateShowroom2ResponseDataSettingsGroupByItem;
}

export function UpdateShowroom2ResponseDataSettingsGroupByItemToJSON(value?: UpdateShowroom2ResponseDataSettingsGroupByItem | null): any {
  return value as any;
}

