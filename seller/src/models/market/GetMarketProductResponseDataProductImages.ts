import { exists, mapValues } from '../../runtime.ts';
export interface GetMarketProductResponseDataProductImages {
  /**
   * Still angles, hero first. Empty when the product has only its hero.
   */
  photos: Array<{ [key: string]: any; }>;
  /**
   * 360 frames in rotation order; empty when the product has no spin.
   */
  spin: Array<string>;
}

export function GetMarketProductResponseDataProductImagesFromJSON(json: any): GetMarketProductResponseDataProductImages {
  return GetMarketProductResponseDataProductImagesFromJSONTyped(json, false);
}

export function GetMarketProductResponseDataProductImagesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketProductResponseDataProductImages {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'photos': json['photos'],
    'spin': json['spin'],
  };
}

export function GetMarketProductResponseDataProductImagesToJSON(value?: GetMarketProductResponseDataProductImages | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'photos': value.photos,
    'spin': value.spin,
  };
}

