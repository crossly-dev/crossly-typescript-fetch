import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketShareSeryUpdateRequest {
  kind: CreateVaultMarketShareSeryUpdateRequestKindEnum;
  title: string;
  body: string;
  mediaUrl?: any | null;
  holdersOnly?: boolean | null;
}

export enum CreateVaultMarketShareSeryUpdateRequestKindEnum {
  Condition = 'condition',
  Event = 'event',
  Story = 'story',
  Provenance = 'provenance',
  Appraisal = 'appraisal',
  Exhibition = 'exhibition'
}

export function CreateVaultMarketShareSeryUpdateRequestFromJSON(json: any): CreateVaultMarketShareSeryUpdateRequest {
  return CreateVaultMarketShareSeryUpdateRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketShareSeryUpdateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareSeryUpdateRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'title': json['title'],
    'body': json['body'],
    'mediaUrl': !exists(json, 'mediaUrl') ? undefined : json['mediaUrl'],
    'holdersOnly': !exists(json, 'holdersOnly') ? undefined : json['holdersOnly'],
  };
}

export function CreateVaultMarketShareSeryUpdateRequestToJSON(value?: CreateVaultMarketShareSeryUpdateRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'title': value.title,
    'body': value.body,
    'mediaUrl': value.mediaUrl,
    'holdersOnly': value.holdersOnly,
  };
}

