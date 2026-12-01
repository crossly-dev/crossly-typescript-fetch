import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialSceneResponseDataBreakdowns {
  facet: GetSpatialSceneResponseDataBreakdownsFacetEnum;
  distinct: number;
}

export enum GetSpatialSceneResponseDataBreakdownsFacetEnum {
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

export function GetSpatialSceneResponseDataBreakdownsFromJSON(json: any): GetSpatialSceneResponseDataBreakdowns {
  return GetSpatialSceneResponseDataBreakdownsFromJSONTyped(json, false);
}

export function GetSpatialSceneResponseDataBreakdownsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneResponseDataBreakdowns {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'facet': json['facet'],
    'distinct': json['distinct'],
  };
}

export function GetSpatialSceneResponseDataBreakdownsToJSON(value?: GetSpatialSceneResponseDataBreakdowns | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'facet': value.facet,
    'distinct': value.distinct,
  };
}

