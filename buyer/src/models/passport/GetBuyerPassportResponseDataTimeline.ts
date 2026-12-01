import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerPassportResponseDataTimeline {
  kind: string;
  at: string;
  channel?: string | null;
}

export function GetBuyerPassportResponseDataTimelineFromJSON(json: any): GetBuyerPassportResponseDataTimeline {
  return GetBuyerPassportResponseDataTimelineFromJSONTyped(json, false);
}

export function GetBuyerPassportResponseDataTimelineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPassportResponseDataTimeline {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'at': json['at'],
    'channel': !exists(json, 'channel') ? undefined : json['channel'],
  };
}

export function GetBuyerPassportResponseDataTimelineToJSON(value?: GetBuyerPassportResponseDataTimeline | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'at': value.at,
    'channel': value.channel,
  };
}

