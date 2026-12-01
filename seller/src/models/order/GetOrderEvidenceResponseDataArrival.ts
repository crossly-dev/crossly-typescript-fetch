import { exists, mapValues } from '../../runtime.ts';
export interface GetOrderEvidenceResponseDataArrival {
  state: GetOrderEvidenceResponseDataArrivalStateEnum;
  windowHours: number;
  requestedAt?: Date | null;
  /**
   * When the window shuts. Null when nothing was ever asked.
   */
  closesAt?: Date | null;
  detail: string;
  photos: Array<string>;
}

export enum GetOrderEvidenceResponseDataArrivalStateEnum {
  Declined = 'declined',
  Submitted = 'submitted',
  NotRequested = 'not_requested',
  Awaiting = 'awaiting',
  WindowClosed = 'window_closed'
}

export function GetOrderEvidenceResponseDataArrivalFromJSON(json: any): GetOrderEvidenceResponseDataArrival {
  return GetOrderEvidenceResponseDataArrivalFromJSONTyped(json, false);
}

export function GetOrderEvidenceResponseDataArrivalFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderEvidenceResponseDataArrival {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'state': json['state'],
    'windowHours': json['windowHours'],
    'requestedAt': !exists(json, 'requestedAt') ? undefined : (json['requestedAt'] === null ? null : new Date(json['requestedAt'])),
    'closesAt': !exists(json, 'closesAt') ? undefined : (json['closesAt'] === null ? null : new Date(json['closesAt'])),
    'detail': json['detail'],
    'photos': json['photos'],
  };
}

export function GetOrderEvidenceResponseDataArrivalToJSON(value?: GetOrderEvidenceResponseDataArrival | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'state': value.state,
    'windowHours': value.windowHours,
    'requestedAt': value.requestedAt === undefined ? undefined : (value.requestedAt === null ? null : value.requestedAt.toISOString()),
    'closesAt': value.closesAt === undefined ? undefined : (value.closesAt === null ? null : value.closesAt.toISOString()),
    'detail': value.detail,
    'photos': value.photos,
  };
}

