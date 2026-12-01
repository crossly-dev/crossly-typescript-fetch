import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldExperienceReceiptsItemDrop {
  id: string;
  name: string;
  kind: string;
  rarity?: string | null;
}

export function ListWorldExperienceReceiptsItemDropFromJSON(json: any): ListWorldExperienceReceiptsItemDrop {
  return ListWorldExperienceReceiptsItemDropFromJSONTyped(json, false);
}

export function ListWorldExperienceReceiptsItemDropFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceReceiptsItemDrop {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'kind': json['kind'],
    'rarity': !exists(json, 'rarity') ? undefined : json['rarity'],
  };
}

export function ListWorldExperienceReceiptsItemDropToJSON(value?: ListWorldExperienceReceiptsItemDrop | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'kind': value.kind,
    'rarity': value.rarity,
  };
}

