import { exists, mapValues } from '../../runtime.ts';
export interface GetBookReceiptInboxResponseData {
  address: string;
  isActive: boolean;
  pendingCount: number;
  lastReceivedAt?: string | null;
}

export function GetBookReceiptInboxResponseDataFromJSON(json: any): GetBookReceiptInboxResponseData {
  return GetBookReceiptInboxResponseDataFromJSONTyped(json, false);
}

export function GetBookReceiptInboxResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookReceiptInboxResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'address': json['address'],
    'isActive': json['isActive'],
    'pendingCount': json['pendingCount'],
    'lastReceivedAt': !exists(json, 'lastReceivedAt') ? undefined : json['lastReceivedAt'],
  };
}

export function GetBookReceiptInboxResponseDataToJSON(value?: GetBookReceiptInboxResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'address': value.address,
    'isActive': value.isActive,
    'pendingCount': value.pendingCount,
    'lastReceivedAt': value.lastReceivedAt,
  };
}

