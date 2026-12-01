import { exists, mapValues } from '../../runtime.ts';
export interface ShareImageResponseData {
  kind: ShareImageResponseDataKindEnum;
  /**
   * Absolute url of the PNG: the CDN object, or the api route on a box without a bucket.
   */
  imageUrl: string;
  /**
   * Absolute url of the buyer page.
   */
  pageUrl: string;
  bucket: string;
  title: string;
  description: string;
}

export enum ShareImageResponseDataKindEnum {
  Drop = 'drop',
  LiveShow = 'live_show',
  Event = 'event',
  GroupBuy = 'group_buy'
}

export function ShareImageResponseDataFromJSON(json: any): ShareImageResponseData {
  return ShareImageResponseDataFromJSONTyped(json, false);
}

export function ShareImageResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): ShareImageResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'imageUrl': json['imageUrl'],
    'pageUrl': json['pageUrl'],
    'bucket': json['bucket'],
    'title': json['title'],
    'description': json['description'],
  };
}

export function ShareImageResponseDataToJSON(value?: ShareImageResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'imageUrl': value.imageUrl,
    'pageUrl': value.pageUrl,
    'bucket': value.bucket,
    'title': value.title,
    'description': value.description,
  };
}

