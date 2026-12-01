import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerPacksItemTiers {
  id: string;
  name: string;
  weight: number;
  oddsPct: number;
  available: number;
  minValueCents?: number | null;
  maxValueCents?: number | null;
  avgValueCents: number;
}

export function ListBuyerPacksItemTiersFromJSON(json: any): ListBuyerPacksItemTiers {
  return ListBuyerPacksItemTiersFromJSONTyped(json, false);
}

export function ListBuyerPacksItemTiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerPacksItemTiers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'weight': json['weight'],
    'oddsPct': json['oddsPct'],
    'available': json['available'],
    'minValueCents': !exists(json, 'minValueCents') ? undefined : json['minValueCents'],
    'maxValueCents': !exists(json, 'maxValueCents') ? undefined : json['maxValueCents'],
    'avgValueCents': json['avgValueCents'],
  };
}

export function ListBuyerPacksItemTiersToJSON(value?: ListBuyerPacksItemTiers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'weight': value.weight,
    'oddsPct': value.oddsPct,
    'available': value.available,
    'minValueCents': value.minValueCents,
    'maxValueCents': value.maxValueCents,
    'avgValueCents': value.avgValueCents,
  };
}

