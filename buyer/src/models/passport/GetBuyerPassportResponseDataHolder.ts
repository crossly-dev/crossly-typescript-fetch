import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerPassportResponseDataHolder {
  kind: string;
  since?: string;
  channel?: string;
}

export function GetBuyerPassportResponseDataHolderFromJSON(json: any): GetBuyerPassportResponseDataHolder {
  return GetBuyerPassportResponseDataHolderFromJSONTyped(json, false);
}

export function GetBuyerPassportResponseDataHolderFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPassportResponseDataHolder {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'since': !exists(json, 'since') ? undefined : json['since'],
    'channel': !exists(json, 'channel') ? undefined : json['channel'],
  };
}

export function GetBuyerPassportResponseDataHolderToJSON(value?: GetBuyerPassportResponseDataHolder | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'since': value.since,
    'channel': value.channel,
  };
}

