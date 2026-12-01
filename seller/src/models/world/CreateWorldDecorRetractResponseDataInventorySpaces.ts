import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldDecorRetractResponseDataInventorySpaces {
  kind: CreateWorldDecorRetractResponseDataInventorySpacesKindEnum;
  /**
   * The home / scene / booking / street id.
   */
  id: string;
  /**
   * What a person calls it: "Your home", the room's name, "Stall on Maple Row".
   */
  name: string;
  /**
   * A street's slug (its decor route is by slug).
   */
  slug?: string | null;
}

export enum CreateWorldDecorRetractResponseDataInventorySpacesKindEnum {
  Home = 'home',
  Shop = 'shop',
  Street = 'street',
  Stall = 'stall'
}

export function CreateWorldDecorRetractResponseDataInventorySpacesFromJSON(json: any): CreateWorldDecorRetractResponseDataInventorySpaces {
  return CreateWorldDecorRetractResponseDataInventorySpacesFromJSONTyped(json, false);
}

export function CreateWorldDecorRetractResponseDataInventorySpacesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldDecorRetractResponseDataInventorySpaces {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'id': json['id'],
    'name': json['name'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
  };
}

export function CreateWorldDecorRetractResponseDataInventorySpacesToJSON(value?: CreateWorldDecorRetractResponseDataInventorySpaces | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'id': value.id,
    'name': value.name,
    'slug': value.slug,
  };
}

