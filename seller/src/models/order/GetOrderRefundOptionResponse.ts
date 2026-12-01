import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticProgramResponseDataTrendSeries,
  GetAnalyticProgramResponseDataTrendSeriesFromJSON,
  GetAnalyticProgramResponseDataTrendSeriesFromJSONTyped,
  GetAnalyticProgramResponseDataTrendSeriesToJSON,
} from '../analytic/GetAnalyticProgramResponseDataTrendSeries.ts';

export interface GetOrderRefundOptionResponse {
  orderId: string;
  platform: string;
  supported: boolean;
  full: boolean;
  partial: boolean;
  partialCap?: GetOrderRefundOptionResponsePartialCapEnum;
  beforeShipment: boolean;
  reasons?: Array<GetAnalyticProgramResponseDataTrendSeries> | null;
  comment: boolean;
  cancelsSale: boolean;
  untilCompleted: boolean;
  windowClosed: boolean;
  note?: string | null;
}

export enum GetOrderRefundOptionResponsePartialCapEnum {
  Item = 'item',
  Total = 'total'
}

export function GetOrderRefundOptionResponseFromJSON(json: any): GetOrderRefundOptionResponse {
  return GetOrderRefundOptionResponseFromJSONTyped(json, false);
}

export function GetOrderRefundOptionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderRefundOptionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'platform': json['platform'],
    'supported': json['supported'],
    'full': json['full'],
    'partial': json['partial'],
    'partialCap': !exists(json, 'partialCap') ? undefined : json['partialCap'],
    'beforeShipment': json['beforeShipment'],
    'reasons': !exists(json, 'reasons') ? undefined : (json['reasons'] === null ? null : (json['reasons'] as Array<any>).map(GetAnalyticProgramResponseDataTrendSeriesFromJSON)),
    'comment': json['comment'],
    'cancelsSale': json['cancelsSale'],
    'untilCompleted': json['untilCompleted'],
    'windowClosed': json['windowClosed'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function GetOrderRefundOptionResponseToJSON(value?: GetOrderRefundOptionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'platform': value.platform,
    'supported': value.supported,
    'full': value.full,
    'partial': value.partial,
    'partialCap': value.partialCap,
    'beforeShipment': value.beforeShipment,
    'reasons': value.reasons === undefined ? undefined : (value.reasons === null ? null : (value.reasons as Array<any>).map(GetAnalyticProgramResponseDataTrendSeriesToJSON)),
    'comment': value.comment,
    'cancelsSale': value.cancelsSale,
    'untilCompleted': value.untilCompleted,
    'windowClosed': value.windowClosed,
    'note': value.note,
  };
}

