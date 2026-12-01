import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerRentalResponseDataTimeline {
  key: GetBuyerRentalResponseDataTimelineKeyEnum;
  label: string;
  at?: string | null;
  done: boolean;
  current: boolean;
}

export enum GetBuyerRentalResponseDataTimelineKeyEnum {
  Requested = 'requested',
  Approved = 'approved',
  Shipped = 'shipped',
  Delivered = 'delivered',
  Returned = 'returned',
  Inspected = 'inspected',
  Settled = 'settled',
  ReturnShipped = 'return_shipped',
  InUse = 'in_use'
}

export function GetBuyerRentalResponseDataTimelineFromJSON(json: any): GetBuyerRentalResponseDataTimeline {
  return GetBuyerRentalResponseDataTimelineFromJSONTyped(json, false);
}

export function GetBuyerRentalResponseDataTimelineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerRentalResponseDataTimeline {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'at': !exists(json, 'at') ? undefined : json['at'],
    'done': json['done'],
    'current': json['current'],
  };
}

export function GetBuyerRentalResponseDataTimelineToJSON(value?: GetBuyerRentalResponseDataTimeline | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'at': value.at,
    'done': value.done,
    'current': value.current,
  };
}

