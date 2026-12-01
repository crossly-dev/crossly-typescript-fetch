import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerGroupBuyShareLinkResponseDataNext,
  GetBuyerGroupBuyShareLinkResponseDataNextFromJSON,
  GetBuyerGroupBuyShareLinkResponseDataNextFromJSONTyped,
  GetBuyerGroupBuyShareLinkResponseDataNextToJSON,
} from './GetBuyerGroupBuyShareLinkResponseDataNext.ts';

export interface GetBuyerGroupBuyShareLinkResponseData {
  url: string;
  text: string;
  imageUrl?: string | null;
  refCode?: string | null;
  next?: GetBuyerGroupBuyShareLinkResponseDataNext | null;
}

export function GetBuyerGroupBuyShareLinkResponseDataFromJSON(json: any): GetBuyerGroupBuyShareLinkResponseData {
  return GetBuyerGroupBuyShareLinkResponseDataFromJSONTyped(json, false);
}

export function GetBuyerGroupBuyShareLinkResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerGroupBuyShareLinkResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'url': json['url'],
    'text': json['text'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'refCode': !exists(json, 'refCode') ? undefined : json['refCode'],
    'next': !exists(json, 'next') ? undefined : GetBuyerGroupBuyShareLinkResponseDataNextFromJSON(json['next']),
  };
}

export function GetBuyerGroupBuyShareLinkResponseDataToJSON(value?: GetBuyerGroupBuyShareLinkResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'url': value.url,
    'text': value.text,
    'imageUrl': value.imageUrl,
    'refCode': value.refCode,
    'next': GetBuyerGroupBuyShareLinkResponseDataNextToJSON(value.next),
  };
}

