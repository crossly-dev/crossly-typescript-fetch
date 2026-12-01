import { exists, mapValues } from '../../runtime.ts';
/**
 * Its photo: a cached frontage render or an in-world capture (plot-photo.ts).
 */
export interface GetWorldPropertyRentalResponseDataPhoto {
  /**
   * The stored image, or null when none was made yet.
   */
  url?: string | null;
  /**
   * The key of what the plot looks like now.
   */
  buildKey: string;
  /**
   * The stored image shows what is there now (its key is `buildKey`).
   */
  current: boolean;
  source?: GetWorldPropertyRentalResponseDataPhotoSourceEnum;
  at?: string | null;
}

export enum GetWorldPropertyRentalResponseDataPhotoSourceEnum {
  Capture = 'capture',
  Render = 'render'
}

export function GetWorldPropertyRentalResponseDataPhotoFromJSON(json: any): GetWorldPropertyRentalResponseDataPhoto {
  return GetWorldPropertyRentalResponseDataPhotoFromJSONTyped(json, false);
}

export function GetWorldPropertyRentalResponseDataPhotoFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPropertyRentalResponseDataPhoto {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'url': !exists(json, 'url') ? undefined : json['url'],
    'buildKey': json['buildKey'],
    'current': json['current'],
    'source': !exists(json, 'source') ? undefined : json['source'],
    'at': !exists(json, 'at') ? undefined : json['at'],
  };
}

export function GetWorldPropertyRentalResponseDataPhotoToJSON(value?: GetWorldPropertyRentalResponseDataPhoto | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'url': value.url,
    'buildKey': value.buildKey,
    'current': value.current,
    'source': value.source,
    'at': value.at,
  };
}

