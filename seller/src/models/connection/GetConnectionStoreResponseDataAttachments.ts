import { exists, mapValues } from '../../runtime.ts';
export interface GetConnectionStoreResponseDataAttachments {
  storefrontId: string;
  kind: GetConnectionStoreResponseDataAttachmentsKindEnum;
  connectionId: string;
  platform: string;
  isDefault: boolean;
  isHome: boolean;
}

export enum GetConnectionStoreResponseDataAttachmentsKindEnum {
  Api = 'api',
  Cookie = 'cookie'
}

export function GetConnectionStoreResponseDataAttachmentsFromJSON(json: any): GetConnectionStoreResponseDataAttachments {
  return GetConnectionStoreResponseDataAttachmentsFromJSONTyped(json, false);
}

export function GetConnectionStoreResponseDataAttachmentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionStoreResponseDataAttachments {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefrontId': json['storefrontId'],
    'kind': json['kind'],
    'connectionId': json['connectionId'],
    'platform': json['platform'],
    'isDefault': json['isDefault'],
    'isHome': json['isHome'],
  };
}

export function GetConnectionStoreResponseDataAttachmentsToJSON(value?: GetConnectionStoreResponseDataAttachments | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storefrontId': value.storefrontId,
    'kind': value.kind,
    'connectionId': value.connectionId,
    'platform': value.platform,
    'isDefault': value.isDefault,
    'isHome': value.isHome,
  };
}

