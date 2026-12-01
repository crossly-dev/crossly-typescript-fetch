import { exists, mapValues } from '../../runtime.ts';
export interface ListMarketGradersItem {
  slug: string;
  name: string;
  categorySlugs: Array<string>;
  scale: ListMarketGradersItemScaleEnum;
  grades: Array<string>;
  qualifiers: Array<string>;
  sealGrades: Array<string>;
}

export enum ListMarketGradersItemScaleEnum {
  Numeric = 'numeric',
  Sheldon = 'sheldon',
  Dual = 'dual',
  Hundred = 'hundred'
}

export function ListMarketGradersItemFromJSON(json: any): ListMarketGradersItem {
  return ListMarketGradersItemFromJSONTyped(json, false);
}

export function ListMarketGradersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketGradersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'name': json['name'],
    'categorySlugs': json['categorySlugs'],
    'scale': json['scale'],
    'grades': json['grades'],
    'qualifiers': json['qualifiers'],
    'sealGrades': json['sealGrades'],
  };
}

export function ListMarketGradersItemToJSON(value?: ListMarketGradersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'name': value.name,
    'categorySlugs': value.categorySlugs,
    'scale': value.scale,
    'grades': value.grades,
    'qualifiers': value.qualifiers,
    'sealGrades': value.sealGrades,
  };
}

