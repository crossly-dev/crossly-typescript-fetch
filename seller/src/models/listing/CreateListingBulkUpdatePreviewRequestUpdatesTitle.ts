import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingBulkUpdatePreviewRequestUpdatesTitle {
  action: CreateListingBulkUpdatePreviewRequestUpdatesTitleActionEnum;
  value?: string;
  find?: string;
  replace?: string;
}

export enum CreateListingBulkUpdatePreviewRequestUpdatesTitleActionEnum {
  Set = 'set',
  Remove = 'remove',
  InsertStart = 'insert_start',
  InsertEnd = 'insert_end',
  FindReplace = 'find_replace'
}

export function CreateListingBulkUpdatePreviewRequestUpdatesTitleFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesTitle {
  return CreateListingBulkUpdatePreviewRequestUpdatesTitleFromJSONTyped(json, false);
}

export function CreateListingBulkUpdatePreviewRequestUpdatesTitleFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesTitle {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'action': json['action'],
    'value': !exists(json, 'value') ? undefined : json['value'],
    'find': !exists(json, 'find') ? undefined : json['find'],
    'replace': !exists(json, 'replace') ? undefined : json['replace'],
  };
}

export function CreateListingBulkUpdatePreviewRequestUpdatesTitleToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesTitle | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'action': value.action,
    'value': value.value,
    'find': value.find,
    'replace': value.replace,
  };
}

