export enum ListWorldTransferRequestsItemActionsItem {
  Accept = 'accept',
  Cancel = 'cancel',
  Decline = 'decline',
  Expire = 'expire'
}

export function ListWorldTransferRequestsItemActionsItemFromJSON(json: any): ListWorldTransferRequestsItemActionsItem {
  return ListWorldTransferRequestsItemActionsItemFromJSONTyped(json, false);
}

export function ListWorldTransferRequestsItemActionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldTransferRequestsItemActionsItem {
  return json as ListWorldTransferRequestsItemActionsItem;
}

export function ListWorldTransferRequestsItemActionsItemToJSON(value?: ListWorldTransferRequestsItemActionsItem | null): any {
  return value as any;
}

