import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldTransferRequestsItemFrom {
  userId: string;
  handle?: string | null;
  displayName?: string | null;
}

export function ListWorldTransferRequestsItemFromFromJSON(json: any): ListWorldTransferRequestsItemFrom {
  return ListWorldTransferRequestsItemFromFromJSONTyped(json, false);
}

export function ListWorldTransferRequestsItemFromFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldTransferRequestsItemFrom {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'handle': !exists(json, 'handle') ? undefined : json['handle'],
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
  };
}

export function ListWorldTransferRequestsItemFromToJSON(value?: ListWorldTransferRequestsItemFrom | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'handle': value.handle,
    'displayName': value.displayName,
  };
}

