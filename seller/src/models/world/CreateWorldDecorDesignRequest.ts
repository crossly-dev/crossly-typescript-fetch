import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldDecorDesignRequest {
  unlocksKey: string;
  slug: string;
  name: string;
  meshProfile: string;
  /**
   * COSM base units as a STRING (bigint with six decimals).
   */
  priceBaseUnits: string;
  meshParams?: { [key: string]: any; };
  description?: string;
  previewImageUrl?: string;
  maxSupply?: number | null;
}

export function CreateWorldDecorDesignRequestFromJSON(json: any): CreateWorldDecorDesignRequest {
  return CreateWorldDecorDesignRequestFromJSONTyped(json, false);
}

export function CreateWorldDecorDesignRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldDecorDesignRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unlocksKey': json['unlocksKey'],
    'slug': json['slug'],
    'name': json['name'],
    'meshProfile': json['meshProfile'],
    'priceBaseUnits': json['priceBaseUnits'],
    'meshParams': !exists(json, 'meshParams') ? undefined : json['meshParams'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'previewImageUrl': !exists(json, 'previewImageUrl') ? undefined : json['previewImageUrl'],
    'maxSupply': !exists(json, 'maxSupply') ? undefined : json['maxSupply'],
  };
}

export function CreateWorldDecorDesignRequestToJSON(value?: CreateWorldDecorDesignRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unlocksKey': value.unlocksKey,
    'slug': value.slug,
    'name': value.name,
    'meshProfile': value.meshProfile,
    'priceBaseUnits': value.priceBaseUnits,
    'meshParams': value.meshParams,
    'description': value.description,
    'previewImageUrl': value.previewImageUrl,
    'maxSupply': value.maxSupply,
  };
}

