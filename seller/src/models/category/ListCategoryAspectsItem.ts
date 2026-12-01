import { exists, mapValues } from '../../runtime.ts';
export interface ListCategoryAspectsItem {
  /**
   * Display + wire name on eBay; the key to use in `itemSpecifics`.
   */
  name: string;
  /**
   * Cross-marketplace normalized key (the aspect mesh's canonical key).
   */
  key: string;
  required: boolean;
  /**
   * 'SINGLE' (one value) or 'MULTI'.
   */
  cardinality: ListCategoryAspectsItemCardinalityEnum;
  /**
   * True when eBay enumerates no values here: any text is accepted.
   */
  freeText: boolean;
  values: Array<string>;
  /**
   * More known values exist than were returned.
   */
  valuesTruncated: boolean;
  /**
   * Marketplace -> the attribute name that marketplace's publish wire sends.
   */
  marketplaces: { [key: string]: any; };
}

export enum ListCategoryAspectsItemCardinalityEnum {
  Single = 'SINGLE',
  Multi = 'MULTI'
}

export function ListCategoryAspectsItemFromJSON(json: any): ListCategoryAspectsItem {
  return ListCategoryAspectsItemFromJSONTyped(json, false);
}

export function ListCategoryAspectsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCategoryAspectsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'key': json['key'],
    'required': json['required'],
    'cardinality': json['cardinality'],
    'freeText': json['freeText'],
    'values': json['values'],
    'valuesTruncated': json['valuesTruncated'],
    'marketplaces': json['marketplaces'],
  };
}

export function ListCategoryAspectsItemToJSON(value?: ListCategoryAspectsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'key': value.key,
    'required': value.required,
    'cardinality': value.cardinality,
    'freeText': value.freeText,
    'values': value.values,
    'valuesTruncated': value.valuesTruncated,
    'marketplaces': value.marketplaces,
  };
}

