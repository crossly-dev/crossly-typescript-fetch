import { exists, mapValues } from '../../runtime.ts';
export interface CreateConnectionStoreAttachRequest {
  kind: CreateConnectionStoreAttachRequestKindEnum;
  connectionId: string;
  /**
   * Another of the owner's stores instead of the request's (owner only).
   */
  storefrontId?: string;
}

export enum CreateConnectionStoreAttachRequestKindEnum {
  Api = 'api',
  Cookie = 'cookie'
}

export function CreateConnectionStoreAttachRequestFromJSON(json: any): CreateConnectionStoreAttachRequest {
  return CreateConnectionStoreAttachRequestFromJSONTyped(json, false);
}

export function CreateConnectionStoreAttachRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionStoreAttachRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'connectionId': json['connectionId'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
  };
}

export function CreateConnectionStoreAttachRequestToJSON(value?: CreateConnectionStoreAttachRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'connectionId': value.connectionId,
    'storefrontId': value.storefrontId,
  };
}

