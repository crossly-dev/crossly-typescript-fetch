import { exists, mapValues } from '../../runtime.ts';
export interface ListCbxEarnTiersItem {
  slug: string;
  label: string;
  maturationDays: number;
  earnRateBps: number;
  isDefault: boolean;
}

export function ListCbxEarnTiersItemFromJSON(json: any): ListCbxEarnTiersItem {
  return ListCbxEarnTiersItemFromJSONTyped(json, false);
}

export function ListCbxEarnTiersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxEarnTiersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'label': json['label'],
    'maturationDays': json['maturationDays'],
    'earnRateBps': json['earnRateBps'],
    'isDefault': json['isDefault'],
  };
}

export function ListCbxEarnTiersItemToJSON(value?: ListCbxEarnTiersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'label': value.label,
    'maturationDays': value.maturationDays,
    'earnRateBps': value.earnRateBps,
    'isDefault': value.isDefault,
  };
}

