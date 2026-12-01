import { exists, mapValues } from '../../runtime.ts';
export interface GetDesignToolResponseData {
  connected: boolean;
  accountLabel?: string | null;
  /**
   * Canva: signed in (has a refresh token), not just the app saved.
   */
  ready?: boolean | null;
  id?: string | null;
  connectedAt?: Date | null;
  lastUsedAt?: Date | null;
  storefrontId?: string | null;
  tool: GetDesignToolResponseDataToolEnum;
}

export enum GetDesignToolResponseDataToolEnum {
  Figma = 'figma',
  Canva = 'canva'
}

export function GetDesignToolResponseDataFromJSON(json: any): GetDesignToolResponseData {
  return GetDesignToolResponseDataFromJSONTyped(json, false);
}

export function GetDesignToolResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDesignToolResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'connected': json['connected'],
    'accountLabel': !exists(json, 'accountLabel') ? undefined : json['accountLabel'],
    'ready': !exists(json, 'ready') ? undefined : json['ready'],
    'id': !exists(json, 'id') ? undefined : json['id'],
    'connectedAt': !exists(json, 'connectedAt') ? undefined : (json['connectedAt'] === null ? null : new Date(json['connectedAt'])),
    'lastUsedAt': !exists(json, 'lastUsedAt') ? undefined : (json['lastUsedAt'] === null ? null : new Date(json['lastUsedAt'])),
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'tool': json['tool'],
  };
}

export function GetDesignToolResponseDataToJSON(value?: GetDesignToolResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'connected': value.connected,
    'accountLabel': value.accountLabel,
    'ready': value.ready,
    'id': value.id,
    'connectedAt': value.connectedAt === undefined ? undefined : (value.connectedAt === null ? null : value.connectedAt.toISOString()),
    'lastUsedAt': value.lastUsedAt === undefined ? undefined : (value.lastUsedAt === null ? null : value.lastUsedAt.toISOString()),
    'storefrontId': value.storefrontId,
    'tool': value.tool,
  };
}

