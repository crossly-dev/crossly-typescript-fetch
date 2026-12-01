import { exists, mapValues } from '../../runtime.ts';
export interface UpdateChannelAccountDefaultRequest {
  stockPush: UpdateChannelAccountDefaultRequestStockPushEnum;
}

export enum UpdateChannelAccountDefaultRequestStockPushEnum {
  Always = 'always',
  Ask = 'ask',
  Never = 'never'
}

export function UpdateChannelAccountDefaultRequestFromJSON(json: any): UpdateChannelAccountDefaultRequest {
  return UpdateChannelAccountDefaultRequestFromJSONTyped(json, false);
}

export function UpdateChannelAccountDefaultRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateChannelAccountDefaultRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'stockPush': json['stockPush'],
  };
}

export function UpdateChannelAccountDefaultRequestToJSON(value?: UpdateChannelAccountDefaultRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'stockPush': value.stockPush,
  };
}

