import { exists, mapValues } from '../../runtime.ts';
export interface CreateInventoryCsvImportResponseRows {
  line: number;
  action: CreateInventoryCsvImportResponseRowsActionEnum;
  /**
   * Set after a commit: the item written. On a dry run, only for an update of an item already on file.
   */
  itemId?: string | null;
  /**
   * Set after a commit, on a create: the draft listing that holds the row's price.
   */
  listingId?: string | null;
}

export enum CreateInventoryCsvImportResponseRowsActionEnum {
  Over = 'over',
  Update = 'update',
  Create = 'create'
}

export function CreateInventoryCsvImportResponseRowsFromJSON(json: any): CreateInventoryCsvImportResponseRows {
  return CreateInventoryCsvImportResponseRowsFromJSONTyped(json, false);
}

export function CreateInventoryCsvImportResponseRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryCsvImportResponseRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'line': json['line'],
    'action': json['action'],
    'itemId': !exists(json, 'itemId') ? undefined : json['itemId'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
  };
}

export function CreateInventoryCsvImportResponseRowsToJSON(value?: CreateInventoryCsvImportResponseRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'line': value.line,
    'action': value.action,
    'itemId': value.itemId,
    'listingId': value.listingId,
  };
}

