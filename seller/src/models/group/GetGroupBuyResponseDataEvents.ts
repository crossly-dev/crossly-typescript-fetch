import { exists, mapValues } from '../../runtime.ts';
export interface GetGroupBuyResponseDataEvents {
  id: string;
  kind: string;
  data: { [key: string]: any; };
  createdAt: string;
}

export function GetGroupBuyResponseDataEventsFromJSON(json: any): GetGroupBuyResponseDataEvents {
  return GetGroupBuyResponseDataEventsFromJSONTyped(json, false);
}

export function GetGroupBuyResponseDataEventsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGroupBuyResponseDataEvents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'data': json['data'],
    'createdAt': json['createdAt'],
  };
}

export function GetGroupBuyResponseDataEventsToJSON(value?: GetGroupBuyResponseDataEvents | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'data': value.data,
    'createdAt': value.createdAt,
  };
}

