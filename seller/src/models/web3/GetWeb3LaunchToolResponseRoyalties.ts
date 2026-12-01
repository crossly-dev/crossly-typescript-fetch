import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3LaunchToolResponseRoyalties {
  bps: number;
  receiver: string;
  fromDefault: boolean;
}

export function GetWeb3LaunchToolResponseRoyaltiesFromJSON(json: any): GetWeb3LaunchToolResponseRoyalties {
  return GetWeb3LaunchToolResponseRoyaltiesFromJSONTyped(json, false);
}

export function GetWeb3LaunchToolResponseRoyaltiesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3LaunchToolResponseRoyalties {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bps': json['bps'],
    'receiver': json['receiver'],
    'fromDefault': json['fromDefault'],
  };
}

export function GetWeb3LaunchToolResponseRoyaltiesToJSON(value?: GetWeb3LaunchToolResponseRoyalties | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bps': value.bps,
    'receiver': value.receiver,
    'fromDefault': value.fromDefault,
  };
}

