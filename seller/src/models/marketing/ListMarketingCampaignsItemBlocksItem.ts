import { exists, mapValues } from '../../runtime.ts';
export interface ListMarketingCampaignsItemBlocksItem {
  type: string;
  heading?: string;
  body?: string | null;
  imageUrl?: string | null;
  buttonLabel?: string | null;
  buttonUrl?: string | null;
  title?: string | null;
  code?: string;
  headline?: string | null;
  showId?: string;
  dropId?: string;
  label?: string;
  url?: string;
}

export function ListMarketingCampaignsItemBlocksItemFromJSON(json: any): ListMarketingCampaignsItemBlocksItem {
  return ListMarketingCampaignsItemBlocksItemFromJSONTyped(json, false);
}

export function ListMarketingCampaignsItemBlocksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketingCampaignsItemBlocksItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'type': json['type'],
    'heading': !exists(json, 'heading') ? undefined : json['heading'],
    'body': !exists(json, 'body') ? undefined : json['body'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'buttonLabel': !exists(json, 'buttonLabel') ? undefined : json['buttonLabel'],
    'buttonUrl': !exists(json, 'buttonUrl') ? undefined : json['buttonUrl'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'code': !exists(json, 'code') ? undefined : json['code'],
    'headline': !exists(json, 'headline') ? undefined : json['headline'],
    'showId': !exists(json, 'showId') ? undefined : json['showId'],
    'dropId': !exists(json, 'dropId') ? undefined : json['dropId'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'url': !exists(json, 'url') ? undefined : json['url'],
  };
}

export function ListMarketingCampaignsItemBlocksItemToJSON(value?: ListMarketingCampaignsItemBlocksItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'type': value.type,
    'heading': value.heading,
    'body': value.body,
    'imageUrl': value.imageUrl,
    'buttonLabel': value.buttonLabel,
    'buttonUrl': value.buttonUrl,
    'title': value.title,
    'code': value.code,
    'headline': value.headline,
    'showId': value.showId,
    'dropId': value.dropId,
    'label': value.label,
    'url': value.url,
  };
}

