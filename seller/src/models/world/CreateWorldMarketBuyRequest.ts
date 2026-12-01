import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldMarketBuyRequest {
  rail?: CreateWorldMarketBuyRequestRailEnum;
  /**
   * A client-made id per attempt: resending it after 3-D Secure never charges twice.
   */
  attemptId?: string | null;
  showroomId?: string | null;
  autopay?: boolean;
}

export enum CreateWorldMarketBuyRequestRailEnum {
  Cash = 'cash',
  Cbx = 'cbx'
}

export function CreateWorldMarketBuyRequestFromJSON(json: any): CreateWorldMarketBuyRequest {
  return CreateWorldMarketBuyRequestFromJSONTyped(json, false);
}

export function CreateWorldMarketBuyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMarketBuyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rail': !exists(json, 'rail') ? undefined : json['rail'],
    'attemptId': !exists(json, 'attemptId') ? undefined : json['attemptId'],
    'showroomId': !exists(json, 'showroomId') ? undefined : json['showroomId'],
    'autopay': !exists(json, 'autopay') ? undefined : json['autopay'],
  };
}

export function CreateWorldMarketBuyRequestToJSON(value?: CreateWorldMarketBuyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rail': value.rail,
    'attemptId': value.attemptId,
    'showroomId': value.showroomId,
    'autopay': value.autopay,
  };
}

