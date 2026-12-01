import { exists, mapValues } from '../../runtime.ts';
export interface GetChannelAccountDefaultResponse {
  /**
   * The store these defaults belong to (null = a seller with no store yet).
   */
  storefrontId?: string | null;
  /**
   * What a manual stock edit does on accounts without their own choice.
   */
  stockPush: GetChannelAccountDefaultResponseStockPushEnum;
  /**
   * No row: the built-in default ('ask').
   */
  isDefault: boolean;
  updatedAt?: Date | null;
}

export enum GetChannelAccountDefaultResponseStockPushEnum {
  Always = 'always',
  Never = 'never',
  Ask = 'ask'
}

export function GetChannelAccountDefaultResponseFromJSON(json: any): GetChannelAccountDefaultResponse {
  return GetChannelAccountDefaultResponseFromJSONTyped(json, false);
}

export function GetChannelAccountDefaultResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetChannelAccountDefaultResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'stockPush': json['stockPush'],
    'isDefault': json['isDefault'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : (json['updatedAt'] === null ? null : new Date(json['updatedAt'])),
  };
}

export function GetChannelAccountDefaultResponseToJSON(value?: GetChannelAccountDefaultResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storefrontId': value.storefrontId,
    'stockPush': value.stockPush,
    'isDefault': value.isDefault,
    'updatedAt': value.updatedAt === undefined ? undefined : (value.updatedAt === null ? null : value.updatedAt.toISOString()),
  };
}

