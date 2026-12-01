import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldAvatarWearableRequest {
  slug: string;
  name: string;
  slot: CreateWorldAvatarWearableRequestSlotEnum;
  meshProfile: string;
  /**
   * A STRING on the wire. COSM is a bigint with six decimals, and a
   * JSON number loses precision past about nine billion COSM.
   */
  priceBaseUnits: string;
  meshParams?: { [key: string]: any; };
  description?: string;
  previewImageUrl?: string;
  maxSupply?: number | null;
}

export enum CreateWorldAvatarWearableRequestSlotEnum {
  Head = 'avatar_head',
  Body = 'avatar_body',
  Outer = 'avatar_outer',
  Legs = 'avatar_legs',
  Feet = 'avatar_feet',
  Back = 'avatar_back'
}

export function CreateWorldAvatarWearableRequestFromJSON(json: any): CreateWorldAvatarWearableRequest {
  return CreateWorldAvatarWearableRequestFromJSONTyped(json, false);
}

export function CreateWorldAvatarWearableRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAvatarWearableRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'name': json['name'],
    'slot': json['slot'],
    'meshProfile': json['meshProfile'],
    'priceBaseUnits': json['priceBaseUnits'],
    'meshParams': !exists(json, 'meshParams') ? undefined : json['meshParams'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'previewImageUrl': !exists(json, 'previewImageUrl') ? undefined : json['previewImageUrl'],
    'maxSupply': !exists(json, 'maxSupply') ? undefined : json['maxSupply'],
  };
}

export function CreateWorldAvatarWearableRequestToJSON(value?: CreateWorldAvatarWearableRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'name': value.name,
    'slot': value.slot,
    'meshProfile': value.meshProfile,
    'priceBaseUnits': value.priceBaseUnits,
    'meshParams': value.meshParams,
    'description': value.description,
    'previewImageUrl': value.previewImageUrl,
    'maxSupply': value.maxSupply,
  };
}

