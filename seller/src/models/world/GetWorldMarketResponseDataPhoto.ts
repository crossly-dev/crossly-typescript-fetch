import { exists, mapValues } from '../../runtime.ts';
/**
 * The plot's photo (plot-photo.ts); null for a street.
 */
export interface GetWorldMarketResponseDataPhoto {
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
  source?: GetWorldMarketResponseDataPhotoSourceEnum;
  at?: string | null;
}

export enum GetWorldMarketResponseDataPhotoSourceEnum {
  Capture = 'capture',
  Render = 'render'
}

export function GetWorldMarketResponseDataPhotoFromJSON(json: any): GetWorldMarketResponseDataPhoto {
  return GetWorldMarketResponseDataPhotoFromJSONTyped(json, false);
}

export function GetWorldMarketResponseDataPhotoFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldMarketResponseDataPhoto {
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

export function GetWorldMarketResponseDataPhotoToJSON(value?: GetWorldMarketResponseDataPhoto | null): any {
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

