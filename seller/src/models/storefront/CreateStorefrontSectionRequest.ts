import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontSectionRequest {
  kind?: CreateStorefrontSectionRequestKindEnum;
  title?: string;
  listingIds?: Array<string>;
  config?: { [key: string]: any; };
  visible?: boolean;
}

export enum CreateStorefrontSectionRequestKindEnum {
  Listings = 'listings',
  Collections = 'collections',
  About = 'about',
  Faq = 'faq',
  Social = 'social',
  Policies = 'policies',
  Hero = 'hero',
  Announcement = 'announcement',
  Creations = 'creations'
}

export function CreateStorefrontSectionRequestFromJSON(json: any): CreateStorefrontSectionRequest {
  return CreateStorefrontSectionRequestFromJSONTyped(json, false);
}

export function CreateStorefrontSectionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSectionRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': !exists(json, 'kind') ? undefined : json['kind'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'listingIds': !exists(json, 'listingIds') ? undefined : json['listingIds'],
    'config': !exists(json, 'config') ? undefined : json['config'],
    'visible': !exists(json, 'visible') ? undefined : json['visible'],
  };
}

export function CreateStorefrontSectionRequestToJSON(value?: CreateStorefrontSectionRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'title': value.title,
    'listingIds': value.listingIds,
    'config': value.config,
    'visible': value.visible,
  };
}

