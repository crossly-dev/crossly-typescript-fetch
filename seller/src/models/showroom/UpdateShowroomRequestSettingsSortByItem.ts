export enum UpdateShowroomRequestSettingsSortByItem {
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

export function UpdateShowroomRequestSettingsSortByItemFromJSON(json: any): UpdateShowroomRequestSettingsSortByItem {
  return UpdateShowroomRequestSettingsSortByItemFromJSONTyped(json, false);
}

export function UpdateShowroomRequestSettingsSortByItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroomRequestSettingsSortByItem {
  return json as UpdateShowroomRequestSettingsSortByItem;
}

export function UpdateShowroomRequestSettingsSortByItemToJSON(value?: UpdateShowroomRequestSettingsSortByItem | null): any {
  return value as any;
}

